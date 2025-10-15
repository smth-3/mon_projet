// src/app/registration/layout.tsx
// Ce fichier est un Server Component par défaut, donc il peut exporter metadata.
import React from 'react';

export const metadata = {
  title: "Groupe Icare - Inscription",
  description: "Page d'inscription de Groupe Icare.",
  // Ajoutez d'autres meta tags si nécessaire
};

export default function RegistrationLayout({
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
