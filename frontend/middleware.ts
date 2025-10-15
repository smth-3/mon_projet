// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Vérifie si l'utilisateur a un cookie de session Laravel
  const isAuthenticated = !!request.cookies.get('laravel_session')?.value;

  // Liste des pages protégées (tableaux de bord et profils)
  const protectedPaths = [
    '/student-dashboard',
    '/student-profile',
    '/student-setting',
    '/instructor-dashboard',
  ];

  // Vérifie si l'URL actuelle correspond à une page protégée
  const isProtectedRoute = protectedPaths.some((path) =>
    pathname.startsWith(path)
  );

  // Si c'est une page protégée et que l'utilisateur n'est pas connecté → redirection vers /login
  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Sinon, on laisse passer
  return NextResponse.next();
}

// Ce middleware s'exécute uniquement sur les routes listées dans le matcher
export const config = {
  matcher: [
    '/student-dashboard/:path*',
    '/student-profile/:path*',
    '/student-setting/:path*',
    '/instructor-dashboard/:path*',
  ],
};
