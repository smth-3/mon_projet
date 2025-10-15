<?php

namespace App\Http\Middleware;

use Illuminate\Auth\Middleware\Authenticate as Middleware;
use Illuminate\Http\Request;

class Authenticate extends Middleware
{
    /**
     * Get the path the user should be redirected to when they are not authenticated.
     */
    protected function redirectTo($request)
    {
        // Si c'est une requête API, ne pas rediriger
        if ($request->is('api/*')) {
            abort(response()->json(['message' => 'Non authentifié.'], 401));
        }

        return route('admin.login');
    }

}
