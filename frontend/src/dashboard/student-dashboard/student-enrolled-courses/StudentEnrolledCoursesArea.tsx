// src/dashboard/student-dashboard/student-enrolled-courses/StudentEnrolledCoursesArea.tsx
"use client"; 

import DashboardBannerTwo from "@/dashboard/dashboard-common/DashboardBannerTwo";
import DashboardSidebarTwo from "@/dashboard/dashboard-common/DashboardSidebarTwo";
// CORRECTION D'IMPORTATION: Assurez-vous que le chemin correspond à l'emplacement réel du fichier.
// Le composant StudentEnrolledCoursesContent est situé directement sous 'student-dashboard/'
import StudentEnrolledCoursesContent from "@/dashboard/student-dashboard/student-dashboard/StudentEnrolledCoursesContent"; 
import Image from "next/image";
import bg_img from "@/assets/img/bg/dashboard_bg.jpg";
import { useAuth } from "@/providers/AuthProvider"; 
import { useTranslation } from "react-i18next";

const StudentEnrolledCoursesArea = () => {
    const { user, isLoading, isAuthenticated } = useAuth();
    const { t } = useTranslation("common");

    if (isLoading) {
        return (
            <section className="dashboard__area section-pb-120">
                <div className="dashboard__bg"><Image src={bg_img} alt="background" fill style={{ objectFit: 'cover' }} /></div>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-9">
                            <div className="dashboard-content text-center py-5">
                                <h4 className="title">{t('dashboard.loadingUserData')}</h4>
                                <p>{t('dashboard.pleaseWait')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    if (!isAuthenticated || !user || !user.roles?.some(role => role.name === 'student')) {
        return (
            <section className="dashboard__area section-pb-120">
                <div className="dashboard__bg"><Image src={bg_img} alt="background" fill style={{ objectFit: 'cover' }} /></div>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-9">
                            <div className="dashboard-content text-center py-5">
                                <h4 className="title">{t('common.unauthorizedAccess')}</h4>
                                <p>{t('common.pleaseLoginAsStudent')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="dashboard__area section-pb-120">
            <div className="dashboard__bg"><Image src={bg_img} alt="background" fill style={{ objectFit: 'cover' }} /></div>
            <div className="container">
                <DashboardBannerTwo />
                <div className="dashboard__inner-wrap">
                    <div className="row">
                        <DashboardSidebarTwo />
                        <div className="col-lg-9">
                            {/* Afficher le contenu des cours inscrits ici */}
                            <StudentEnrolledCoursesContent /> 
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StudentEnrolledCoursesArea;
