<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App; // Import pour la gestion de la locale
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    /**
    * Handle an incoming request.
    *
    * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
    */
    public function handle(Request $request, Closure $next): Response
    {
        // 1. Lire la locale depuis l'en-tête Accept-Language
        // Laravel peut déjà faire une partie du travail, mais on peut être plus explicite.
        // On prend la première langue préférée (ex: fr, en-US, en)
        $locale = $request->getPreferredLanguage(['fr', 'en']);

        // Si l'en-tête ne contient pas nos langues supportées ou n'est pas présent,
        // on peut définir une locale par défaut (par exemple, 'fr').
        if (!in_array($locale, ['fr', 'en'])) {
            $locale = config('app.locale', 'fr'); // Utilise la locale par défaut de config/app.php
        }

        // Définir la locale de l'application Laravel
        App::setLocale($locale);

        return $next($request);
    }
}
