// src/dashboard/instructor-dashboard/dashboard-home/DashboardHomeArea.tsx
"use client"; // Assurez-vous que c'est un composant client

import DashboardSidebar from "@/dashboard/dashboard-common/DashboardSidebar";
import DashboardBanner from "../../dashboard-common/DashboardBanner";
import DashboardCounter from "./DashboardCounter";
import DashboardReviewTable from "./DashboardReviewTable";
import Link from "next/link";
import BtnArrow from "@/svg/BtnArrow";
import Image from "next/image";

import bg_img from "@/assets/img/bg/dashboard_bg.jpg";
import { useTranslation } from "react-i18next"; // Importez useTranslation

const DashboardHomeArea = () => {
    const { t } = useTranslation('common'); // Initialise useTranslation

    return (
        <section className="dashboard__area section-pb-120">
            <div className="dashboard__bg">
                <Image src={bg_img} alt="Dashboard Background" fill style={{ objectFit: 'cover' }} />
            </div>
            <div className="container">
                <DashboardBanner />
                <div className="dashboard__inner-wrap">
                    <div className="row">
                        <DashboardSidebar />
                        <div className="col-lg-9">
                            <div className="dashboard__count-wrap">
                                <div className="dashboard__content-title">
                                    <h4 className="title">{t('dashboard.dashboardTitle')}</h4> {/* Traduction du titre */}
                                </div>
                                <div className="row">
                                    <DashboardCounter />
                                </div>
                            </div>
                            {/* Assurez-vous que DashboardCourse est approprié pour un instructeur ou retirez-le si non */}
                            {/* <DashboardCourse /> */}

                            <div className="dashboard__content-wrap">
                                <div className="dashboard__content-title">
                                    <h4 className="title">{t('instructorDashboard.myCoursesTitle')}</h4> {/* Traduction du titre */}
                                </div>
                                <div className="row">
                                    <div className="col-12">
                                        <div className="dashboard__review-table">
                                            <DashboardReviewTable />
                                        </div>
                                    </div>
                                </div>
                                <div className="load-more-btn text-center mt-20">
                                    <Link href="/instructor-courses" className="link-btn"> {/* Lien vers les cours de l'instructeur */}
                                        {t('instructorDashboard.browseAllCourses')} <BtnArrow /> {/* Traduction du lien */}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default DashboardHomeArea;
