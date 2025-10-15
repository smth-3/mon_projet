// File: next.config.mjs
import i18nConfig from './next-i18next.config.js';

/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: i18nConfig.i18n,
  // NOUVEAU: Ajoutez la configuration des images ici
  images: {
    // Liste des domaines d'où Next.js est autorisé à charger des images.
    domains: [
      'placehold.co', // Pour les avatars par défaut
      'localhost',    // Si vos images Laravel sont servies depuis localhost:8000
      // Ajoutez d'autres domaines si nécessaire, par exemple: 'your-cdn-domain.com'
    ],
  },
  // autres configs éventuelles
};

export default nextConfig;
