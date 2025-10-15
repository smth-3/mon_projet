// src/components/courses/lesson/index.tsx

"use client";

import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderOne from "@/layouts/headers/HeaderOne";
import LessonArea from "./LessonArea";
import { getLessonData, CourseData, LessonData } from '@/lib/auth';
import { useTranslation } from 'react-i18next';

interface LessonProps {
    courseSlug: string;
    lessonSlug: string;
}

const Lesson = ({ courseSlug, lessonSlug }: LessonProps) => {
    const { t } = useTranslation('common');
    const [loading, setLoading] = useState(true);
    const [courseData, setCourseData] = useState<CourseData | null>(null);
    const [currentLesson, setCurrentLesson] = useState<LessonData | null>(null);

    useEffect(() => {
        const fetchLesson = async () => {
            setLoading(true);
            try {
                const result = await getLessonData(courseSlug, lessonSlug);
                // ✅ CORRECTION : Assurez-vous que les deux objets sont présents
                if (result.success && result.course && result.currentLesson) {
                    setCourseData(result.course);
                    setCurrentLesson(result.currentLesson);
                } else {
                    // ✅ CORRECTION : Ne pas définir d'erreur, laisser les états à null
                    toast.error(result.message || t('courseDetails.errorLoadingLesson') || "Erreur lors du chargement de la leçon.");
                }
            } catch (err: any) {
                // ✅ L'erreur de l'API est gérée ici.
                setCourseData(null);
                setCurrentLesson(null);
                toast.error(err.message || t('courseDetails.errorLoadingLesson') || "Erreur lors du chargement de la leçon.");
            } finally {
                setLoading(false);
            }
        };

        fetchLesson();
    }, [courseSlug, lessonSlug, t]);

    // L'ordre des vérifications est important
    if (loading) {
        return (
            <>
                <HeaderOne />
                <main className="main-area fix text-center py-5">
                    <div className="loading-state">{t('courseDetails.loading') || "Chargement..."}</div>
                </main>
                <FooterOne />
            </>
        );
    }

    // ✅ CORRECTION : Cette vérification gère maintenant toutes les erreurs (données manquantes, erreur réseau, etc.)
    if (!courseData || !currentLesson) {
        return (
            <>
                <HeaderOne />
                <main className="main-area fix text-center py-5">
                    <div className="error-state">{t('courseDetails.noData') || "Aucune donnée de leçon trouvée."}</div>
                </main>
                <FooterOne />
            </>
        );
    }

    return (
        <>
            <HeaderOne />
            <main className="main-area fix">
                <LessonArea 
                    courseData={courseData} 
                    currentLesson={currentLesson} 
                />
            </main>
            <FooterOne />
        </>
    );
};

export default Lesson;
