<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class AdminAuth
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // 1. Vérifie si l'utilisateur est authentifié
        if (!Auth::check()) {
            // Si non authentifié, redirige vers la page de connexion de l'admin
            return redirect()->route('admin.login')->with('msg_error', 'Veuillez vous connecter pour accéder à cette section.');
        }

        $user = Auth::user();

        // 2. Vérifie si l'utilisateur a le rôle 'admin' ou 'super_admin'
        // Assurez-vous que le trait HasRoles est utilisé dans votre modèle App\Models\User
        if ($user && ($user->hasRole('admin') || $user->hasRole('super_admin'))) {
            // Si l'utilisateur a le bon rôle, continue la requête
            return $next($request);
        }

        // Si l'utilisateur est authentifié mais n'a PAS le rôle requis
        // Déconnectez-le et redirigez-le vers la page de connexion de l'admin
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        
        return redirect()->route('admin.login')->with('msg_error', 'Accès refusé. Vous n\'avez pas les permissions nécessaires.');
    }
}

