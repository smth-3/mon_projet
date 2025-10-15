// src/dashboard/dashboard-common/DashboardBanner.tsx
"use client";

import BtnArrow from "@/svg/BtnArrow";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from '@/providers/AuthProvider';
import { useTranslation } from 'react-i18next';

// Importez l'image d'avatar par défaut unique.
// Il est préférable d'utiliser une image par défaut générique ou spécifique à l'instructeur
// qui est directement dans votre dossier public, comme nous l'avons fait pour l'étudiant.
// Par exemple: import defaultAvatar from "/public/img/profil_student/default_avatar.png";
// Si instructor_details01.jpg est votre avatar par défaut, assurez-vous qu'il est accessible via /public.
import defaultAvatar from "/public/assets/img/profil_student/avatar_female.png"; // Recommandé: un avatar neutre ou instructeur par défaut
// Si vous voulez utiliser l'image d'asset, assurez-vous qu'elle est statique et ne change pas.
// import defaultAvatarFromAssets from "@/assets/img/courses/details_instructors01.jpg";


import instructor_dashboard_bg from "@/assets/img/bg/instructor_dashboard_bg.jpg"; // Image de fond pour instructeur

const DashboardBanner = () => {
    const { user, isAuthenticated } = useAuth();
    const { t } = useTranslation('common');

    // Définir l'URL de base du backend
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    // Fonction pour obtenir l'URL de l'avatar par défaut unique
    const getSingleDefaultAvatarSrc = () => {
        return defaultAvatar.src; // Utilise le chemin de l'image importée depuis public
        // Si vous utilisez defaultAvatarFromAssets, ce serait: return defaultAvatarFromAssets.src;
    };

    // Détermine l'URL de l'image de profil à afficher
    // Concatène l'URL du backend si profile_picture_url est un chemin relatif
    const profileImageUrl = user?.instructor_profile?.profile_picture_url
        ? `${backendUrl}${user.instructor_profile.profile_picture_url}`
        : getSingleDefaultAvatarSrc(); // Fallback vers l'avatar par défaut

    // Ces valeurs devraient idéalement venir de votre backend via l'objet 'user'
    // Pour l'exemple, elles restent statiques
    const totalReviews = 15; // Exemple statique
    const averageRating = 4.5; // Exemple statique

    return (
        <div className="dashboard__top-wrap">
            <div className="dashboard__top-bg" style={{ backgroundImage: `url(${instructor_dashboard_bg.src})` }}></div>
            <div className="dashboard__instructor-info">
                <div className="dashboard__instructor-info-left">
                    <div className="thumb">
                        <Image
                            src={profileImageUrl} // Utilise l'URL complète ou l'avatar par défaut
                            alt={user?.name || t("profile.user")}
                            width={80}
                            height={80}
                            style={{ borderRadius: '50%', objectFit: 'cover' }}
                            onError={(e) => {
                                // En cas d'erreur de chargement de l'image (par exemple, URL cassée),
                                // on s'assure d'afficher l'avatar par défaut.
                                e.currentTarget.src = getSingleDefaultAvatarSrc();
                            }}
                        />
                    </div>
                    <div className="content">
                        <h4 className="title">{user?.name || t('dashboard.user')}</h4>
                        <div className="review__wrap review__wrap-two">
                            <div className="rating">
                                {/* Afficher les étoiles en fonction de averageRating si vous avez cette logique */}
                                {[...Array(5)].map((_, i) => (
                                    <i key={i} className={`fas fa-star ${i < Math.floor(averageRating) ? '' : 'empty'}`}></i>
                                ))}
                            </div>
                            <span>({totalReviews} {t('profile.reviews')})</span>
                        </div>
                    </div>
                </div>
                <div className="dashboard__instructor-info-right">
                    {isAuthenticated && (
                        <Link href="/instructor-courses/create" className="btn btn-two arrow-btn">
                            {t('menu.create_course')} <BtnArrow />
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DashboardBanner;
