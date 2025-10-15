// src/components/courses/lesson/LessonArea.tsx
"use client";

import Link from "next/link";
import LessonFaq from "./LessonFaq";
import dynamic from "next/dynamic";
import { CourseData, LessonData, getLessonTitle, getLessonContent } from "@/lib/auth";
import { toast } from 'react-toastify';
import { markLessonCompleted, getPrevNextLessons, getCourseSlug, getLessonSlug } from '@/lib/auth';
import { useTranslation } from 'react-i18next';
import { useState } from "react";

const LessonVideo = dynamic(() => import("./LessonVideo"), { ssr: false });

interface LessonAreaProps {
    courseData: CourseData;
    currentLesson: LessonData;
}

const LessonArea = ({ courseData: initialCourseData, currentLesson }: LessonAreaProps) => {
    const { t, i18n } = useTranslation('common');
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    const [courseData, setCourseData] = useState<CourseData>(initialCourseData);

    const getFullMediaUrl = (path: string | null | undefined): string => {
        if (!path) return "";
        if (path.startsWith("http://") || path.startsWith("https://")) {
            return path;
        }
        const cleanedPath = path.startsWith('/') ? path.substring(1) : path;
        return `${backendUrl}/storage/${cleanedPath}`;
    };

    const handleMarkComplete = async (lessonId: number) => {
        const result = await markLessonCompleted(lessonId);
        if (result.success) {
            toast.success(result.message);

            // 🔥 Mise à jour locale de courseData
            let updatedCourse = {
                ...courseData,
                sections: courseData.sections.map(section => ({
                    ...section,
                    lessons: section.lessons.map(lesson =>
                        lesson.id === lessonId
                            ? { ...lesson, is_completed: true }
                            : lesson
                    )
                }))
            };

            // Débloquer la prochaine leçon
            const { nextLesson } = getPrevNextLessons(courseData, lessonId);
            if (nextLesson) {
                updatedCourse = {
                    ...updatedCourse,
                    sections: updatedCourse.sections.map(section => ({
                        ...section,
                        lessons: section.lessons.map(lesson =>
                            lesson.id === nextLesson.id
                                ? { ...lesson, is_accessible: true }
                                : lesson
                        )
                    }))
                };
            }

            setCourseData(updatedCourse);

        } else {
            toast.error(result.message);
        }
    };

    const renderLessonContent = () => {
        switch (currentLesson.lesson_type) {
            case 'video':
                if (currentLesson.media_url) {
                    const videoUrl = getFullMediaUrl(currentLesson.media_url);
                    return <LessonVideo videoUrl={videoUrl} />;
                }
                return <p className="text-center py-5">{t('courseDetails.videoNotAvailable')}</p>;
            case 'text':
                const content = getLessonContent(currentLesson, i18n.language);
                if (content) {
                    return <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: content }} />;
                }
                return <p className="text-center py-5">{t('courseDetails.noContentAvailable')}</p>;
            case 'pdf':
                const pdfUrl = getFullMediaUrl(currentLesson.media_url);
                return (
                    <div className="text-center py-5">
                        <p>{t('courseDetails.pdfInstructions')}</p>
                        <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-3">
                            {t('courseDetails.OpenPdf')}
                        </a>
                    </div>
                );
            case 'quiz':
                return (
                    <div className="text-center py-5">
                        <h4 className="mb-4">{t('courseDetails.quizTitle')}</h4>
                        <p className="mb-4">{t('courseDetails.quizDescription', { count: currentLesson.quiz_questions?.length || 0 })}</p>
                        <Link href={`#`} className="btn btn-primary">{t('courseDetails.startQuiz')}</Link>
                    </div>
                );
            default:
                return <p className="text-center py-5">{t('courseDetails.unsupportedLessonType')}</p>;
        }
    };

    const { prevLesson, nextLesson } = getPrevNextLessons(courseData, currentLesson.id);

    return (
        <section className="lesson__area section-pb-120">
            <div className="container-fluid p-0">
                <div className="row gx-0">
                    {/* Sidebar */}
                    <div className="col-xl-3 col-lg-4">
                        <div className="lesson__content">
                            <h2 className="title">{t('courseDetails.courseContent') || "Contenu du cours"}</h2>
                            <LessonFaq courseData={courseData} currentLessonId={currentLesson.id} />
                        </div>
                    </div>

                    {/* Contenu principal */}
                    <div className="col-xl-9 col-lg-8">
                        <div className="lesson__video-wrap">
                            <div className="lesson__video-wrap-top">
                                <div className="lesson__video-wrap-top-left">
                                    <Link href={`/course-details/${getCourseSlug(courseData, i18n.language)}`}>
                                        <i className="flaticon-arrow-right"></i>
                                    </Link>
                                    <span>{getLessonTitle(currentLesson, i18n.language)}</span>
                                </div>
                                <div className="lesson__video-wrap-top-right">
                                    <Link href={`/course-details/${getCourseSlug(courseData, i18n.language)}`}>
                                        <i className="fas fa-times"></i>
                                    </Link>
                                </div>
                            </div>

                            {renderLessonContent()}

                            {!currentLesson.is_completed && (
                                <div className="text-center mt-4">
                                    <button
                                        onClick={() => handleMarkComplete(currentLesson.id)}
                                        className="btn btn-success"
                                    >
                                        ✅ {t('courseDetails.markAsComplete') || "Marquer comme terminée"}
                                    </button>
                                </div>
                            )}

                            {/* Boutons navigation */}
                            <div className="lesson__next-prev-button">
                                {prevLesson && (
                                    prevLesson.is_accessible ? (
                                        <Link
                                            href={`/courses/${getCourseSlug(courseData, i18n.language)}/lessons/${getLessonSlug(prevLesson, i18n.language)}`}
                                            className="prev-btn"
                                        >
                                            <i className="fas fa-long-arrow-alt-left"></i>
                                            {t('courseDetails.previousLesson') || "Leçon précédente"}
                                        </Link>
                                    ) : (
                                        <span className="prev-btn cursor-not-allowed opacity-50">
                                            <i className="fas fa-lock"></i>
                                            {t('courseDetails.previousLesson') || "Leçon précédente"}
                                        </span>
                                    )
                                )}

                                {nextLesson && (
                                    nextLesson.is_accessible ? (
                                        <Link
                                            href={`/courses/${getCourseSlug(courseData, i18n.language)}/lessons/${getLessonSlug(nextLesson, i18n.language)}`}
                                            className="next-btn"
                                        >
                                            {t('courseDetails.nextLesson') || "Leçon suivante"}
                                            <i className="fas fa-long-arrow-alt-right"></i>
                                        </Link>
                                    ) : (
                                        <span className="next-btn cursor-not-allowed opacity-50">
                                            {t('courseDetails.nextLesson') || "Leçon suivante"}
                                            <i className="fas fa-lock"></i>
                                        </span>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LessonArea;
