"use client";

import React from "react";
import Count from "@/components/common/Count";
import DashboardBannerTwo from "@/dashboard/dashboard-common/DashboardBannerTwo";
import DashboardSidebarTwo from "@/dashboard/dashboard-common/DashboardSidebarTwo";
import StudentEnrolledCoursesContent from "@/dashboard/student-dashboard/student-dashboard/StudentEnrolledCoursesContent"; 
import Image from "next/image";
import bg_img from "@/assets/img/bg/dashboard_bg.jpg";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/providers/AuthProvider";
import { BookOpen, CheckCircle, Award } from "lucide-react";

interface DashboardStudentCountType {
    id: number;
    icon: React.ElementType;
    count: number;
    title: string;
}

const StudentDashboardArea = () => {
    const { t } = useTranslation("common");
    const { user, isLoading, isAuthenticated } = useAuth();
    const [counters, setCounters] = React.useState({
        enrolled_courses_count: user?.student_profile?.enrolled_courses_count || 0,
        completed_courses_count: user?.student_profile?.completed_courses_count || 0,
        certificates_count: user?.student_profile?.certificates_count || 0,
    });

    if (isLoading) return (
        <section className="dashboard__area section-pb-120">
            <div className="dashboard__bg"><Image src={bg_img} alt="background" fill style={{ objectFit: 'cover' }} /></div>
            <div className="container text-center py-5">
                <h4>{t('dashboard.loadingUserData')}</h4>
                <p>{t('dashboard.pleaseWait')}</p>
            </div>
        </section>
    );

    if (!isAuthenticated || !user || !user.roles?.some(r => r.name === 'student')) return (
        <section className="dashboard__area section-pb-120">
            <div className="dashboard__bg"><Image src={bg_img} alt="background" fill style={{ objectFit: 'cover' }} /></div>
            <div className="container text-center py-5">
                <h4>{t('common.unauthorizedAccess')}</h4>
                <p>{t('common.pleaseLoginAsStudent')}</p>
            </div>
        </section>
    );

    const dashboard_counter_items: DashboardStudentCountType[] = [
        { id: 1, icon: BookOpen, count: counters.enrolled_courses_count, title: "studentDashboard.counterTitles.total_courses" },
        { id: 2, icon: CheckCircle, count: counters.completed_courses_count, title: "studentDashboard.counterTitles.completed_courses" },
        { id: 3, icon: Award, count: counters.certificates_count, title: "studentDashboard.counterTitles.certificates_earned" },
    ];

    return (
        <section className="dashboard__area section-pb-120">
            <div className="dashboard__bg"><Image src={bg_img} alt="background" fill style={{ objectFit: 'cover' }} /></div>
            <div className="container">
                <DashboardBannerTwo />
                <div className="dashboard__inner-wrap row">
                    <DashboardSidebarTwo />
                    <div className="col-lg-9">
                        <div className="dashboard__count-wrap">
                            <div className="dashboard__content-title"><h4 className="title">{t('dashboard.studentDashboardTitle')}</h4></div>
                            <div className="row">
                                {dashboard_counter_items.map(item => {
                                    const Icon = item.icon;
                                    return (
                                        <div key={item.id} className="col-lg-4 col-md-4 col-sm-6">
                                            <div className="dashboard__counter-item">
                                                <div className="icon"><Icon size={32} color="#fff" /></div>
                                                <div className="content">
                                                    <span className="count"><Count number={item.count} /></span>
                                                    <p style={{ marginTop: "14px" }}>{t(item.title)}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <StudentEnrolledCoursesContent onProgressUpdate={setCounters} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StudentDashboardArea;
