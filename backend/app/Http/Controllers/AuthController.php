<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use App\Models\User; // Assurez-vous que le modèle User est importé
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller // C'est le contrôleur pour les vues Blade
{
    /** REQUETE LOGIN **/
    public function Adminlogin()
    {
        return view('admin.login');
    }

    public function PostLogin(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ], [
            'email.required' => 'Le champ email est requis.',
            'email.email' => 'Le format de l\'email est invalide.',
            'password.required' => 'Le champ mot de passe est requis.'
        ]);

        if (Auth::attempt($validated)) {
            $user = Auth::user(); // Récupère l'utilisateur qui vient d'être authentifié

            // Vérifie si l'utilisateur a le rôle 'admin' ou 'super_admin'
            // Assurez-vous que le trait HasRoles est utilisé dans votre modèle User.php
            if ($user && ($user->hasRole('admin') || $user->hasRole('super_admin'))) {
                $request->session()->regenerate(); // Régénère la session pour éviter les attaques de fixation de session
                return redirect()->route('admin.dashboard'); // Redirige vers le tableau de bord de l'admin
            } else {
                // Si l'utilisateur n'a PAS le rôle requis, déconnectez-le immédiatement
                Auth::logout();
                $request->session()->invalidate(); // Invalide la session
                $request->session()->regenerateToken(); // Régénère le jeton CSRF

                // Redirige vers la page de connexion avec un message d'erreur
                return redirect()->back()->with('msg_error', 'Accès refusé. Seuls les administrateurs peuvent se connecter ici.');
            }
        } else {
            // Si l'authentification échoue (mauvais identifiants)
            return redirect()->back()->with('msg_error', 'Mot de passe ou E-mail incorrect !');
        }
    }

    // ... (Vos autres méthodes comme AdminForgotPassword, PostForgotPassword)

    public function AdminLogout(Request $request)
    {
        Auth::logout(); // Déconnecte l'utilisateur
        $request->session()->invalidate(); // Invalide la session actuelle
        $request->session()->regenerateToken(); // Régénère le token CSRF pour la prochaine requête

        return redirect()->route('admin.login'); // Redirige vers la page de connexion de l'admin
    }
}
