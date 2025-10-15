<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Lesson;
use App\Models\Enrollment;
use App\Models\LessonCompletion; // Importez le modèle LessonCompletion
use Carbon\Carbon; // Importez Carbon

class LessonController extends Controller
{
    /**
     * Marque une leçon comme terminée pour l'utilisateur authentifié.
     * Applique des contrôles d'accès basés sur l'inscription au cours.
     *
     * @param  int  $id L'ID de la leçon à marquer comme terminée.
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function complete($id, Request $request)
    {
        $user = $request->user();

        if (!$user) {
            return response()->json(['message' => 'Non authentifié. Veuillez vous connecter pour marquer les leçons comme terminées.'], 401);
        }

        $lesson = Lesson::with('section.course.sections.lessons')->findOrFail($id);
        $course = $lesson->section->course;

        // Vérifier si l’utilisateur est inscrit si le cours est payant
        if ($course->is_paid) {
            $enrollment = Enrollment::where('user_id', $user->id)
                ->where('course_id', $course->id)
                ->first();

            if (!$enrollment) {
                return response()->json(['message' => 'Vous devez être inscrit à ce cours pour marquer les leçons comme terminées.'], 403);
            }
        } else {
            // Si le cours est gratuit, on crée une inscription si elle n’existe pas
            $enrollment = Enrollment::firstOrCreate(
                ['user_id' => $user->id, 'course_id' => $course->id],
                ['enrollment_date' => Carbon::now(), 'status' => 'in_progress']
            );
        }

        // Marquer la leçon comme terminée
        try {
            $completion = LessonCompletion::firstOrCreate(
                [
                    'user_id' => $user->id,
                    'lesson_id' => $lesson->id,
                ],
                [
                    'completed_at' => Carbon::now(),
                ]
            );
        } catch (\Illuminate\Database\QueryException $e) {
            if ($e->getCode() === '23000') {
                return response()->json(['message' => 'Cette leçon est déjà marquée comme terminée.'], 200);
            }
            return response()->json(['message' => 'Une erreur est survenue lors du marquage de la leçon.'], 500);
        }

        // Vérifier si toutes les leçons du cours sont terminées
        $totalLessons = $course->sections->sum(fn($section) => $section->lessons->count());
        $completedLessons = LessonCompletion::where('user_id', $user->id)
            ->whereIn('lesson_id', $course->sections->flatMap(fn($s) => $s->lessons->pluck('id')))
            ->count();

        if ($totalLessons > 0 && $completedLessons === $totalLessons) {
            // Mettre à jour l’enrollment
            $enrollment->update([
                'status' => 'completed',
                'completion_date' => Carbon::now(),
            ]);

            // Générer le certificat
            app(\App\Services\CertificateService::class)->generateForEnrollment($enrollment);
        }

        return response()->json([
            'message' => 'Leçon marquée comme terminée avec succès !',
            'completed' => true,
            'all_completed' => $completedLessons === $totalLessons,
        ], 200);
    }

    // Nouvelle méthode pour afficher une leçon spécifique
    public function show($identifier)
        {
            $lesson = Lesson::where('slug_fr', $identifier)
                ->orWhere('slug_en', $identifier)
                ->with([
                    'section.course.sections.lessons' => function ($query) {
                        $query->orderBy('order_index');
                    },
                    'quizQuestions.answers', // Charge les questions et réponses pour les quiz
                ])
                ->firstOrFail();

            return response()->json([
                'lesson' => $lesson,
            ]);
        }

}
