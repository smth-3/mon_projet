<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Enrollment;
use App\Models\LessonCompletion;
use App\Models\Certificate;
use App\Services\CertificateService;
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

class StudentController extends Controller
{
    protected $certificateService;

    public function __construct(CertificateService $certificateService)
    {
        $this->certificateService = $certificateService;
    }

    public function studentProgress(Request $request)
    {
        $user = $request->user();
        if (!$user) return response()->json(['message' => 'Non authentifié.'], 401);

        $enrollments = $user->enrollments()->with('course.sections.lessons', 'certificate')->get();

        $progressData = $enrollments->map(function ($enrollment) use ($user) {
            $course = $enrollment->course;
            $lessons = $course->sections->flatMap->lessons;
            $lessonIds = $lessons->pluck('id');

            $completedLessons = LessonCompletion::where('user_id', $user->id)
                                                ->whereIn('lesson_id', $lessonIds)
                                                ->count();

            $totalLessons = $lessons->count();
            $progress = $totalLessons > 0 ? round(($completedLessons / $totalLessons) * 100) : 0;

            if ($progress === 100 && !$enrollment->completion_date) {
                $enrollment->update([
                    'completion_date' => now(),
                    'status' => 'completed',
                ]);
                $enrollment->refresh();
            }

            $certificateUrl = null;
            if ($progress === 100) {
                $certificate = $enrollment->certificate;

                if (!$certificate || !$certificate->certificate_url || !Storage::disk('public')->exists($certificate->certificate_url)) {
                    $certificate = $this->certificateService->generateForEnrollment($enrollment);
                }

                if ($certificate && $certificate->certificate_url) {
                    $certificateUrl = URL::temporarySignedRoute(
                        'certificates.signedDownload',
                        now()->addMinutes(10),
                        ['path' => $certificate->certificate_url]
                    );
                }
            }

            return [
                'course_id' => $course->id,
                'title_fr' => $course->title_fr,
                'title_en' => $course->title_en,
                'progress' => $progress,
                'certificate_url' => $certificateUrl,
                'total_lessons' => $totalLessons,
                'completed_lessons' => $completedLessons,
                'thumbnail' => $course->thumbnail,
                'duration_minutes' => $course->duration_minutes,
                'certificate_issued' => $progress === 100 && $certificateUrl ? true : false,
                'status' => $enrollment->status,
                'completion_date' => $enrollment->completion_date,
                'enrollment_id' => $enrollment->id,
            ];
        });

        return response()->json([
            'success' => true,
            'courses' => $progressData
        ]);
    }


}