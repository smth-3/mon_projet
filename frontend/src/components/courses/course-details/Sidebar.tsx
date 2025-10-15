//src/components/courses/course-details/Sidebar.tsx
"use client"
import VideoPopup from "@/modals/VideoPopup"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react";
import InjectableSvg from "@/hooks/InjectableSvg";
import BtnArrow from "@/svg/BtnArrow"; 
import { CourseData } from '@/lib/auth'; 
import { useTranslation } from 'react-i18next'; 

import img_payment from "@/assets/img/others/payment.png" 

interface SidebarProps {
    course: CourseData;
    isEnrolled: boolean;
    enrollmentStatus: string | null;
    totalLessons: number;
    totalQuizzes: number;
    handleEnrollClick: () => void; 
    isEnrolling: boolean; 
}

const Sidebar = ({ course, isEnrolled, enrollmentStatus, totalLessons, totalQuizzes, handleEnrollClick, isEnrolling }: SidebarProps) => {
    const { t, i18n } = useTranslation("common");
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    const getImageUrl = (path: string | null | undefined) => {
        if (!path) {
            return 'https://placehold.co/300x200/cccccc/ffffff?text=Course+Video'; 
        }
        if (path.startsWith("http://") || path.startsWith("https://")) {
            return path;
        }
        if (path.startsWith("/storage")) {
            return `${backendUrl}${path}`;
        }
        return `${backendUrl}/storage/${path}`;
    };

    const getYouTubeVideoId = (url: string | null | undefined): string => {
        if (!url) return "Ml4XCF-JS0k"; 

        const regex = /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
        const match = url.match(regex);
        return match ? match[1] : "Ml4XCF-JS0k"; 
    };

    const formatDuration = (minutes: number | undefined) => {
        if (minutes === undefined || minutes === null) return t("courseDetails.notAvailable");
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;
        return `${hours}h ${remainingMinutes}m`;
    };

    const getTranslatedDifficulty = (level: string | undefined) => {
        if (!level) return t("courseDetails.notAvailable");
        switch (level) {
            case 'beginner': return t("difficulty.beginner") || "Débutant";
            case 'intermediate': return t("difficulty.intermediate") || "Intermédiaire";
            case 'advanced': return t("difficulty.advanced") || "Avancé";
            default: return level.charAt(0).toUpperCase() + level.slice(1);
        }
    };

    const videoPopupId = getYouTubeVideoId(course.video_url);

    return (
        <>
            <div className="col-xl-3 col-lg-4">
                <div className="courses__details-sidebar">
                    <div className="courses__details-video">
                        <Image 
                            src={getImageUrl(course.thumbnail)} 
                            alt={course.title_fr || 'Course Thumbnail'} 
                            width={300} 
                            height={200} 
                            style={{ objectFit: 'cover' }} 
                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/300x200/cccccc/ffffff?text=Course+Video'; }} 
                        />
                        
                        {course.video_url && ( 
                            <a onClick={() => setIsVideoOpen(true)} style={{ cursor: "pointer" }} className="popup-video">
                                <i className="fas fa-play"></i>
                            </a>
                        )}
                    </div>
                    <div className="courses__cost-wrap">
                        <span>{t("courseDetails.thisCourseFee") || "Prix du cours:"}</span>
                        <h2 className="title">
                            {course.is_paid ? `${course.price?.toLocaleString('fr-FR')} FCFA` : t("courses.free")}
                        </h2>
                    </div>
                    <div className="courses__information-wrap">
                        <h5 className="title">{t("courseDetails.courseIncludesTitle")}</h5>
                        <ul className="list-wrap">
                            <li>
                                <InjectableSvg src="/assets/img/icons/course_icon01.svg" alt="Level icon" className="injectable" />
                                {t("courseDetails.level")}
                                <span>{getTranslatedDifficulty(course.difficulty_level)}</span>
                            </li>
                            <li>
                                <InjectableSvg src="/assets/img/icons/course_icon02.svg" alt="Duration icon" className="injectable" />
                                {t("courseDetails.duration")}
                                <span>{formatDuration(course.duration_minutes)}</span>
                            </li>
                            <li>
                                <InjectableSvg src="/assets/img/icons/course_icon03.svg" alt="Lessons icon" className="injectable" />
                                {t("courseDetails.lessons")}
                                <span>{totalLessons}</span>
                            </li>
                            <li>
                                <InjectableSvg src="/assets/img/icons/course_icon04.svg" alt="Quizzes icon" className="injectable" />
                                {t("courseDetails.quizzes")}
                                <span>{totalQuizzes}</span>
                            </li>
                            <li>
                                <InjectableSvg src="/assets/img/icons/course_icon05.svg" alt="Certifications icon" className="injectable" />
                                {t("courseDetails.certifications")}
                                <span>{course.status === 'published' ? t("courseDetails.yes") : t("courseDetails.no")}</span>
                            </li>
                            <li>
                                <InjectableSvg src="/assets/img/icons/course_icon06.svg" alt="Graduation icon" className="injectable" />
                                {t("courseDetails.graduation")}
                                <span>{course.students_count || 0}</span>
                            </li>
                        </ul>
                    </div>
                    <div className="courses__payment">
                        <h5 className="title">{t("courseDetails.securePaymentTitle")}</h5>
                        <Image src={img_payment} alt="Payment methods" width={200} height={30} style={{ objectFit: 'contain' }} />
                    </div>
                    <div className="courses__details-social">
                        <h5 className="title">{t("courseDetails.shareCourseTitle")}</h5>
                        <ul className="list-wrap">
                            <li><Link href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`} target="_blank"><i className="fab fa-facebook-f"></i></Link></li>
                            <li><Link href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&text=${encodeURIComponent(course.title_fr || '')}`} target="_blank"><i className="fab fa-twitter"></i></Link></li>
                            <li><Link href={`https://wa.me/?text=${encodeURIComponent(course.title_fr || '')}%20${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`} target="_blank"><i className="fab fa-whatsapp"></i></Link></li>
                            <li><Link href={`https://www.instagram.com/share?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`} target="_blank"><i className="fab fa-instagram"></i></Link></li>
                        </ul>
                    </div>
                    <div className="courses__details-enroll">
                        <div className="tg-button-wrap">
                            {isEnrolled ? (
                                <Link href={`/student-dashboard`} className="btn btn-two arrow-btn">
                                    {t("courseDetails.continueCourse")}<BtnArrow />
                                </Link>
                            ) : (
                                <button
                                    onClick={handleEnrollClick}
                                    disabled={isEnrolling} 
                                    className="
                                        btn btn-two arrow-btn
                                        relative flex items-center justify-center
                                        overflow-hidden transition-all duration-300 ease-in-out
                                        shadow-lg hover:shadow-xl
                                        transform hover:scale-105
                                        bg-gradient-to-r from-blue-600 to-purple-700
                                        hover:from-blue-700 hover:to-purple-800
                                        text-white font-bold py-3 px-6 rounded-full
                                        group
                                    "
                                >
                                    {isEnrolling ? (
                                        <>
                                            <span className="animate-spin mr-2"><i className="fas fa-spinner"></i></span>
                                            {t("courseDetails.enrolling") || "Inscription en cours..."}
                                        </>
                                    ) : (
                                        <>
                                            {t("courseDetails.enrollNow") || "S'inscrire maintenant"}
                                            <span className="inline-block transition-transform duration-300 ease-in-out group-hover:translate-x-1 ml-2">
                                                <BtnArrow />
                                            </span>
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <VideoPopup
                isVideoOpen={isVideoOpen}
                setIsVideoOpen={setIsVideoOpen}
                videoId={getYouTubeVideoId(course.video_url)} 
            />
        </>
    )
}

export default Sidebar
