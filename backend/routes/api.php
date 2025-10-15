<?php

use App\Http\Controllers\Api\AuthController; // Garde ce AuthController pour les cas API si besoin
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Exemple de route protégée par Sanctum, si tu en as besoin
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// REMARQUE IMPORTANTE :
// Les routes /register, /login, /logout sont DÉPLACÉES dans routes/web.php
// pour fonctionner avec Laravel Sanctum SPA et les sessions.
// Si tu as d'autres API non-authentification, tu peux les ajouter ici sous le préfixe /api.

// Exemple d'autres routes API si tu en as
// Route::get('/courses', [CourseController::class, 'index']);
// Route::post('/lessons', [LessonController::class, 'store'])->middleware('auth:sanctum');

