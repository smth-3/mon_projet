// src/app/course-details/[slug]/page.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import BreadcrumbOne from "@/components/common/breadcrumb/BreadcrumbOne";
import CourseDetailsArea from "@/components/courses/course-details/CourseDetailsArea";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderOne from "@/layouts/headers/HeaderOne";
import Wrapper from "@/layouts/Wrapper";
import { 
    getCourseDetails, 
    CourseData,
    getCourseTitle as getCourseTitleHelper,
    SectionData, 
    LessonData
} from '@/lib/auth'; 
import { useTranslation } from 'next-i18next'; 
import { toast } from 'react-toastify'; 

// ✅ NOUVEAU: Logique corrigée pour l'accessibilité séquentielle des leçons
const updateLessonsAccessibility = (sections: SectionData[], isEnrolled: boolean) => {
    const allLessons: LessonData[] = [];
    sections.forEach(section => section.lessons.forEach(lesson => allLessons.push(lesson)));

    let previousLessonIsCompleted = true; // Commence avec la prémisse que la "leçon précédente" est terminée (pour la première leçon)
    allLessons.forEach(lesson => {
        lesson.is_accessible = isEnrolled && previousLessonIsCompleted;

        if (lesson.is_completed) {
            previousLessonIsCompleted = true;
        } else {
            previousLessonIsCompleted = false;
        }
    });

    return sections;
};

const CourseDetailsPage = ({ params }: { params: { slug: string } }) => {
    const { t, i18n } = useTranslation("common"); 
    const [course, setCourse] = useState<CourseData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isEnrolled, setIsEnrolled] = useState<boolean>(false);
    const [enrollmentStatus, setEnrollmentStatus] = useState<string | null>(null);

    const getCourseTitle = useCallback((courseData: CourseData | null): string => {
        if (!courseData) return t("courseDetails.loadingCourse"); 
        return getCourseTitleHelper(courseData, i18n.language, 'fr'); 
    }, [i18n.language, t]);

    useEffect(() => {
        const fetchCourse = async () => {
            setLoading(true);
            setError(null);
            try {
                const result = await getCourseDetails(params.slug); 
                if (result.success && result.course) {
                    const processedSections = updateLessonsAccessibility(result.course.sections, result.isEnrolled || false);
                    const processedCourse = { ...result.course, sections: processedSections };
                    
                    setCourse(processedCourse);
                    setIsEnrolled(result.isEnrolled || false);
                    setEnrollmentStatus(result.enrollmentStatus || null);
                } else {
                    setError(result.message || t("courseDetails.noCourseFound"));
                    toast.error(result.message || t("courseDetails.unexpectedError"));
                }
            } catch (err) {
                setError(t("courseDetails.unexpectedError"));
                toast.error(t("courseDetails.unexpectedError"));
                console.error("Failed to fetch course details:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [params.slug, t, i18n.language]);

    if (loading) {
        return (
            <Wrapper>
                <HeaderOne />
                <main className="main-area fix">
                    <BreadcrumbOne title={t("courseDetails.loadingCourse")} sub_title={t("courseDetails.courseDetailsSubTitle")} />
                    <section className="courses__details-area section-py-120">
                        <div className="container">
                            <div className="text-center py-10">
                                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gray-900 mx-auto mb-4"></div>
                                <p className="text-lg text-gray-700">{t("courseDetails.loadingCourse")}</p>
                            </div>
                        </div>
                    </section>
                </main>
                <FooterOne />
            </Wrapper>
        );
    }

    if (error || !course) {
        return (
            <Wrapper>
                <HeaderOne />
                <main className="main-area fix">
                    <BreadcrumbOne title={t("courseDetails.noCourseFound")} sub_title={t("courseDetails.courseDetailsSubTitle")} />
                    <section className="courses__details-area section-py-120">
                        <div className="container">
                            <div className="text-center py-10 text-red-600">
                                <p>{t("courseDetails.unexpectedError")}: {error}</p>
                            </div>
                        </div>
                    </section>
                </main>
                <FooterOne />
            </Wrapper>
        );
    }

    return (
        <Wrapper>
            <HeaderOne />
            <main className="main-area fix">
                <BreadcrumbOne title={getCourseTitle(course)} sub_title={t("courseDetails.courseDetailsSubTitle")} />
                <CourseDetailsArea 
                    course={course} 
                    isEnrolled={isEnrolled} 
                    enrollmentStatus={enrollmentStatus} 
                    setCourseData={setCourse}
                />
            </main>
            <FooterOne />
        </Wrapper>
    );
};

export default CourseDetailsPage;