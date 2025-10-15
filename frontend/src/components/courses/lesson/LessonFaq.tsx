"use client";

import React from "react";
import Link from "next/link";
import { CourseData, LessonData, getSectionTitle, getLessonTitle, getCourseSlug, getLessonSlug } from "@/lib/auth";
import { useTranslation } from "react-i18next";

interface LessonFaqProps {
    courseData: CourseData;
    currentLessonId: number;
}

const LessonFaq = ({ courseData, currentLessonId }: LessonFaqProps) => {
    const { i18n } = useTranslation("common");

    const getLessonDisplayIcon = (lesson: LessonData) => {
        if (lesson.is_completed) return <i className="fas fa-check-circle text-success"></i>;
        if (!lesson.is_accessible) return <i className="fas fa-lock text-secondary"></i>;
        return <i className="fas fa-play-circle text-primary"></i>;
    };

    const formatDuration = (minutes?: number) => {
        if (!minutes) return "";
        const h = Math.floor(minutes / 60);
        const m = minutes % 60;
        return h > 0 ? `${h}h ${m}min` : `${m}min`;
    };

    return (
        <div className="accordion" id="accordionExample">
            {courseData?.sections?.map((section) => (
                <div key={section.id} className="accordion-item mb-3 shadow-sm border rounded">
                    <h2 className="accordion-header" id={`heading-${section.id}`}>
                        <button
                            className="accordion-button fw-bold bg-light"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#collapse-${section.id}`}
                            aria-expanded="true"
                            aria-controls={`collapse-${section.id}`}
                        >
                            {getSectionTitle(section, i18n.language)}
                        </button>
                    </h2>

                    <div
                        id={`collapse-${section.id}`}
                        className="accordion-collapse collapse show"
                        aria-labelledby={`heading-${section.id}`}
                        data-bs-parent="#accordionExample"
                    >
                        <div className="accordion-body p-0">
                            <ul className="list-group list-group-flush">
                                {section.lessons?.map((lesson) => {
                                    const isActive = currentLessonId === lesson.id;
                                    const lessonTitle = getLessonTitle(lesson, i18n.language);

                                    return (
                                        <li
                                            key={lesson.id}
                                            className={`list-group-item d-flex justify-content-between align-items-center mb-2 rounded position-relative`}
                                            style={{
                                                cursor: lesson.is_accessible ? "pointer" : "not-allowed",
                                                opacity: lesson.is_accessible ? 1 : 0.5,
                                                backgroundColor: isActive ? "" : "#ffffff",
                                                color: isActive ? "#ff7f11" : "#000000",
                                                transition: "all 0.3s ease",
                                            }}
                                        >
                                            {lesson.is_accessible ? (
                                                <Link
                                                    href={`/courses/${getCourseSlug(courseData, i18n.language)}/lessons/${getLessonSlug(lesson, i18n.language)}`}
                                                    className="d-flex justify-content-between align-items-center w-100 text-decoration-none"
                                                    style={{
                                                        color: isActive ? "#ff7f11" : "#000000",
                                                    }}
                                                >
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className="fw-medium">{lessonTitle}</span>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-3">
                                                        <span className="text-muted small">{formatDuration(lesson.duration_minutes)}</span>
                                                        <span>{getLessonDisplayIcon(lesson)}</span>
                                                    </div>
                                                </Link>
                                            ) : (
                                                <div className="d-flex justify-content-between align-items-center w-100 text-secondary">
                                                    <span className="fw-medium">{lessonTitle}</span>
                                                    <div className="d-flex align-items-center gap-3">
                                                        <span className="small">{formatDuration(lesson.duration_minutes)}</span>
                                                        <span>{getLessonDisplayIcon(lesson)}</span>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Barre verticale pour le cours actif */}
                                            {isActive && (
                                                <span
                                                    style={{
                                                        position: "absolute",
                                                        left: 0,
                                                        top: 0,
                                                        bottom: 0,
                                                        width: "5px",
                                                        backgroundColor: "#ff7f11",
                                                        borderTopLeftRadius: "4px",
                                                        borderBottomLeftRadius: "4px",
                                                    }}
                                                />
                                            )}

                                            {/* Hover interaction */}
                                            {lesson.is_accessible && (
                                                <style>{`
                                                    li:hover {
                                                        transform: translateX(3px);
                                                    }
                                                `}</style>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default LessonFaq;
