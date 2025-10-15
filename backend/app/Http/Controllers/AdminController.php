<?php

namespace App\Http\Controllers;

use App\Models\InstructorProfile;
use Illuminate\Http\Request;

use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use Illuminate\Support\Str; // Pour les validations de slug, etc.
use Illuminate\Support\Facades\Storage; // Pour gérer les fichiers (images, etc.)
use Illuminate\Support\Facades\DB; // Pour les transactions

use App\Models\User;
use App\Models\StudentProfile;
use App\Models\CategoryCourse;
use App\Models\Course;
use App\Models\Section;
use App\Models\Lesson;
use App\Models\QuizQuestion;
use App\Models\QuizAnswer;



class AdminController extends Controller
{

    public function dashboard()
    {
        // Récupérer les comptages pour les entités
        $totalCourses = Course::count();
        $publishedCourses = Course::where('status', 'published')->count();
        $totalSections = Section::count();
        $totalLessons = Lesson::count();
        $totalQuizQuestions = QuizQuestion::count();
        $totalUsers = User::count();
        $totalInstructors = User::role('instructor')->count(); // Compte les utilisateurs avec le rôle 'instructor'
        $totalStudents = User::role('student')->count(); // Compte les utilisateurs avec le rôle 'student'
        // Vous pouvez ajouter d'autres statistiques ici, par exemple, les leçons publiées, etc.

        return view('admin.dashboard', compact(
            'totalCourses',
            'publishedCourses',
            'totalSections',
            'totalLessons',
            'totalQuizQuestions',
            'totalUsers',
            'totalInstructors',
            'totalStudents'
        ));
    }

    // USERS
    public function AdminUsers()
    {
        $users = User::whereHas('roles', function ($query) {
            $query->whereIn('name', ['admin', 'super_admin']);
        })->with('roles')->get();

        return view('admin.users.index', compact('users'));
    }

    public function AdminCreateUsers() {
        return view('admin.users.create');
    }

    public function AdminCreateValidUsers(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6|confirmed',
            'role' => 'required|in:admin,super_admin',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password),
        ]);

        $user->assignRole($request->role);

        $request->session()->flash('msg_success', 'Utilisateur créé avec succès.');
        return redirect()->route('admin.users');
    }


    public function AdminEditUsers($id)
    {
        $user = User::where('id', $id)->first();
        return view('admin.users.edit', compact('user'));
    }

    public function AdminEditValidUsers(Request $request)
    {

        if (!isset($request->name) || empty($request->name)) {
            $request->session()->flash('msg_error', 'Vous devez entrer le nom !');

        }else{
            //Requete de modification

            User::where('id', $request->id)->update([

                'name' => $request->name,
                'email' => $request->email,
                'password' => $request->password ? bcrypt($request->password) : User::find($request->id)->password, // Si le mot de passe est vide, on garde l'ancien
                // 'is_active' => $request->has('is_active') ? 1 : 0, // Si la case est cochée, on met actif, sinon inactif
                'updated_at' => now(),
            ]);

            $request->session()->flash('msg_success', 'Utilisateur mis à jour avec succès.');
        }

            return redirect()->route('admin.users');

    }

    public function AdminDeleteUsers(Request $request)
    {
        $user = User::find($request->del_id);
        if ($user) {
            $user->delete();
            $request->session()->flash('msg_success', 'Utilisateur supprimé avec succès.');
        } else {
            $request->session()->flash('msg_error', 'Utilisateur non trouvé.');
        }
        return redirect()->route('admin.users');
    }



    // ETUDIANTS

    public function AdminEtudiants()
    {
        $students = StudentProfile::with('user')->get();
        return view('admin.etudiants.index', compact('students'));
    }

    public function AdminCreateEtudiants() {
        return view('admin.etudiants.create');
    }

    public function AdminCreateValidEtudiants(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6|confirmed',
            'date_of_birth' => 'required|date',
            'phone_number' => 'required|string',
            'address' => 'required|string',
            'enrollment_date' => 'required|date',
        ]);

        // Création de l'utilisateur
        $user = StudentProfile::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password),
        ]);

        $user->assignRole('student'); // optionnel si tu veux gérer un rôle "student"

        // Création du profil étudiant lié
        StudentProfile::create([
            'user_id' => $user->id,
            'date_of_birth' => $request->date_of_birth,
            'phone_number' => $request->phone_number,
            'address' => $request->address,
            'enrollment_date' => $request->enrollment_date,
            'profile_picture_url' => null, // à ajouter plus tard si besoin
        ]);

        $request->session()->flash('msg_success', 'Étudiant créé avec succès.');
        return redirect()->route('admin.students');
    }

    public function AdminEditStudents($id)
    {
        $student = StudentProfile::with('user')->findOrFail($id);
        return view('admin.students.edit', compact('student'));
    }

    public function AdminEditValidStudents(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'date_of_birth' => 'required|date',
            'phone_number' => 'required|string',
            'address' => 'required|string',
            'enrollment_date' => 'required|date',
        ]);

        $student = StudentProfile::findOrFail($request->id);
        $user = $student->user;

        $user->update([
            'name' => $request->name,
            'email' => $request->email,
            'password' => $request->password ? bcrypt($request->password) : $user->password,
        ]);

        $student->update([
            'date_of_birth' => $request->date_of_birth,
            'phone_number' => $request->phone_number,
            'address' => $request->address,
            'enrollment_date' => $request->enrollment_date,
        ]);

        $request->session()->flash('msg_success', 'Étudiant mis à jour avec succès.');
        return redirect()->route('admin.students');
    }

    public function AdminDeleteEtudiants(Request $request)
    {
        $student = StudentProfile::find($request->del_id);

        if ($student) {
            // On supprime aussi le user
            $student->user->delete();
            $student->delete();

            $request->session()->flash('msg_success', 'Étudiant supprimé avec succès.');
        } else {
            $request->session()->flash('msg_error', 'Étudiant non trouvé.');
        }

        return redirect()->route('admin.students');
    }
    // FIN ETUDIANTS

    // INSTRUCTEURS

    public function AdminInstructeurs()
    {
        $instructors = InstructorProfile::with('user')->get();
        return view('admin.instructeurs.index', compact('instructors'));
    }

    public function AdminCreateInstructeurs()
    {
        return view('admin.instructeurs.create');
    }

    public function AdminCreateValidInstructeurs(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6|confirmed',
            'bio' => 'nullable|string',
            'specialization' => 'nullable|string',
            'qualifications' => 'nullable|string',
            'phone_number' => 'required|string',
            'address' => 'required|string',
            'hourly_rate' => 'nullable|numeric',
        ]);

        // 1️⃣ D'ABORD créer l'utilisateur
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password),

        ]);

        $user->assignRole('instructor'); // OK d'après tes roles SQL

        // 2️⃣ ENSUITE créer le profil instructeur
        InstructorProfile::create([
            'user_id' => $user->id,   // c'est la clé étrangère obligatoire
            'bio' => $request->bio,
            'specialization' => $request->specialization,
            'qualifications' => $request->qualifications,
            'phone_number' => $request->phone_number,
            'address' => $request->address,
            'hourly_rate' => $request->hourly_rate,
            'is_approved' => TRUE, // par défaut on approuve l'instructeur
        ]);

        $request->session()->flash('msg_success', 'Instructeur créé avec succès.');
        return redirect()->route('admin.instructeurs');
    }

    
    public function AdminEditInstructeurs($id)
    {
        $instructor = InstructorProfile::with('user')->findOrFail($id);
        return view('admin.instructeurs.edit', compact('instructor'));
    }

    public function AdminEditValidInstructeurs(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'password' => 'nullable|string|min:8|confirmed',
            'bio' => 'nullable|string',
            'specialization' => 'nullable|string',
            'qualifications' => 'nullable|string',
            'phone_number' => 'required|string',
            'address' => 'required|string',
            'hourly_rate' => 'required|numeric',
        ]);

        $instructor = InstructorProfile::findOrFail($request->id);
        $user = $instructor->user;
        $user->update([
            'name' => $request->name,
            'email' => $request->email,
            'password' => $request->password ? bcrypt($request->password) : $user->password, // Si le mot de passe est vide, on garde l'ancien
        ]);
        $instructor->update([
            'bio' => $request->bio,
            'specialization' => $request->specialization,
            'qualifications' => $request->qualifications,
            'phone_number' => $request->phone_number,
            'address' => $request->address,
            'hourly_rate' => $request->hourly_rate,
        ]);
        $request->session()->flash('msg_success', 'Instructeur mis à jour avec succès.');
        return redirect()->route('admin.instructeurs');
    }

    public function AdminDeleteInstructeurs(Request $request)
    {
        $instructor = InstructorProfile::find($request->del_id);
        // dd($instructor);
        if ($instructor) {
            // Supprimer aussi l'utilisateur associé
            $instructor->user->delete();
            $instructor->delete();

            $request->session()->flash('msg_success', 'Instructeur supprimé avec succès.');
        } else {
            $request->session()->flash('msg_error', 'Instructeur non trouvé.');
        }

        return redirect()->route('admin.instructeurs');
    }

    // FIN INSTRUCTEURS

    /*
    |--------------------------------------------------------------------------
    | NOUVELLES MÉTHODES POUR LES CATÉGORIES DE COURS
    |--------------------------------------------------------------------------
    */

    public function AdminCategoryCourses()
    {
        $categories = CategoryCourse::orderBy('name_fr')->get();
        return view('admin.categories_cours.index', compact('categories'));
    }

    public function AdminCreateCategoryCourse()
    {
        return view('admin.categories_cours.create');
    }

    public function AdminCreateValidCategoryCourse(Request $request)
    {
        $request->validate([
            'name_en' => 'required|string|max:255|unique:category_courses,name_en',
            'name_fr' => 'required|string|max:255|unique:category_courses,name_fr',
            'description_en' => 'nullable|string',
            'description_fr' => 'nullable|string',
        ]);

        CategoryCourse::create([
            'name_fr' => $request->name_fr,
            'name_en' => $request->name_en,
            'slug_fr' => Str::slug($request->name_fr),
            'slug_en' => Str::slug($request->name_en),
            'description_fr' => $request->description_fr,
            'description_en' => $request->description_en,
        ]);

        $request->session()->flash('msg_success', 'Catégorie de cours créée avec succès !');
        return redirect()->back();
    }

    public function AdminEditCategoryCourse($id)
    {
        $category = CategoryCourse::findOrFail($id);
        return view('admin.categories_cours.edit', compact('category'));
    }

    
    public function AdminEditValidCategoryCourse(Request $request)
    {
        $request->validate([
            'id' => 'required|exists:category_courses,id', // Assure que l'ID existe
            'name_en' => 'required|string|max:255|unique:category_courses,name_en',
            'name_fr' => 'required|string|max:255|unique:category_courses,name_fr',
            'description_en' => 'nullable|string',
            'description_fr' => 'nullable|string',
        ]);

        $category = CategoryCourse::findOrFail($request->id);
        $category->update([
            'name_fr' => $request->name_fr,
            'name_en' => $request->name_en,
            'slug_fr' => Str::slug($request->name_fr),
            'slug_en' => Str::slug($request->name_en),
            'description_fr' => $request->description_fr,
            'description_en' => $request->description_en,
        ]);

        $request->session()->flash('msg_success', 'Catégorie de cours mise à jour avec succès !');
        return redirect()->back();
    }

    public function AdminDeleteCategoryCourse(Request $request)
    {
        $category = CategoryCourse::find($request->del_id);
        if ($category) {
            $category->delete();
            $request->session()->flash('msg_success', 'Catégorie de cours supprimée avec succès !');
        } else {
            $request->session()->flash('msg_error', 'Catégorie de cours non trouvée.');
        }
        return redirect()->back();
    }

    // FIN CATÉGORIES DE COURS

    /*
    |--------------------------------------------------------------------------
    | NOUVELLES MÉTHODES POUR LES COURS
    |--------------------------------------------------------------------------
    */

    public function AdminCours()
    {
        // Charge les cours avec leurs relations instructeur et catégorie pour l'affichage
        // CORRECTION ICI : 'instructor' suffit, pas besoin de 'instructor.user'
        $courses = Course::with(['instructor', 'category'])->get();
        return view('admin.cours.index', compact('courses'));
    }

    public function AdminCreateCours()
    {
        $categories = CategoryCourse::orderBy('name_fr')->get();
        // Récupère uniquement les utilisateurs avec le rôle 'instructor'
        $instructors = User::whereHas('roles', function ($query) {
            $query->where('name', 'instructor');
        })->get();
        return view('admin.cours.create', compact('categories', 'instructors'));
    }

    public function AdminCreateValidCours(Request $request)
    {
        $request->validate([
            'title_fr' => 'required|string|max:255|unique:courses,title_fr',
            'description_fr' => 'nullable|string',
            'title_en' => 'required|string|max:255|unique:courses,title_en',
            'description_en' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'category_course_id' => 'required|exists:category_courses,id',
            'user_id' => 'required|exists:users,id', // L'ID de l'instructeur
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048', // Validation de l'image
            'video_url' => 'nullable|url|max:255',
            'status' => 'required|in:draft,published,archived',
            'difficulty_level' => 'required|in:beginner,intermediate,advanced',
            'duration_minutes' => 'nullable|integer|min:0',
            'is_paid' => 'required|boolean',
        ]);

        $thumbnailPath = null;
        if ($request->hasFile('thumbnail')) {
            $thumbnailPath = $request->file('thumbnail')->store('course_thumbnails', 'public');
        }

        Course::create([
            'title_fr' => $request->title_fr,
            'slug_fr' => Str::slug($request->title_fr),
            'description_fr' => $request->description_fr,
            'title_en' => $request->title_en,
            'slug_en' => Str::slug($request->title_en),
            'description_en' => $request->description_en,
            'price' => $request->price,
            'category_course_id' => $request->category_course_id,
            'user_id' => $request->user_id,
            'thumbnail' => $thumbnailPath,
            'video_url' => $request->video_url,
            'status' => $request->status,
            'difficulty_level' => $request->difficulty_level,
            'duration_minutes' => $request->duration_minutes,
            'is_paid' => $request->boolean('is_paid'), // Convertit la valeur en booléen
        ]);

        $request->session()->flash('msg_success', 'Cours créé avec succès !');
        return redirect()->route('admin.cours');
    }

    public function AdminEditCours($id)
    {
        $course = Course::findOrFail($id);
        $categories = CategoryCourse::orderBy('name_fr')->get();
        $instructors = User::whereHas('roles', function ($query) {
            $query->where('name', 'instructor');
        })->get();
        return view('admin.cours.edit', compact('course', 'categories', 'instructors'));
    }

    public function AdminEditValidCours(Request $request)
    {
        $request->validate([
            'id' => 'required|exists:courses,id',
            'title_fr' => ['required', 'string', 'max:255', Rule::unique('courses')->ignore($request->id)],
            'title_en' => ['required', 'string', 'max:255', Rule::unique('courses')->ignore($request->id)],
            'description_fr' => 'nullable|string',
            'description_en' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'category_course_id' => 'required|exists:category_courses,id',
            'user_id' => 'required|exists:users,id',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'video_url' => 'nullable|url|max:255',
            'status' => 'required|in:draft,published,archived',
            'difficulty_level' => 'required|in:beginner,intermediate,advanced',
            'duration_minutes' => 'nullable|integer|min:0',
            'is_paid' => 'required|boolean',
        ]);

        $course = Course::findOrFail($request->id);
        $thumbnailPath = $course->thumbnail; // Garde l'ancien chemin par défaut

        if ($request->hasFile('thumbnail')) {
            // Supprimer l'ancienne miniature si elle existe
            if ($thumbnailPath && Storage::disk('public')->exists($thumbnailPath)) {
                Storage::disk('public')->delete($thumbnailPath);
            }
            $thumbnailPath = $request->file('thumbnail')->store('course_thumbnails', 'public');
        } else if ($request->input('clear_thumbnail')) { // Si une case à cocher "supprimer l'image" est envoyée
            if ($thumbnailPath && Storage::disk('public')->exists($thumbnailPath)) {
                Storage::disk('public')->delete($thumbnailPath);
            }
            $thumbnailPath = null;
        }

        $course->update([
        // Champs bilingues
        'title_fr' => $request->title_fr,
        'slug_fr' => Str::slug($request->title_fr),
        'description_fr' => $request->description_fr,
        'title_en' => $request->title_en,
        'slug_en' => Str::slug($request->title_en),
        'description_en' => $request->description_en,

        // Relations et autres champs
        'category_course_id' => $request->category_course_id,
        'user_id' => $request->user_id,
        'price' => $request->price,
        'thumbnail' => $thumbnailPath,
        'video_url' => $request->video_url,
        'status' => $request->status,
        'difficulty_level' => $request->difficulty_level,
        'duration_minutes' => $request->duration_minutes,
        'is_paid' => $request->boolean('is_paid'),
        ]);

        $request->session()->flash('msg_success', 'Cours mis à jour avec succès !');
        return redirect()->route('admin.cours');
    }

    public function AdminShowCourseDetails(Course $course)
    {
        // Charge toutes les relations nécessaires pour la vue d'administration
        $course->load([
            'instructor.instructorProfile', // Charge l'instructeur et son profil
            'instructor.studentProfile',    // Au cas où l'instructeur est aussi de type étudiant
            'category',                      // Charge la catégorie
            'sections' => function ($query) {
                $query->orderBy('order_index')
                      ->with(['lessons' => function ($query) {
                          $query->orderBy('order_index')
                                ->with('quizQuestions.answers'); // Charge les leçons, les quiz, les réponses
                      }]);
            },
            'enrollments.user',              // Charge les inscriptions et les utilisateurs inscrits
            'reviews.user'                   // Charge les avis et les utilisateurs qui les ont écrits
        ]);

        return view('admin.cours.show_details', compact('course'));
    }

    public function AdminDeleteCours(Request $request)
    {
        $course = Course::find($request->del_id);
        if ($course) {
            // Supprimer la miniature associée si elle existe
            if ($course->thumbnail && Storage::disk('public')->exists($course->thumbnail)) {
                Storage::disk('public')->delete($course->thumbnail);
            }
            $course->delete();
            $request->session()->flash('msg_success', 'Cours supprimé avec succès !');
        } else {
            $request->session()->flash('msg_error', 'Cours non trouvé.');
        }
        return redirect()->route('admin.cours');
    }
    // FIN COURS

    /*
    |--------------------------------------------------------------------------
    | NOUVELLES MÉTHODES POUR LES SECTIONS DE COURS
    |--------------------------------------------------------------------------
    */

    public function AdminSections()
    {
        // Charge les sections avec leurs relations de cours pour l'affichage
        $sections = Section::with('course')->orderBy('course_id')->orderBy('order_index')->get();
        return view('admin.sections.index', compact('sections'));
    }

    public function AdminCreateSection()
    {
        $courses = Course::orderBy('title_fr')->get(); // Récupère tous les cours pour le menu déroulant
        return view('admin.sections.create', compact('courses'));
    }

    public function AdminCreateValidSection(Request $request)
    {
        $request->validate([
            'course_id' => 'required|exists:courses,id',
            'title_fr' => 'required|string|max:255',
            'title_en' => 'required|string|max:255',
            'order_index' => 'required|integer|min:0',
        ]);

        Section::create([
            'course_id' => $request->course_id,
            'title_fr' => $request->title_fr,
            'description_fr' => $request->description_fr,
            'title_en' => $request->title_en,
            'description_en' => $request->description_en,
            'order_index' => $request->order_index,
        ]);

        $request->session()->flash('msg_success', 'Section de cours créée avec succès !');
        return redirect()->route('admin.sections');
    }

    public function AdminEditSection($id)
    {
        $section = Section::findOrFail($id);
        $courses = Course::orderBy('title_fr')->get();
        return view('admin.sections.edit', compact('section', 'courses'));
    }

    public function AdminEditValidSection(Request $request)
    {
        $request->validate([
            'course_id' => 'required|exists:courses,id',
            'title_fr' => 'required|string|max:255',
            'title_en' => 'required|string|max:255',
            'order_index' => 'required|integer|min:0',
        ]);

        $section = Section::findOrFail($request->id);
        $section->update([
            'course_id' => $request->course_id,
            'title_fr' => $request->title_fr,
            'description_fr' => $request->description_fr,
            'title_en' => $request->title_en,
            'description_en' => $request->description_en,
            'order_index' => $request->order_index,
        ]);

        $request->session()->flash('msg_success', 'Section de cours mise à jour avec succès !');
        return redirect()->route('admin.sections');
    }

    public function AdminDeleteSection(Request $request)
    {
        $section = Section::find($request->del_id);
        if ($section) {
            $section->delete();
            $request->session()->flash('msg_success', 'Section de cours supprimée avec succès !');
        } else {
            $request->session()->flash('msg_error', 'Section de cours non trouvée.');
        }
        return redirect()->route('admin.sections');
    }
    // FIN SECTIONS DE COURS


    /*
    |--------------------------------------------------------------------------
    | MÉTHODES POUR LES LEÇONS
    |--------------------------------------------------------------------------
    */
    
    public function AdminLessons()
    {
        $lessons = Lesson::with(['section.course'])->orderBy('section_id')->orderBy('order_index')->get();
        return view('admin.lessons.index', compact('lessons'));
    }

    public function AdminCreateLesson()
    {
        // Charge les sections et leurs cours pour l'affichage dans le select
        $sections = Section::with('course')->orderBy('title_fr')->get();
        return view('admin.lessons.create', compact('sections'));
    }

    public function AdminCreateValidLesson(Request $request)
    {
        // Règles de validation pour la création d'une leçon
        $request->validate([
            'section_id' => 'required|exists:sections,id',
            'title_fr' => 'required|string|max:255',
            'title_en' => 'required|string|max:255',
            'lesson_type' => 'required|in:video,text,quiz,pdf', // Assure que le type est valide
            'order_index' => 'required|integer|min:0',
            'is_published' => 'required|boolean',
            
            // Validation conditionnelle des contenus et médias
            'content_fr' => 'nullable|string', // Peut être null si ce n'est pas une leçon de type 'text'
            'content_en' => 'nullable|string', // Peut être null si ce n'est pas une leçon de type 'text'
            
            // Validation pour les fichiers uploadés (vidéo ou PDF)
            // 'media_file' est le nom du champ de type file dans le formulaire
            'media_file' => 'nullable|file|mimes:mp4,mov,avi,wmv,flv,webm,pdf|max:51200', // Max 50MB (51200 KB)
            
            // Validation pour les URLs de médias externes
            // 'media_url_input' est le nom du champ de type url dans le formulaire
            'media_url_input' => 'nullable|url|max:255', 
            
            // Validation pour la durée des vidéos
            'duration_minutes' => 'nullable|integer|min:0', 
        ]);

        $mediaPath = null; // Initialise le chemin du média à null
        $lessonType = $request->lesson_type; // Récupère le type de leçon

        // Logique de gestion du média (upload de fichier ou URL externe)
        if ($lessonType === 'video' || $lessonType === 'pdf') {
            if ($request->hasFile('media_file')) {
                // Si un fichier est uploadé, stockez-le dans le dossier 'lesson_media' du disque 'public'
                $mediaPath = $request->file('media_file')->store('lesson_media', 'public');
            } elseif ($request->filled('media_url_input')) {
                // Si une URL externe est fournie, utilisez-la
                $mediaPath = $request->media_url_input;
            }
            // Si ni fichier ni URL n'est fourni, $mediaPath reste null (pourrait être une erreur si le type est vidéo/pdf sans média)
            // La validation `media_file` ou `media_url_input` devrait gérer l'exigence
        }

        // Création de la leçon dans la base de données
        Lesson::create([
            'section_id' => $request->section_id,
            'title_fr' => $request->title_fr,
            'title_en' => $request->title_en,
            // Génère les slugs à partir des titres
            'slug_en' => Str::slug($request->title_en), 
            'slug_fr' => Str::slug($request->title_fr), 
            // Enregistre le contenu seulement si le type est 'text', sinon null
            'content_fr' => $lessonType === 'text' ? $request->content_fr : null, 
            'content_en' => $lessonType === 'text' ? $request->content_en : null, 
            'media_url' => $mediaPath, // Le chemin du fichier uploadé ou l'URL externe
            'lesson_type' => $lessonType,
            'order_index' => $request->order_index,
            'duration_minutes' => $request->duration_minutes ?? null, // Enregistre la durée (peut être null)
            'is_published' => $request->boolean('is_published'), // Convertit la valeur checkbox en boolean
        ]);

        $request->session()->flash('msg_success', 'Leçon créée avec succès !');
        return redirect()->route('admin.lessons');
    }
    
    
    public function AdminEditLesson($id)
    {
        $lesson = Lesson::findOrFail($id); // Trouve la leçon ou déclenche une erreur 404
        $sections = Section::with('course')->orderBy('title_fr')->get(); // Charge les sections avec leurs cours
        return view('admin.lessons.edit', compact('lesson', 'sections'));
    }

    public function AdminEditValidLesson(Request $request)
    {
        // Règles de validation pour la modification d'une leçon
        $request->validate([
            'id' => 'required|exists:lessons,id', // Assure que la leçon existe
            'section_id' => 'required|exists:sections,id',
            'title_fr' => 'required|string|max:255',
            'title_en' => 'required|string|max:255',
            'lesson_type' => 'required|in:video,text,quiz,pdf',
            'order_index' => 'required|integer|min:0',
            'is_published' => 'required|boolean',
            
            'content_fr' => 'nullable|string',
            'content_en' => 'nullable|string',
            
            'media_file' => 'nullable|file|mimes:mp4,mov,avi,wmv,flv,webm,pdf|max:51200',
            'media_url_input' => 'nullable|url|max:255',
            
            'duration_minutes' => 'nullable|integer|min:0',
            'clear_media' => 'nullable|boolean', // AJOUTÉ: Validation pour le champ de suppression
        ]);

        $lesson = Lesson::findOrFail($request->id); // Récupère la leçon existante
        $mediaPath = $lesson->media_url; // Initialise avec le chemin/URL actuel de la leçon
        $lessonType = $request->lesson_type; // Récupère le nouveau type de leçon

        // Logique de suppression de l'ancien média
        // Cela se produit si:
        // 1. Un nouveau fichier est uploadé, OU
        // 2. La case 'clear_media' est cochée, ET
        // 3. Il y avait un média existant, ET
        // 4. L'ancien média était un fichier local (pas une URL externe comme YouTube)
        if (($request->hasFile('media_file') || $request->boolean('clear_media')) && $mediaPath && !Str::startsWith($mediaPath, ['http://', 'https://'])) {
            if (Storage::disk('public')->exists($mediaPath)) {
                Storage::disk('public')->delete($mediaPath); // Supprime le fichier du stockage
            }
            $mediaPath = null; // Réinitialise le chemin du média après suppression
        }

        // Logique de mise à jour du chemin/URL du média
        if ($lessonType === 'video' || $lessonType === 'pdf') {
            if ($request->hasFile('media_file')) {
                // Un nouveau fichier est uploadé, stockez-le et mettez à jour $mediaPath
                $mediaPath = $request->file('media_file')->store('  lesson_media', 'public');
            } elseif ($request->filled('media_url_input')) {
                // Une nouvelle URL externe est fournie, utilisez-la
                $mediaPath = $request->media_url_input;
            } elseif ($request->boolean('clear_media')) {
                // Si 'clear_media' est coché, et ni nouveau fichier ni nouvelle URL, alors mediaPath doit être null
                $mediaPath = null;
            }
            // Si aucune des conditions ci-dessus n'est remplie, $mediaPath conserve sa valeur précédente.
            // Cela gère le cas où l'utilisateur ne change rien au média mais met à jour d'autres champs.
        } else {
            // Si le type de leçon change et n'est plus 'video' ou 'pdf',
            // supprimez tout média associé (s'il était un fichier local) et réinitialisez mediaPath.
            if ($mediaPath && !Str::startsWith($mediaPath, ['http://', 'https://'])) {
                if (Storage::disk('public')->exists($mediaPath)) {
                    Storage::disk('public')->delete($mediaPath);
                }
            }
            $mediaPath = null; // Leçon de type 'text' ou 'quiz' n'a pas de média_url
        }

        // Mise à jour de la leçon dans la base de données
        $lesson->update([
            'section_id' => $request->section_id,
            'title_fr' => $request->title_fr,
            'title_en' => $request->title_en,
            'slug_fr' => Str::slug($request->title_fr),
            'slug_en' => Str::slug($request->title_en),
            'content_fr' => $lessonType === 'text' ? $request->content_fr : null,
            'content_en' => $lessonType === 'text' ? $request->content_en : null,
            'media_url' => $mediaPath, // Le chemin mis à jour ou l'URL
            'lesson_type' => $lessonType,
            'order_index' => $request->order_index,
            'duration_minutes' => $request->duration_minutes ?? null,
            'is_published' => $request->boolean('is_published'),
        ]);

        $request->session()->flash('msg_success', 'Leçon mise à jour avec succès !');
        return redirect()->back();
    }

    public function AdminDeleteLesson(Request $request)
    {
        $lesson = Lesson::find($request->del_id);
        if ($lesson) {
            // Supprimer le fichier média associé si c'est un fichier uploadé
            if ($lesson->media_url && !Str::startsWith($lesson->media_url, ['http://', 'https://'])) {
                if (Storage::disk('public')->exists($lesson->media_url)) {
                    Storage::disk('public')->delete($lesson->media_url);
                }
            }
            $lesson->delete();
            $request->session()->flash('msg_success', 'Leçon supprimée avec succès !');
        } else {
            $request->session()->flash('msg_error', 'Leçon non trouvée.');
        }
        return redirect()->route('admin.lessons');
    }
    // FIN LEÇONS


    /*
    |--------------------------------------------------------------------------
    | NOUVELLES MÉTHODES POUR LES QUIZ ET QUESTIONS/RÉPONSES
    |--------------------------------------------------------------------------
    */

    public function AdminQuizQuestions()
    {
        // Charge les questions avec leurs relations de leçon, section et cours pour l'affichage
        $quizQuestions = QuizQuestion::with(['lesson.section.course', 'answers'])
                                    ->orderBy('lesson_id')
                                    ->orderBy('order_index')
                                    ->get();
        return view('admin.quiz_questions.index', compact('quizQuestions'));
    }

    public function AdminCreateQuizQuestion()
    {
        // Récupère uniquement les leçons de type 'quiz'
        $quizLessons = Lesson::where('lesson_type', 'quiz')
                             ->with('section.course')
                             ->orderBy('title_fr')
                             ->get();
        return view('admin.quiz_questions.create', compact('quizLessons'));
    }

    public function AdminCreateValidQuizQuestion(Request $request)
    {
        $request->validate([
            'lesson_id' => 'required|exists:lessons,id',
            'question_text_fr' => 'required|string',
            'question_text_en' => 'required|string',
            'question_type' => 'required|in:multiple_choice,single_choice,true_false',
            'order_index' => 'required|integer|min:0',
            'answers' => 'required|array|min:2', // Au moins deux réponses
            'answers.*.answer_text' => 'required|string|max:255',
            'answers.*.is_correct' => 'boolean',
        ]);

        if ($request->question_type === 'single_choice') {
            if (!isset($request->correct_answer)) {
                return redirect()->back()->withInput()->withErrors([
                    'answers' => 'Sélectionnez une réponse correcte pour le choix unique.'
                ]);
            }
            $correctAnswersCount = 1;
        } else {
            $correctAnswersCount = collect($request->answers)->filter(fn ($a) =>
                isset($a['is_correct']) && $a['is_correct']
            )->count();
        }

        // Pour les questions à choix unique ou vrai/faux, s'assurer qu'il n'y a qu'une seule bonne réponse
        if (in_array($request->question_type, ['single_choice', 'true_false']) && $correctAnswersCount > 1) {
            return redirect()->back()->withInput()->withErrors(['answers' => 'Pour ce type de question, une seule réponse doit être correcte.']);
        }

        DB::beginTransaction();
        try {
            $quizQuestion = QuizQuestion::create([
                'lesson_id' => $request->lesson_id,
                'question_text_fr' => $request->question_text_fr,
                'question_text_en' => $request->question_text_en,
                'question_type' => $request->question_type,
                'order_index' => $request->order_index,
            ]);

            foreach ($request->answers as $index => $answerData) {
                $isCorrect = false;

                if ($request->question_type === 'single_choice' && !isset($request->correct_answer)) {
                    return redirect()->back()->withInput()->withErrors([
                        'answers' => 'Vous devez sélectionner une réponse correcte pour le choix unique.'
                    ]);
                } else {
                    $isCorrect = isset($answerData['is_correct']) && $answerData['is_correct'];
                }

                $quizQuestion->answers()->create([
                    'answer_text_en' => $answerData['answer_text_en'],
                    'is_correct' => $isCorrect,
                ]);
            }



            DB::commit();
            $request->session()->flash('msg_success', 'Question de quiz créée avec succès !');
            return redirect()->route('admin.quizze');

        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withInput()->withErrors(['error' => 'Erreur lors de la création de la question de quiz: ' . $e->getMessage()]);
        }
    }

    public function AdminEditQuizQuestion($id)
    {
        $quizQuestion = QuizQuestion::with('answers')->findOrFail($id);
        $quizLessons = Lesson::where('lesson_type', 'quiz')
                             ->with('section.course')
                             ->orderBy('title_fr')
                             ->get();
        return view('admin.quiz_questions.edit', compact('quizQuestion', 'quizLessons'));
    }

    
    public function AdminEditValidQuizQuestion(Request $request)
    {
        $request->validate([
            'id' => 'required|exists:quiz_questions,id',
            'lesson_id' => 'required|exists:lessons,id',
            'question_text_fr' => 'required|string',
            'question_text_en' => 'required|string',
            'question_type' => 'required|in:multiple_choice,single_choice,true_false',
            'order_index' => 'required|integer|min:0',
            'answers' => 'required|array|min:2',
            'answers.*.id' => 'nullable|exists:quiz_answers,id', // ID de la réponse existante
            'answers.*.answer_text' => 'required|string|max:255',
            'answers.*.is_correct' => 'boolean',
        ]);

        $correctAnswersCount = collect($request->answers)->filter(function ($answer) {
            return isset($answer['is_correct']) && $answer['is_correct'];
        })->count();

        if ($correctAnswersCount === 0) {
            return redirect()->back()->withInput()->withErrors(['answers' => 'Au moins une réponse doit être marquée comme correcte.']);
        }

        if (in_array($request->question_type, ['single_choice', 'true_false']) && $correctAnswersCount > 1) {
            return redirect()->back()->withInput()->withErrors(['answers' => 'Pour ce type de question, une seule réponse doit être correcte.']);
        }

        DB::beginTransaction();
        try {
            $quizQuestion = QuizQuestion::findOrFail($request->id);
            $quizQuestion->update([
                'lesson_id' => $request->lesson_id,
                'question_text_en' => $request->question_text_en,
                'question_type' => $request->question_type,
                'order_index' => $request->order_index,
            ]);

            // Gérer les réponses : supprimer celles qui ne sont plus là, mettre à jour les existantes, créer les nouvelles
            $existingAnswerIds = $quizQuestion->answers->pluck('id')->toArray();
            $submittedAnswerIds = collect($request->answers)->pluck('id')->filter()->toArray();

            // Supprimer les réponses qui ne sont plus soumises
            QuizAnswer::where('quiz_question_id', $quizQuestion->id)
                      ->whereNotIn('id', $submittedAnswerIds)
                      ->delete();

            foreach ($request->answers as $answerData) {
                if (isset($answerData['id']) && $answerData['id']) {
                    // Mettre à jour une réponse existante
                    $answer = QuizAnswer::findOrFail($answerData['id']);
                    $answer->update([
                        'answer_text_en' => $answerData['answer_text_en'],
                        'is_correct' => isset($answerData['is_correct']) && $answerData['is_correct'],
                    ]);
                } else {
                    // Créer une nouvelle réponse
                    $quizQuestion->answers()->create([
                        'answer_text_en' => $answerData['answer_text_en'],
                        'is_correct' => isset($answerData['is_correct']) && $answerData['is_correct'],
                    ]);
                }
            }

            DB::commit();
            $request->session()->flash('msg_success', 'Question de quiz mise à jour avec succès !');
            return redirect()->route('admin.quiz_questions');

        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withInput()->withErrors(['error' => 'Erreur lors de la mise à jour de la question de quiz: ' . $e->getMessage()]);
        }
    }

    public function AdminDeleteQuizQuestion(Request $request)
    {
        $quizQuestion = QuizQuestion::find($request->del_id);
        if ($quizQuestion) {
            // Les réponses seront supprimées en cascade si la relation est configurée ainsi dans la migration
            $quizQuestion->delete();
            $request->session()->flash('msg_success', 'Question de quiz supprimée avec succès !');
        } else {
            $request->session()->flash('msg_error', 'Question de quiz non trouvée.');
        }
        return redirect()->route('admin.quizze');
    }
    // FIN QUIZ ET QUESTIONS/RÉPONSES









    
    //profile
    public function AdminProfile()
    {
        return view('admin.profile.index');
    }


    // roles
    public function AdminRoles()
    {
        return view('admin.users.roles.index');
    }

    public function AdminEditRolesUsers()
    {
        return view('admin.users.roles.edit');
    }
    public function AdminCreateRolesUsers()
    {
        return view('admin.users.roles.create');
    }

    // calendrier
    public function Admincalendrier()
    {
        return view('admin.calendrier.calendrier_formation');
    }


    public function AdminCreateEnseignants()
    {
        return view('admin.enseignants.create');
    }

    // siteinfo
    public function AdminSiteinfo()
    {
        return view('admin.siteinfo.index');
    }

    
};






