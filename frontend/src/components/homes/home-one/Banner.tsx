// src/components/homes/home-one/Banner.tsx
'use client'; // Ce composant est destiné à s'exécuter côté client (Next.js)

import React from 'react';
import { Trans, useTranslation } from 'react-i18next';
import Image from 'next/image';
import Link from 'next/link';
import SvgAnimation from '@/hooks/SvgAnimation'; // Animation SVG personnalisée
import BtnArrow from '@/svg/BtnArrow'; // Flèche SVG pour le bouton
import { GraduationCap, BadgeCheck, Users } from "lucide-react";

// Importation des images utilisées dans la bannière

const Banner: React.FC = () => {
   const { t } = useTranslation('common'); // Utilisation de la fonction de traduction
   // Initialise l'animation SVG avec le chemin de l'image
   const svgIconRef = SvgAnimation('/assets/img/objects/title_shape.svg');

   return (
      <section
         className="banner-area banner-bg tg-motion-effects"
         style={{
            backgroundImage: `url(/assets/img/banner/banner1.jpg)`,
            height: '300px',       // ↑ ajuste selon tes besoins
            backgroundSize: 'cover', // l'image couvre toute la section
            backgroundPosition: 'center', // centre l'image
         }}
      >
         <div className="banner__author-item">
                           
         </div>
         {/* Forme en bas à droite */}
         
         
      </section>
   );

};

export default Banner;
