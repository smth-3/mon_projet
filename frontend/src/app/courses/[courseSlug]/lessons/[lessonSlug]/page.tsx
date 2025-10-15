// src/app/courses/[slug]/lessons/[lessonSlug]/page.tsx
"use client";

import { useEffect, useState } from "react";
import Wrapper from "@/layouts/Wrapper";
import HeaderOne from "@/layouts/headers/HeaderOne";
import FooterOne from "@/layouts/footers/FooterOne";
import BreadcrumbOne from "@/components/common/breadcrumb/BreadcrumbOne";
import LessonArea from "@/components/courses/lesson/LessonArea";
import { 
    getLessonData, // ✅ CORRIGÉ: Utiliser le bon nom de fonction
    CourseData, 
    LessonData, 
    getLessonTitle as getLessonTitleHelper, 
    getCourseTitle 
} from '@/lib/auth';
import { useTranslation } from 'next-i18next';
import { toast } from 'react-toastify';

const LessonPage = ({ params }: { params: { courseSlug: string; lessonSlug: string } }) => {
    const { t, i18n } = useTranslation('common');
    const [lesson, setLesson] = useState<LessonData | null>(null);
    const [course, setCourse] = useState<CourseData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchLesson = async () => {
            setLoading(true);
            setError(null);
            try {
                // ✅ CORRIGÉ: Appel de getLessonData au lieu de getLessonDetails
                const result = await getLessonData(params.courseSlug, params.lessonSlug); 
                if (result.success && result.course && result.currentLesson) {
                    setLesson(result.currentLesson);
                    setCourse(result.course);
                } else {
                    setError(result.message || t("lesson.lessonNotFound") || "Leçon non trouvée.");
                    toast.error(result.message || t("lesson.unexpectedError") || "Une erreur inattendue est survenue.");
                }
            } catch (err) {
                setError(t("lesson.unexpectedError") || "Une erreur inattendue est survenue.");
                toast.error(t("lesson.unexpectedError") || "Une erreur inattendue est survenue.");
                console.error("Failed to fetch lesson details:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchLesson();
    }, [params.slug, params.lessonSlug, t]);

    // ... (le reste du code est inchangé)

    if (loading) {
        return (
            <Wrapper>
                <HeaderOne />
                <main className="main-area fix">
                    <BreadcrumbOne 
                        title={t("lesson.loadingLesson") || "Chargement de la leçon..."} 
                        sub_title={t("lesson.lessonDetailsSubTitle") || "Détails de la leçon"} 
                    />
                    <section className="courses__details-area section-py-120">
                        <div className="container">
                            <div className="text-center py-10">
                                <p className="text-lg text-gray-700">{t("lesson.loadingLesson") || "Chargement de la leçon..."}</p>
                            </div>
                        </div>
                    </section>
                </main>
                <FooterOne />
            </Wrapper>
        );
    }

    if (error || !lesson || !course) {
        return (
            <Wrapper>
                <HeaderOne />
                <main className="main-area fix">
                    <BreadcrumbOne 
                        title={t("lesson.lessonNotFound") || "Leçon non trouvée"} 
                        sub_title={t("lesson.lessonDetailsSubTitle") || "Détails de la leçon"} 
                    />
                    <section className="courses__details-area section-py-120">
                        <div className="container">
                            <div className="text-center py-10 text-red-600">
                                <p>{error}</p>
                            </div>
                        </div>
                    </section>
                </main>
                <FooterOne />
            </Wrapper>
        );
    }

    const lessonTitle = getLessonTitleHelper(lesson, i18n.language);
    const courseTitle = getCourseTitle(course, i18n.language);

    return (
        <Wrapper>
            <HeaderOne />
            <main className="main-area fix">
                <BreadcrumbOne title={lessonTitle} sub_title={courseTitle} />
                <LessonArea courseData={course} currentLesson={lesson} />
            </main>
            <FooterOne />
        </Wrapper>
    );
};

export default LessonPage;