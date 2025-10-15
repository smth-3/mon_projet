"use client";

import React, { useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-toastify";
import { 
    SectionData, 
    LessonData, 
    getSectionTitle, 
    getLessonTitle, 
    CourseData
} from "@/lib/auth";
import { useTranslation } from "react-i18next"; 
import icon_lock from "@/assets/img/icons/lock.svg";
import { FileText, Video } from 'lucide-react';

interface CurriculumProps {
    sections: SectionData[];
    courseData: CourseData | null;
    currentLessonId?: number;
}

const Curriculum = ({ sections, courseData, currentLessonId }: CurriculumProps) => {
    const { t, i18n } = useTranslation("common");

    const getLessonDisplayIcon = useCallback((lesson: LessonData): React.ReactNode => {
        const iconSize = 20; // taille cohérente
        if (!lesson.is_accessible) {
            return <Image src={icon_lock} alt={t("locked") || "Verrouillée"} width={iconSize} height={iconSize} />;
        }
        if (lesson.is_completed) return <i className="fas fa-check-circle text-success" style={{ fontSize: iconSize }}></i>;
        switch (lesson.lesson_type) {
            case 'video': return <Video size={iconSize} />;
            case 'pdf': return <FileText size={iconSize} />;
            case 'quiz': return <i className="fas fa-question-circle" style={{ fontSize: iconSize }}></i>;
            case 'text':
            default: return <i className="fas fa-file-alt" style={{ fontSize: iconSize }}></i>;
        }
    }, [t]);

    const formatDuration = (minutes?: number) => {
        if (!minutes) return "";
        const h = Math.floor(minutes / 60);
        const m = minutes % 60;
        return h > 0 ? `${h}h ${m}min` : `${m}min`;
    };

    return (
        <div className="courses__curriculum-wrap">
            <h3 className="title mb-4">{t("courseDetails.courseCurriculumTitle") || "Curriculum du Cours"}</h3>

            <div className="accordion" id="accordionCurriculum">
                {sections.length === 0 ? (
                    <p className="text-center py-5">{t("curriculum.noCurriculumAvailable")}</p>
                ) : (
                    sections.map((section, sIndex) => (
                        <div key={section.id} className="accordion-item mb-3">
                            <h2 className="accordion-header" id={`heading${section.id}`}>
                                <button
                                    className={`accordion-button ${sIndex === 0 ? "" : "collapsed"}`} 
                                    type="button"
                                    data-bs-toggle="collapse"
                                    data-bs-target={`#collapse${section.id}`}
                                    aria-expanded={sIndex === 0 ? "true" : "false"}
                                    aria-controls={`collapse${section.id}`}
                                >
                                    <div className="fw-bold">{getSectionTitle(section, i18n.language)}</div>
                                </button>
                            </h2>

                            <div 
                                id={`collapse${section.id}`} 
                                className={`accordion-collapse collapse ${sIndex === 0 ? 'show' : ''}`} 
                                aria-labelledby={`heading${section.id}`} 
                                data-bs-parent="#accordionCurriculum"
                            >
                                <div className="accordion-body p-0">
                                    <ul className="list-group list-group-flush">
                                        {section.lessons.map(lesson => {
                                            const lessonTitle = getLessonTitle(lesson, i18n.language);
                                            const lessonLink = lesson.is_accessible 
                                                ? `/courses/${courseData?.slug_fr || courseData?.slug_en}/lessons/${lesson.slug_fr || lesson.slug_en}`
                                                : "#";
                                            const isActive = lesson.id === currentLessonId;

                                            return (
                                                <li
                                                    key={lesson.id}
                                                    className={`list-group-item d-flex justify-content-between align-items-center mb-2 rounded position-relative`}
                                                    style={{
                                                        cursor: lesson.is_accessible ? 'pointer' : 'not-allowed',
                                                        opacity: lesson.is_accessible ? 1 : 0.5,
                                                        transition: "all 0.3s ease",
                                                        backgroundColor: isActive ? "#0d3b66" : "#ffffff",
                                                        color: isActive ? "#ff7f11" : "#000",
                                                    }}
                                                >
                                                    {lesson.is_accessible ? (
                                                        <Link
                                                            href={lessonLink}
                                                            className="d-flex justify-content-between align-items-center w-100 text-decoration-none"
                                                            style={{ color: isActive ? "#ff7f11" : "#000" }}
                                                            onClick={(e) => {
                                                                if (!lesson.is_accessible) {
                                                                    e.preventDefault();
                                                                    toast.warn(t("courseDetails.enrollToAccess") || "Veuillez vous inscrire pour accéder à ce cours.");
                                                                }
                                                            }}
                                                        >
                                                            {/* Titre + icône */}
                                                            <div className="d-flex align-items-center gap-2">
                                                                {getLessonDisplayIcon(lesson)}
                                                                <span className="fw-medium">{lessonTitle}</span>
                                                            </div>

                                                            {/* Icône et durée alignées à droite */}
                                                            <div className="d-flex align-items-center gap-2">
                                                                <span className="small text-muted">{formatDuration(lesson.duration_minutes)}</span>
                                                            </div>
                                                        </Link>
                                                    ) : (
                                                        <div className="d-flex justify-content-between align-items-center w-100 text-secondary">
                                                            <div className="d-flex align-items-center gap-2">
                                                                {getLessonDisplayIcon(lesson)}
                                                                <span className="fw-medium">{lessonTitle}</span>
                                                            </div>
                                                            <span className="small">{formatDuration(lesson.duration_minutes)}</span>
                                                        </div>
                                                    )}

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

                                                    {lesson.is_accessible && (
                                                        <style>{`
                                                            li:hover {
                                                                background-color: ${isActive ? "#0d3b66" : "#f0f0f0"};
                                                                transform: translateX(3px);
                                                            }
                                                        `}</style>
                                                    )}
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Curriculum;
