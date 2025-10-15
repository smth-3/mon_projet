<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Storage;

use Spatie\Permission\Models\Role;

use App\Models\User;
use App\Models\StudentProfile; 
use App\Models\InstructorProfile; 

class AuthController extends Controller
{
    public function register(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|string|email|max:255|unique:users',
                'password' => 'required|string|min:8|confirmed',
            ]);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Les données fournies ne sont pas valides.',
                'errors' => $e->errors(),
            ], 422);
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $studentRole = Role::where('name', 'student')->first();
        if ($studentRole) {
            $user->assignRole($studentRole);
            $user->studentProfile()->create([
                'enrollment_date' => now(),
            ]);
        } else {
            \Log::warning('Le rôle "student" n\'a pas été trouvé lors de l\'inscription. Assurez-vous que le seeder a été exécuté.');
        }

        Auth::login($user);

        // Charger les relations de rôle et de profil
        $user->load('roles', 'studentProfile', 'instructorProfile');

        // Charger les compteurs pour le profil étudiant APRES que le profil soit chargé
        if ($user->hasRole('student') && $user->studentProfile) {
            $user->loadCount(['enrolledCourses', 'certificates']);
            
            // NOUVEAU: Compter les cours terminés
            $completedCoursesCount = $user->enrolledCourses()->wherePivot('status', 'completed')->count();
            $user->studentProfile->completed_courses_count = $completedCoursesCount; // Ajouter au profil étudiant
            
            // Attacher les comptes existants directement au modèle StudentProfile pour le frontend
            $user->studentProfile->enrolled_courses_count = $user->enrolled_courses_count;
            $user->studentProfile->certificates_count = $user->certificates_count;
        }

        $user->roles->each(function ($role) {
            $role->setHidden(['pivot']);
        });

        return response()->json([
            'message' => 'Utilisateur inscrit et connecté avec succès.',
            'user' => $user
        ], 201);
    }

    public function login(Request $request)
    {
        try {
            $request->validate([
                'email' => 'required|string|email',
                'password' => 'required|string',
            ]);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Les données fournies ne sont pas valides.',
                'errors' => $e->errors(),
            ], 422);
        }

        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json(['message' => 'Identifiants invalides.'], 401);
        }

        $user = Auth::user();

        // Charger les relations de rôle et de profil
        $user->load('roles', 'studentProfile', 'instructorProfile');

        // Charger les compteurs pour le profil étudiant SI l'utilisateur est étudiant
        if ($user->hasRole('student') && $user->studentProfile) {
            $user->loadCount(['enrolledCourses', 'certificates']);
            
            // NOUVEAU: Compter les cours terminés
            $completedCoursesCount = $user->enrolledCourses()->wherePivot('status', 'completed')->count();
            $user->studentProfile->completed_courses_count = $completedCoursesCount; // Ajouter au profil étudiant

            // Attacher les comptes existants directement au modèle StudentProfile pour le frontend
            $user->studentProfile->enrolled_courses_count = $user->enrolled_courses_count;
            $user->studentProfile->certificates_count = $user->certificates_count;
        }

        $user->roles->each(function ($role) {
            $role->setHidden(['pivot']);
        });
        
        return response()->json([
            'message' => 'Connexion réussie.',
            'user' => $user
        ], 200);
    }

    public function updateProfile(Request $request)
    {
        $user = Auth::user();

        try {
            $request->validate([
                'name' => 'sometimes|required|string|max:255',
                'phone_number' => 'nullable|string|max:20',
                'biography' => 'nullable|string|max:1000',
                'skill_occupation' => 'nullable|string|max:255',
                'date_of_birth' => 'nullable|date',
                'address' => 'nullable|string|max:255',
                'profile_picture' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
                'gender' => 'nullable|in:male,female,other',
                'education_level' => 'nullable|string|max:255',
                'bio' => 'nullable|string|max:1000', 
                'specialization' => 'nullable|string|max:255', 
                'qualifications' => 'nullable|string|max:1000', 
            ]);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Les données fournies ne sont pas valides.',
                'errors' => $e->errors(),
            ], 422);
        }

        $user->fill($request->only('name'));
        $user->save();

        $profilePictureUrl = null;
        if ($request->hasFile('profile_picture')) {
            if ($user->studentProfile && $user->studentProfile->profile_picture_url) {
                $oldPath = str_replace(url('/storage'), 'public', $user->studentProfile->profile_picture_url);
                if (Storage::exists($oldPath)) {
                    Storage::delete($oldPath);
                }
            } elseif ($user->instructorProfile && $user->instructorProfile->profile_picture_url) {
                 $oldPath = str_replace(url('/storage'), 'public', $user->instructorProfile->profile_picture_url);
                if (Storage::exists($oldPath)) {
                    Storage::delete($oldPath);
                }
            }
            
            $path = $request->file('profile_picture')->store('public/profile_pictures');
            $profilePictureUrl = Storage::url($path); 
        }

        if ($user->hasRole('student')) {
            $studentProfile = $user->studentProfile;
            if (!$studentProfile) {
                $studentProfile = $user->studentProfile()->create([]);
            }
            $updateData = $request->only([
                'phone_number',
                'biography', 
                'skill_occupation', 
                'date_of_birth',
                'address',
                'gender',
                'education_level',
            ]);
            if ($profilePictureUrl) {
                $updateData['profile_picture_url'] = $profilePictureUrl;
            }
            $studentProfile->fill($updateData);
            $studentProfile->save();
        } elseif ($user->hasRole('instructor')) {
            $instructorProfile = $user->instructorProfile;
            if (!$instructorProfile) {
                $instructorProfile = $user->instructorProfile()->create([]);
            }
            $updateData = $request->only([
                'phone_number',
                'bio', 
                'specialization', 
                'qualifications',
                'address'
            ]);
            if ($profilePictureUrl) {
                $updateData['profile_picture_url'] = $profilePictureUrl;
            }
            $instructorProfile->fill($updateData);
            $instructorProfile->save();
        }

        // Recharger l'utilisateur avec les relations et les compteurs mis à jour pour le renvoyer au frontend
        $user->load('roles', 'studentProfile', 'instructorProfile'); 

        if ($user->hasRole('student') && $user->studentProfile) {
            $user->loadCount(['enrolledCourses', 'certificates']);
            
            // NOUVEAU: Compter les cours terminés après la mise à jour
            $completedCoursesCount = $user->enrolledCourses()->wherePivot('status', 'completed')->count();
            $user->studentProfile->completed_courses_count = $completedCoursesCount;

            $user->studentProfile->enrolled_courses_count = $user->enrolled_courses_count;
            $user->studentProfile->certificates_count = $user->certificates_count;
        }

        return response()->json([
            'message' => 'Profil mis à jour avec succès.',
            'user' => $user
        ], 200);
    }

    public function changePassword(Request $request)
    {
        try {
            $request->validate([
                'current_password' => 'required|string',
                'new_password' => 'required|string|min:8|confirmed',
            ]);
        } catch (ValidationException $e) {
            return response()->json([
                'message' => 'Les données fournies ne sont pas valides.',
                'errors' => $e->errors(),
            ], 422);
        }

        $user = Auth::user();

        if (!Hash::check($request->current_password, $user->password)) {
            return response()->json([
                'message' => 'Le mot de passe actuel est incorrect.',
                'errors' => ['current_password' => ['Le mot de passe actuel est incorrect.']],
            ], 400); 
        }

        $user->password = Hash::make($request->new_password);
        $user->save();

        return response()->json(['message' => 'Mot de passe mis à jour avec succès.'], 200);
    }

    public function logout(Request $request)
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Déconnexion réussie.'], 200);
    }
}
