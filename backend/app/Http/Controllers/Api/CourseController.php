<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;
use App\Models\CategoryCourse;
use App\Models\Enrollment; 
use App\Models\LessonCompletion; 
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;

class CourseController extends Controller
{
    public function index(Request $request)
    {
        $query = Course::query();

        if ($request->has('category_slug')) {
            $categorySlug = $request->category_slug;
            $category = CategoryCourse::where(function($q) use ($categorySlug) {
                $q->where('slug_fr', $categorySlug)
                  ->orWhere('slug_en', $categorySlug);
            })->first();
            if ($category) {
                $query->where('category_course_id', $category->id);
            } else {
                return response()->json([
                    'courses' => [],
                    'total' => 0,
                    'per_page' => $request->get('per_page', 12),
                    'current_page' => 1,
                    'last_page' => 1,
                ], 200);
            }
        }

        if ($request->has('language')) {
            $query->where('language', $request->language);
        }

        if ($request->has('price_type')) {
            if ($request->price_type === 'free') {
                $query->where('is_paid', false);
            } elseif ($request->price_type === 'paid') {
                $query->where('is_paid', true);
            }
        }

        if ($request->has('difficulty_level')) {
            $query->where('difficulty_level', $request->difficulty_level);
        }

        if ($request->has('instructor_id')) {
            $query->where('user_id', $request->instructor_id);
        }

        if ($request->has('min_rating')) {
            $minRating = (float) $request->min_rating;
            $query->withAvg('reviews', 'rating')->having('reviews_avg_rating', '>=', $minRating);
        }
        
        $query->where('status', 'published');

        $sortBy = $request->get('sort_by', 'latest');
        $sortOrder = $request->get('sort_order', 'desc');

        switch ($sortBy) {
            case 'popular':
                $query->withCount('students')->orderBy('students_count', $sortOrder);
                break;
            case 'price':
                $query->orderBy('price', $sortOrder);
                break;
            case 'rating':
                $query->withAvg('reviews', 'rating')->orderBy('reviews_avg_rating', $sortOrder);
                break;
            case 'latest':
            default:
                $query->orderBy('created_at', $sortOrder);
                break;
        }

        $perPage = $request->get('per_page', 12);
        $courses = $query->with([
            'instructor.instructorProfile',
            'category',
            'sections.lessons' 
        ])->paginate($perPage);

        return response()->json([
            'courses' => $courses->items(),
            'total' => $courses->total(),
            'per_page' => $courses->perPage(),
            'current_page' => $courses->currentPage(),
            'last_page' => $courses->lastPage(),
        ]);
    }

    /**
     * Display the specified course with enrollment and lesson completion status,
     * enforcing progressive lesson access.
     *
     * @param  string  $identifier The course slug (fr or en).
     * @return \Illuminate\Http\JsonResponse
     */
    public function show($identifier, Request $request)
    {
        $course = Course::where('slug_fr', $identifier)
            ->orWhere('slug_en', $identifier)
            ->with([
                'instructor.instructorProfile',
                'category',
                'reviews.user',
                'students',
                'sections.lessons' => function ($query) {
                    $query->orderBy('order_index');
                },
            ])
            ->withAvg('reviews', 'rating')
            ->withCount('students')
            ->firstOrFail();

        // ✅ Vérifier si le cours a des sections et leçons avant de calculer la durée
        $totalDurationMinutes = 0;
        if ($course->sections) {
            $course->sections->each(function ($section) use (&$totalDurationMinutes) {
                if ($section->lessons) {
                    $totalDurationMinutes += $section->lessons->sum('duration_minutes');
                }
            });
        }

        $isEnrolled = false;
        $enrollmentStatus = null;
        $user = $request->user();

        if ($user) {
            $enrollment = Enrollment::where('user_id', $user->id)
                ->where('course_id', $course->id)
                ->first();

            if ($enrollment) {
                $isEnrolled = true;
                $enrollmentStatus = $enrollment->status;
            }

            // ✅ Gestion sécurisée de la première leçon
            $firstSection = $course->sections->first();
            $firstLessonOfCourse = $firstSection && $firstSection->lessons ? $firstSection->lessons->first() : null;

            $completedLessonIds = $user->lessonCompletions()->pluck('lesson_id');
            $previousLessonCompleted = true;

            if ($course->sections) {
                $course->sections->each(function ($section) use ($completedLessonIds, &$previousLessonCompleted, $firstLessonOfCourse) {
                    if (!$section->lessons) return;

                    $section->lessons->each(function ($lesson) use ($completedLessonIds, &$previousLessonCompleted, $firstLessonOfCourse) {
                        $lesson->is_completed = $completedLessonIds->contains($lesson->id);

                        $isFirstLesson = $firstLessonOfCourse && $lesson->id === $firstLessonOfCourse->id;
                        $lesson->is_accessible = $isFirstLesson || $previousLessonCompleted || $lesson->is_completed;

                        $previousLessonCompleted = $lesson->is_completed;
                    });
                });
            }
        }

        return response()->json([
            'course' => $course,
            'is_enrolled' => $isEnrolled,
            'enrollment_status' => $enrollmentStatus,
            'total_duration_minutes' => $totalDurationMinutes,
        ]);
    }



    /**
     * Récupère les données d'une leçon spécifique par les slugs du cours et de la leçon.
     * @param  \Illuminate\Http\Request  $request
     * @param  string  $courseSlug
     * @param  string  $lessonSlug
     * @return \Illuminate\Http\JsonResponse
     */
    public function getLessonBySlug(Request $request, string $courseSlug, string $lessonSlug)
    {
        $user = Auth::user();

        $course = Course::where('slug_en', $courseSlug)
            ->orWhere('slug_fr', $courseSlug)
            ->with([
                'sections.lessons.quizQuestions.answers',
                'instructor',
                'students',
                'sections.lessons' => function ($query) {
                    $query->orderBy('order_index');
                },
            ])
            ->first();

        if (!$course) {
            Log::warning("Course with slug {$courseSlug} not found.");
            return response()->json(['message' => 'Course not found.'], 404);
        }

        // ✅ Sécurisation : vérifier qu'il y a au moins une section et des leçons
        $firstSection = $course->sections->first();
        $firstLessonOfCourse = $firstSection && $firstSection->lessons ? $firstSection->lessons->first() : null;

        if ($user && $course->sections) {
            $completedLessonIds = $user->lessonCompletions()->pluck('lesson_id');
            $previousLessonCompleted = true;

            $course->sections->each(function ($section) use ($completedLessonIds, &$previousLessonCompleted, $firstLessonOfCourse) {
                if (!$section->lessons) return;

                $section->lessons->each(function ($lesson) use ($completedLessonIds, &$previousLessonCompleted, $firstLessonOfCourse) {
                    $lesson->is_completed = $completedLessonIds->contains($lesson->id);

                    $isFirstLesson = $firstLessonOfCourse && $lesson->id === $firstLessonOfCourse->id;
                    $lesson->is_accessible = $isFirstLesson || $previousLessonCompleted || $lesson->is_completed;

                    $previousLessonCompleted = $lesson->is_completed;
                });
            });
        }

        $lesson = collect($course->sections)->flatMap(function ($section) {
            return $section->lessons ?? [];
        })->firstWhere(function ($lesson) use ($lessonSlug) {
            return $lesson->slug_en === $lessonSlug || $lesson->slug_fr === $lessonSlug;
        });

        if (!$lesson) {
            Log::warning("Lesson with slug {$lessonSlug} not found in course {$courseSlug}.");
            return response()->json(['message' => 'Lesson not found in this course.'], 404);
        }

        if (!$lesson->is_accessible) {
            Log::warning("User #" . ($user ? $user->id : 'null') . " tried to access a locked lesson #{$lesson->id}.");
            return response()->json(['message' => 'You must complete the previous lesson to access this one.'], 403);
        }

        return response()->json([
            'success' => true,
            'course' => $course,
            'currentLesson' => $lesson,
        ]);
    }

}
