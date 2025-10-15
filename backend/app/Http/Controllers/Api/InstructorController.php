<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Course;
use Spatie\Permission\Models\Role;

class InstructorController extends Controller
{
    /**
     * Get a list of instructors for the homepage.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index(Request $request)
    {
        // 1. Charger tous les instructeurs avec leurs relations en une seule requête (eager loading)
        $instructors = User::role('instructor')
            ->with(['instructorProfile']) // Charge le profil
            ->with(['createdCourses' => function ($query) {
                $query->withAvg('reviews', 'rating') // Calcule la moyenne des avis pour chaque cours
                      ->withCount('reviews'); // Compte le nombre d'avis pour chaque cours
            }])
            ->get();

        // 2. Parcourir la collection chargée pour préparer les données
        $instructorsData = $instructors->map(function ($instructor) {
            $totalWeightedRating = 0;
            $totalReviews = 0;

            foreach ($instructor->createdCourses as $course) {
                // Utiliser les données précalculées
                $totalWeightedRating += $course->reviews_avg_rating * $course->reviews_count;
                $totalReviews += $course->reviews_count;
            }

            $finalAvgRating = $totalReviews > 0 ? round($totalWeightedRating / $totalReviews, 1) : 0.0;

            return [
                'id' => $instructor->id,
                'name' => $instructor->name,
                'email' => $instructor->email,
                'profile_picture_url' => $instructor->instructorProfile->profile_picture_url ?? null,
                'designation' => $instructor->instructorProfile->specialization ?? 'Instructeur',
                'bio' => $instructor->instructorProfile->bio ?? null,
                'courses_count' => $instructor->createdCourses->count(),
                'average_rating' => $finalAvgRating,
            ];
        });

        return response()->json([
            'instructors' => $instructorsData
        ]);
    }

    /**
     * Get a list of all instructors for filters (simpler data).
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function allInstructors(Request $request)
    {
        // Votre code existant pour allInstructors est déjà bon et ne souffre pas du problème N+1
        // car vous chargez les données nécessaires avec `with()` et `select()`
        $instructors = User::role('instructor')
            ->with(['instructorProfile:id,user_id,profile_picture_url,specialization'])
            ->select('id', 'name')
            ->get();

        $instructorsData = $instructors->map(function ($instructor) {
            return [
                'id' => $instructor->id,
                'name' => $instructor->name,
                'profile_picture_url' => $instructor->instructorProfile->profile_picture_url ?? null,
                'designation' => $instructor->instructorProfile->specialization ?? null,
            ];
        });

        return response()->json([
            'instructors' => $instructorsData
        ]);
    }
}