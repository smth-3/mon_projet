// src/dashboard/dashboard-common/DashboardBannerTwo.tsx
"use client";
import Image from "next/image";
import InjectableSvg from "@/hooks/InjectableSvg";
import { useAuth } from '@/providers/AuthProvider';
import { useTranslation } from 'react-i18next';

const DEFAULT_STUDENT_AVATAR_SRC = "/assets/img/profil_student/avatar_female.png"; 

import student_cover_bg from "@/assets/img/bg/student_bg.jpg"; 

const DashboardBannerTwo = () => {
    const { user } = useAuth();
    const { t } = useTranslation('common');

    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    // URL complète de la photo de profil du backend (si existante)
    const profileImageUrlFromBackend = user?.student_profile?.profile_picture_url
        ? `${backendUrl}${user.student_profile.profile_picture_url}`
        : null; 

    // Détermine l'URL de l'image de profil à afficher
    const finalProfileImageUrl = profileImageUrlFromBackend || DEFAULT_STUDENT_AVATAR_SRC;

    // Récupère le nombre réel de cours inscrits et de certificats depuis l'objet user.student_profile
    // Ces valeurs proviennent maintenant du backend modifié.
    const enrolledCoursesCount = user?.student_profile?.enrolled_courses_count || 0; 
    const certificatesCount = user?.student_profile?.certificates_count || 0; 

    return (
        <div className="dashboard__top-wrap">
            <div className="dashboard__top-bg" style={{ backgroundImage: `url(${student_cover_bg.src})` }}></div>
            <div className="dashboard__instructor-info">
                <div className="dashboard__instructor-info-left">
                    <div className="thumb">
                        <Image
                            src={finalProfileImageUrl} 
                            alt={user?.name || t("profile.user")}
                            width={80}
                            height={80}
                            style={{ borderRadius: '50%', objectFit: 'cover' }}
                            onError={(e) => { e.currentTarget.src = DEFAULT_STUDENT_AVATAR_SRC; }} 
                        />
                    </div>
                    <div className="content">
                        <h4 className="title">{user?.name || t('dashboard.user')}</h4>
                        <ul className="list-wrap">
                            <li>
                                <InjectableSvg src="/assets/img/icons/course_icon03.svg" alt={t('dashboard.coursesEnrolledAlt') || 'Icône de cours inscrits'} className="injectable" />
                                {t('dashboard.coursesEnrolled', { count: enrolledCoursesCount })}
                            </li>
                            <li>
                                <InjectableSvg src="/assets/img/icons/course_icon05.svg" alt={t('dashboard.certificatesAlt') || 'Icône de certificats'} className="injectable" />
                                {t('dashboard.certificates', { count: certificatesCount })}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardBannerTwo;
