<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;
use App\Models\Enrollment;
use Carbon\Carbon;

class EnrollmentController extends Controller
{
    // Inscrire l'utilisateur à un cours
    public function enrollCourse(Request $request, Course $course)
    {
        $user = $request->user();
        if (!$user) return response()->json(['message' => 'Non authentifié.'], 401);

        $existingEnrollment = Enrollment::where('user_id', $user->id)
                                        ->where('course_id', $course->id)
                                        ->first();
        if ($existingEnrollment) {
            return response()->json(['message' => 'Vous êtes déjà inscrit à ce cours.'], 409);
        }

        $enrollment = Enrollment::create([
            'user_id' => $user->id,
            'course_id' => $course->id,
            'enrollment_date' => Carbon::now(),
            'status' => 'in_progress',
        ]);

        return response()->json([
            'message' => 'Inscription réussie !',
            'enrollment' => $enrollment,
            'course' => $course,
        ], 200);
    }

    // Récupérer les cours inscrits pour l'utilisateur
    public function getEnrolledCourses(Request $request)
    {
        $user = $request->user();
        if (!$user) return response()->json(['message' => 'Non authentifié.'], 401);

        $enrolledCourses = $user->enrollments()
            ->with([
                'course:id,category_course_id,user_id,title_fr,title_en,slug_fr,slug_en,price,thumbnail,duration_minutes,is_paid',
                'course.category:id,name_fr,name_en',
                'course.sections:id,course_id',
                'course.sections.lessons:id,section_id',
                'course.sections.lessons.completions:id,user_id,lesson_id',
                'course.reviews:id,course_id,rating',
                'certificate:id,enrollment_id,certificate_url,user_id'
            ])
            ->get()
            ->map(function($enrollment) use ($user) {
                $course = $enrollment->course;

                $totalLessons = $course->sections->sum(fn($section) => $section->lessons->count());
                $completedLessons = $course->sections->sum(fn($section) => 
                    $section->lessons->sum(fn($lesson) => $lesson->completions->where('user_id', $user->id)->count() > 0 ? 1 : 0)
                );

                $progress = $totalLessons ? round(($completedLessons / $totalLessons) * 100) : 0;

                $certificate = $enrollment->certificate;

                return [
                    'id' => $course->id,
                    'title_fr' => $course->title_fr,
                    'title_en' => $course->title_en,
                    'slug_fr' => $course->slug_fr,
                    'slug_en' => $course->slug_en,
                    'price' => $course->price,
                    'is_paid' => $course->is_paid,
                    'thumbnail' => $course->thumbnail,
                    'duration_minutes' => $course->duration_minutes,
                    'students_count' => $course->students()->count(),
                    'total_lessons' => $totalLessons,
                    'completed_lessons' => $completedLessons,
                    'progress' => $progress,
                    'reviews_avg_rating' => $course->reviews->avg('rating') ? round($course->reviews->avg('rating'), 1) : 0.0,
                    'category' => $course->category ? [
                        'id' => $course->category->id,
                        'name_fr' => $course->category->name_fr,
                        'name_en' => $course->category->name_en,
                    ] : null,
                    'pivot' => [
                        'id' => $enrollment->id, // <-- AJOUTÉ
                        'enrollment_date' => $enrollment->enrollment_date,
                        'completion_date' => $enrollment->completion_date,
                        'status' => $enrollment->status,
                    ],
                    'certificate_url' => $certificate?->certificate_url ?? null,
                    'certificate_issued' => $certificate?->exists ?? false,
                ];
            });

        return response()->json([
            'success' => true,
            'courses' => $enrolledCourses
        ], 200);
    }
}
