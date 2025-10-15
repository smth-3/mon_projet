// src/components/ProtectedRoute.tsx
'use client';

import { useAuth } from '@/providers/AuthProvider';
import { useRouter } from 'next/navigation'; // usePathname n'est pas directement utilisé ici, peut être retiré si non nécessaire
import { useEffect } from 'react';
import LoadingScreen from '@/components/LoadingScreen/LoadingScreen';

// Composant de route protégée qui gère l'accès en fonction de l'authentification et des rôles.
export default function ProtectedRoute({ children, requiredRole }: {
  children: React.ReactNode;
  requiredRole: 'student' | 'instructor' | 'admin';
}) {
  // Récupère l'état d'authentification et les fonctions du contexte AuthProvider
  const { user, isLoading, isAuthenticated, hasRole } = useAuth();
  const router = useRouter(); // Hook pour la navigation

  // Effet pour gérer les redirections basées sur l'état d'authentification et les rôles
  useEffect(() => {
    // Ne rien faire tant que l'état d'authentification est en cours de chargement
    if (isLoading) {
      return;
    }

    // Si l'utilisateur n'est pas authentifié OU n'a pas le rôle requis
    if (!isAuthenticated || !hasRole(requiredRole)) {
      // Redirige vers la page d'accueil.
      // Le AuthProvider (pour les utilisateurs connectés avec un mauvais rôle)
      // ou le middleware (pour les utilisateurs non authentifiés) prendra le relais
      // pour la redirection finale vers le dashboard correct ou la page de connexion.
      router.replace('/');
    }
  }, [isLoading, isAuthenticated, user, requiredRole, hasRole, router]); // Dépendances de l'effet

  // Affiche un écran de chargement tant que l'état d'authentification n'est pas prêt
  if (isLoading) {
    return <LoadingScreen />;
  }

  // Si l'utilisateur est authentifié ET a le rôle requis, affiche le contenu protégé
  if (isAuthenticated && hasRole(requiredRole)) {
    return <>{children}</>;
  }

  // Si l'exécution arrive ici, cela signifie que l'utilisateur n'est pas autorisé
  // et a déjà été redirigé par l'effet. On retourne null pour éviter un flash de contenu non autorisé.
  return null;
}
