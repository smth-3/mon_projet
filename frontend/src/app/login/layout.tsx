// src/app/login/layout.tsx
// Ce fichier est un Server Component par défaut, donc il peut exporter metadata.
import React from 'react';

export const metadata = {
  title: "Groupe Icare - Connexion",
  description: "Page de connexion de Groupe Icare.",
  // Ajoutez d'autres meta tags si nécessaire
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
    </>
  );
}
