<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController; // Ceci est ton contrôleur AuthController classique pour admin
use App\Http\Controllers\Api\AuthController as SpaAuthController; // ALIAS pour ton contrôleur API AuthController
use App\Http\Controllers\HomeController;
use App\Http\Controllers\Api\CourseController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\InstructorController;
use App\Http\Controllers\Api\LessonController;
use App\Http\Controllers\Api\EnrollmentController; // <-- NOUVEAU: Importe le contrôleur d'inscription
use App\Http\Controllers\Api\StudentController; // <-- NOUVEAU: Importe le contrôleur étudiant
use App\Http\Controllers\Api\CertificateController; // <-- NOUVEAU: Importe le contrôleur de certificat


Route::middleware(['web'])->group(function () {

    /*
    |--------------------------------------------------------------------------
    | ROUTES USERS ADMIN (EXISTANTES)
    |--------------------------------------------------------------------------
    */

    // ✅ Authentification
    Route::get('/admin/login', [AuthController::class, 'Adminlogin'])->name('admin.login');
    Route::post('/admin/login/valid', [AuthController::class, 'PostLogin'])->name('PostLogin');
    Route::get('/admin/forgot-password', [AuthController::class, 'AdminForgotPassword'])->name('admin.forgot_password');
    Route::post('/admin/forgot-password/valid', [AuthController::class, 'PostForgotPassword'])->name('PostForgotPassword');
    Route::get('/admin/logout', [AuthController::class, 'AdminLogout'])->name('admin.logout');

    /*
    |--------------------------------------------------------------------------
    | ROUTES PAGES ADMIN (EXISTANTES)
    |--------------------------------------------------------------------------
    */

    // ✅ Dashboard (protégé par middleware `admin_auth`)
    Route::group(['middleware' => ['admin_auth']], function () {

        /** DASHBOARD **/
        Route::get('/admin/dashboard', [AdminController::class, 'dashboard'])->name('admin.dashboard');
        /** FIN DASHBOARD **/

        /** UTILISATEURS **/
        Route::get('/admin/users', [AdminController::class, 'AdminUsers'])->name('admin.users');
        Route::get('/admin/users/create', [AdminController::class, 'AdminCreateUsers'])->name('admin.users.create');
        Route::post('/admin/users/create/valid', [AdminController::class, 'AdminCreateValidUsers'])->name('admin.users.create.valid');
        Route::get('/admin/users/edit/{id}', [AdminController::class, 'AdminEditUsers'])->name('admin.users.edit');
        Route::post('/admin/users/edit/valid', [AdminController::class, 'AdminEditValidUsers'])->name('admin.users.edit.valid');
        Route::post('/admin/users/delete', [AdminController::class, 'AdminDeleteUsers'])->name('admin.users.delete');
        /** FIN UTILISATEURS **/

        /** INSTRUCTEURS **/
        Route::get('/admin/instructeurs', [AdminController::class, 'AdminInstructeurs'])->name('admin.instructeurs');
        Route::get('/admin/instructeurs/create', [AdminController::class, 'AdminCreateInstructeurs'])->name('admin.instructeurs.create');
        Route::post('/admin/instructeurs/create/valid', [AdminController::class, 'AdminCreateValidInstructeurs'])->name('admin.instructeurs.create.valid');
        Route::get('/admin/instructeurs/edit/{id}', [AdminController::class, 'AdminEditInstructeurs'])->name('admin.instructeurs.edit');
        Route::post('/admin/instructeurs/edit/valid', [AdminController::class, 'AdminEditValidInstructeurs'])->name('admin.instructeurs.edit.valid');
        Route::post('/admin/instructeurs/delete', [AdminController::class, 'AdminDeleteInstructeurs'])->name('admin.instructeurs.delete');
        /** FIN INSTRUCTEURS **/

        /** ETUDIANTS **/
        Route::get('/admin/etudiants', [AdminController::class, 'AdminEtudiants'])->name('admin.etudiants.index');
        /** FIN ETUDIANTS **/

        /*
        |--------------------------------------------------------------------------
        | NOUVELLES ROUTES ADMIN POUR LES CATÉGORIES DE COURS
        |--------------------------------------------------------------------------
        */
        Route::get('/admin/categories', [AdminController::class, 'AdminCategoryCourses'])->name('admin.categories-cours');
        Route::get('/admin/categories/create', [AdminController::class, 'AdminCreateCategoryCourse'])->name('admin.categories-cours.create');
        Route::post('/admin/categories/create/valid', [AdminController::class, 'AdminCreateValidCategoryCourse'])->name('admin.categories-cours.create.valid');
        Route::get('/admin/categories/edit/{id}', [AdminController::class, 'AdminEditCategoryCourse'])->name('admin.categories-cours.edit');
        Route::post('/admin/categories/edit/valid', [AdminController::class, 'AdminEditValidCategoryCourse'])->name('admin.categories-cours.edit.valid');
        Route::post('/admin/categories/delete', [AdminController::class, 'AdminDeleteCategoryCourse'])->name('admin.categories-cours.delete');
        /** FIN CATÉGORIES DE COURS **/

        /** PROFILE **/
        Route::get('/admin/profile', [AdminController::class, 'AdminProfile'])->name('admin.profile');
        /** FIN PROFILE **/

        /** COURS **/
        Route::get('/admin/cours', [AdminController::class, 'AdminCours'])->name('admin.cours');
        Route::get('/admin/cours/create', [AdminController::class, 'AdminCreateCours'])->name('admin.CoursCreate');
        Route::post('/admin/cours/create/valid', [AdminController::class, 'AdminCreateValidCours'])->name('admin.CoursCreate.valid');
        Route::get('/admin/cours/edit/{id}', [AdminController::class, 'AdminEditCours'])->name('admin.CoursEdit');
        Route::post('/admin/cours/edit/valid', [AdminController::class, 'AdminEditValidCours'])->name('admin.CoursEdit.valid');
        Route::post('/admin/cours/delete', [AdminController::class, 'AdminDeleteCours'])->name('admin.CoursDelete');
        Route::get('/admin/cours/details/{course}', [AdminController::class, 'AdminShowCourseDetails'])->name('admin.cours.details');
        /** FIN COURS **/

        /*
        |--------------------------------------------------------------------------
        | NOUVELLES ROUTES ADMIN POUR LES SECTIONS DE COURS
        |--------------------------------------------------------------------------
        */
        Route::get('/admin/sections', [AdminController::class, 'AdminSections'])->name('admin.sections');
        Route::get('/admin/sections/create', [AdminController::class, 'AdminCreateSection'])->name('admin.sections.create');
        Route::post('/admin/sections/create/valid', [AdminController::class, 'AdminCreateValidSection'])->name('admin.sections.create.valid');
        Route::get('/admin/sections/edit/{id}', [AdminController::class, 'AdminEditSection'])->name('admin.sections.edit');
        Route::post('/admin/sections/edit/valid', [AdminController::class, 'AdminEditValidSection'])->name('admin.sections.edit.valid');
        Route::post('/admin/sections/delete', [AdminController::class, 'AdminDeleteSection'])->name('admin.sections.delete');
        /** FIN SECTIONS DE COURS **/

        /*
        |--------------------------------------------------------------------------
        | NOUVELLES ROUTES ADMIN POUR LES LEÇONS
        |--------------------------------------------------------------------------
        */
        Route::get('/admin/lessons', [AdminController::class, 'AdminLessons'])->name('admin.lessons');
        Route::get('/admin/lessons/create', [AdminController::class, 'AdminCreateLesson'])->name('admin.lessons.create');
        Route::post('/admin/lessons/create/valid', [AdminController::class, 'AdminCreateValidLesson'])->name('admin.lessons.create.valid');
        Route::get('/admin/lessons/edit/{id}', [AdminController::class, 'AdminEditLesson'])->name('admin.lessons.edit');
        Route::post('/admin/lessons/edit/valid', [AdminController::class, 'AdminEditValidLesson'])->name('admin.lessons.edit.valid');
        Route::post('/admin/lessons/delete', [AdminController::class, 'AdminDeleteLesson'])->name('admin.lessons.delete');
        /** FIN LEÇONS **/
        
        /*
        |--------------------------------------------------------------------------
        | NOUVELLES ROUTES ADMIN POUR LES QUIZ ET QUESTIONS/RÉPONSES
        |--------------------------------------------------------------------------
        */
        Route::get('/admin/quizze', [AdminController::class, 'AdminQuizQuestions'])->name('admin.quizze');
        Route::get('/admin/quiz-questions/create', [AdminController::class, 'AdminCreateQuizQuestion'])->name('admin.quiz_questions.create');
        Route::post('/admin/quiz-questions/create/valid', [AdminController::class, 'AdminCreateValidQuizQuestion'])->name('admin.quiz_questions.create.valid');
        Route::get('/admin/quiz-questions/edit/{id}', [AdminController::class, 'AdminEditQuizQuestion'])->name('admin.quiz_questions.edit');
        Route::post('/admin/quiz-questions/edit/valid', [AdminController::class, 'AdminEditValidQuizQuestion'])->name('admin.quiz_questions.edit.valid');
        Route::post('/admin/quiz-questions/delete', [AdminController::class, 'AdminDeleteQuizQuestion'])->name('admin.quiz_questions.delete');
        /** FIN QUIZ ET QUESTIONS/RÉPONSES **/

        
        /** SITEINFO **/
        Route::get('/admin/site/info', [AdminController::class, 'AdminSiteInfo'])->name('admin.siteinfo.index');
        /** FIN SITEINFO **/

        /** AUTRES **/
        Route::get('/admin/email/inbox', function () { return view('admin.email.inbox'); })->name('admin.email.inbox');
        Route::get('/admin/email/read', function () { return view('admin.email.read'); })->name('admin.email.read');
        Route::get('/admin/calendrier', [AdminController::class, 'Admincalendrier'])->name('admin.calendrier');
            });
    });
    


/*
|--------------------------------------------------------------------------
| NOUVELLES ROUTES POUR AUTHENTIFICATION SPA (Next.js)
|--------------------------------------------------------------------------
*/

// Décommenter si tu as une page d'accueil simple dans Laravel
// Route::get('/', [HomeController::class, 'index'])->name('home');

Route::post('/auth-spa/register', [SpaAuthController::class, 'register']);
Route::post('/auth-spa/login', [SpaAuthController::class, 'login']);

// NOUVEAU: Route publique pour la page d'accueil de l'application
Route::get('/api/courses', [CourseController::class, 'index']); // Pour lister tous les cours publiés
Route::get('/api/courses/{identifier}', [CourseController::class, 'show']); // Pour afficher les détails d'un cours
Route::get('/api/categories', [CategoryController::class, 'index']); // Pour lister toutes les catégories de cours
Route::get('/api/instructors', [InstructorController::class, 'allInstructors']); // Pour récupérer TOUS les instructeurs (pour les filtres)
Route::get('/api/instructors-home', [InstructorController::class, 'index']); // Pour la section instructeurs de la page d'accueil (limité)

// NOUVEAU: Groupe de routes protégées par Sanctum pour les opérations utilisateur
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/auth-spa/logout', [SpaAuthController::class, 'logout']);

    // Route pour récupérer l'utilisateur authentifié (utile pour rafraîchir l'état)
    Route::get('/api/user', function (Request $request) {
        $user = $request->user();
        $user->load('roles');
        if ($user->hasRole('instructor')) {
            $user->load('instructorProfile');
        } elseif ($user->hasRole('student')) {
            $user->load('studentProfile');
        }
        return response()->json(['user' => $user]);
    });

    // MODIFICATION: Routes pour la mise à jour du profil et du mot de passe pointant vers SpaAuthController
    Route::put('/api/user', [SpaAuthController::class, 'updateProfile']);
    Route::put('/api/user/password', [SpaAuthController::class, 'changePassword']);

    /*
    |--------------------------------------------------------------------------
    | NOUVELLES ROUTES API POUR LES COURS ET INSCRIPTIONS (Protégées)
    |--------------------------------------------------------------------------
    */
    // Ancienne route pour getEnrolledCourses (nous la déplaçons vers EnrollmentController)
    // Route::get('/api/user/enrolled-courses', [CourseController::class, 'getEnrolledCourses']);
    Route::get('/api/user/enrolled-courses', [EnrollmentController::class, 'getEnrolledCourses']); // <-- DÉPLACÉE

    // Route pour afficher une leçon spécifique par son slug
    Route::get('/api/courses/{courseSlug}/lessons/{lessonSlug}', [CourseController::class, 'getLessonBySlug']);
    // Routes pour la complétion des leçons
    Route::post('/api/lessons/{lesson}/complete', [LessonController::class, 'complete']); 
    
    // Route pour progression étudiant (nouvelle)
    Route::get('/api/user/progress', [StudentController::class, 'studentProgress']);
    Route::post('/api/user/enrollment/{enrollmentId}/complete', [StudentController::class, 'completeEnrollment']);

    Route::get('/api/certificate/{enrollment}/generate', [CertificateController::class, 'generateSignedUrl']);
    
    // Routes pour la liste de souhaits
    Route::get('/api/wishlist', [\App\Http\Controllers\Api\WishlistController::class, 'index']);
    Route::post('/api/wishlist', [\App\Http\Controllers\Api\WishlistController::class, 'store']);
    Route::delete('/api/wishlist/{courseId}', [\App\Http\Controllers\Api\WishlistController::class, 'destroy']);

    // NOUVEAU: Route pour simuler l'inscription à un cours (équivalent à un achat)
    Route::post('/api/courses/{course}/enroll', [EnrollmentController::class, 'enrollCourse']); // <-- NOUVELLE ROUTE

});

    // ✅ Route protégée par signature, pas besoin d’auth
    Route::get('/certificates/signed-download', [CertificateController::class, 'signedDownload'])
    ->name('certificates.signedDownload');
