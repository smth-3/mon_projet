// src/components/courses/course-details/CourseDetailsArea.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useCallback } from "react";
import Overview from "./Overview";
import Sidebar from "./Sidebar";
import Curriculum from "./Curriculum";
import Reviews from "./Reviews";
import Instructors from "./Instructors";
import { useRouter } from 'next/navigation';
import {toast} from 'react-toastify';
import { getCurrentUser, enrollCourse } from '@/lib/auth';
import {
    CourseData,
    getCategoryName as getCategoryNameHelper,
    getCategorySlug as getCategorySlugHelper,
    getCourseTitle as getCourseTitleHelper,
    getCourseDescription as getCourseDescriptionHelper,
} from "@/lib/auth";
import { useTranslation } from "next-i18next";
import defaultAvatarCours from "@/assets/img/courses/course_thumb13.jpg";

interface CourseDetailsAreaProps {
    course: CourseData;
    isEnrolled: boolean;
    enrollmentStatus: string | null;
}

const CourseDetailsArea = ({
    course,
    isEnrolled,
    enrollmentStatus,
}: CourseDetailsAreaProps) => {
    const { t, i18n } = useTranslation("common");
    const router = useRouter();
    const [activeTab, setActiveTab] = useState(0);

    const [courseData, setCourseData] = useState<CourseData>(course);
    const [isEnrolling, setIsEnrolling] = useState(false);

    const handleTabClick = (index: number) => setActiveTab(index);

    const backendUrl =
        process.env.NEXT_PUBLIC_LARAVEL_APP_URL || "http://localhost:8000";

    const getSingleDefaultAvatarSrc = () => defaultAvatarCours.src;

    const getImageUrl = (path: string | null | undefined) => {
        if (!path) return getSingleDefaultAvatarSrc();
        if (path.startsWith("http://") || path.startsWith("https://")) return path;
        if (path.startsWith("/storage")) return `${backendUrl}${path}`;
        return `${backendUrl}/storage/${path}`;
    };

    const getCourseTitle = useCallback(
        (courseData: CourseData): string =>
            getCourseTitleHelper(courseData, i18n.language, "fr"),
        [i18n.language]
    );

    const getCourseDescription = useCallback(
        (courseData: CourseData): string =>
            getCourseDescriptionHelper(courseData, i18n.language, "fr"),
        [i18n.language]
    );

    const getCategoryName = useCallback(
        (category: CourseData["category"]): string =>
            getCategoryNameHelper(category, i18n.language, "fr"),
        [i18n.language]
    );

    const getCategorySlug = useCallback(
        (category: CourseData["category"]): string =>
            getCategorySlugHelper(category, i18n.language, "fr"),
        [i18n.language]
    );

    const tab_titles = [
        t("courseDetails.overviewTab"),
        t("courseDetails.curriculumTab"),
        t("courseDetails.instructorsTab"),
        t("courseDetails.reviewsTab"),
    ];

    const totalLessons =
        (courseData.sections?.reduce(
            (acc, section) => acc + (section.lessons?.length || 0),
            0
        ) || 0);
    const totalQuizzes =
        (courseData.sections?.reduce(
            (acc, section) =>
                acc +
                (section.lessons?.filter((lesson) => lesson.lesson_type === "quiz")
                    .length || 0),
            0
        ) || 0);

    // Logique à utiliser dans handleEnrollClick
    const handleEnrollClick = async () => {
        const user = getCurrentUser();

        if (!user) {
            // 1. Affiche le message d'erreur
            toast.error(t("auth.loginRequiredForEnrollment") || "Veuillez vous connecter pour vous inscrire à ce cours.");
            // 2. Redirige immédiatement l'utilisateur
            // await router.push('/login'); 
            // 3. Arrête l'exécution de la fonction
            return;
        }
    
    // Si l'utilisateur est authentifié, le code suivant s'exécute
    setIsEnrolling(true);
    const result = await enrollCourse(course.id);
    
    if (result.success) {
        setCourseData(prev => ({ ...prev, is_enrolled: true, enrollment_status: 'in_progress' }));
        toast.success(result.message || "Inscription réussie !");
        router.push('/student-dashboard');
        } else {
            toast.error(result.message || "Échec de l'inscription au cours.");
        }
        
        setIsEnrolling(false);
    };

    return (
        <section className="courses__details-area section-py-120">
            <div className="container">
                <div className="row">
                    <div className="col-xl-9 col-lg-8">
                        <div className="courses__details-thumb">
                            <Image
                                src={getImageUrl(courseData.thumbnail)}
                                alt={getCourseTitle(courseData)}
                                width={850}
                                height={450}
                                style={{ objectFit: "cover" }}
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = getSingleDefaultAvatarSrc();
                                }}
                            />
                        </div>

                        <div className="courses__details-content">
                            <ul className="courses__item-meta list-wrap">
                                <li className="courses__item-tag">
                                    <Link
                                        href={`/courses?category=${getCategorySlug(
                                            courseData.category
                                        )}`}
                                    >
                                        {getCategoryName(courseData.category)}
                                    </Link>
                                </li>
                                <li className="avg-rating">
                                    <i className="fas fa-star"></i>
                                    {courseData.reviews_avg_rating
                                        ? courseData.reviews_avg_rating.toFixed(1)
                                        : "0.0"}{" "}
                                    {t("courseDetails.reviewsCount")}
                                </li>
                            </ul>

                            <h2 className="title">{getCourseTitle(courseData)}</h2>

                            <div className="courses__details-meta">
                                <ul className="list-wrap">
                                    <li className="author-two">
                                        {/* <Image
                                            src={getImageUrl(courseData.instructor?.profile_picture_url)}
                                            alt={
                                                courseData.instructor?.name ||
                                                t("courses.unknownInstructor")
                                            }
                                            width={40}
                                            height={40}
                                            style={{ borderRadius: "50%" }}
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src =
                                                    "https://placehold.co/40x40/cccccc/ffffff?text=User";
                                            }}
                                        /> */}
                                        {t("courseDetails.by")}{" "}
                                        <Link href="#">{courseData.instructor?.name || t("courses.unknownInstructor")}</Link>
                                    </li>
                                    <li className="date">
                                        <i className="flaticon-calendar"></i>
                                        {new Date(courseData.created_at).toLocaleDateString()}
                                    </li>
                                    <li>
                                        <i className="flaticon-mortarboard"></i>
                                        {courseData.students_count || 0}{" "}
                                        {t("courseDetails.studentsCount")}
                                    </li>
                                </ul>
                            </div>

                            <ul className="nav nav-tabs" id="myTab" role="tablist">
                                {tab_titles.map((tab, index) => (
                                    <li
                                        key={index}
                                        onClick={() => handleTabClick(index)}
                                        className="nav-item"
                                        role="presentation"
                                    >
                                        <button className={`nav-link ${activeTab === index ? "active" : ""}`}>
                                            {tab}
                                        </button>
                                    </li>
                                ))}
                            </ul>

                            <div className="tab-content" id="myTabContent">
                                <div
                                    className={`tab-pane fade ${activeTab === 0 ? "show active" : ""}`}
                                    id="overview-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="overview-tab"
                                >
                                    <Overview courseDescription={getCourseDescription(courseData)} />
                                </div>

                                <div
                                    className={`tab-pane fade ${activeTab === 1 ? "show active" : ""}`}
                                    id="curriculum-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="curriculum-tab"
                                >
                                    <Curriculum
                                        sections={courseData.sections || []}
                                        isEnrolled={isEnrolled}
                                        courseData={courseData}
                                        setCourseData={setCourseData}
                                    />
                                </div>

                                <div
                                    className={`tab-pane fade ${activeTab === 2 ? "show active" : ""}`}
                                    id="instructors-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="instructors-tab"
                                >
                                    <Instructors instructor={courseData.instructor} />
                                </div>

                                <div
                                    className={`tab-pane fade ${activeTab === 3 ? "show active" : ""}`}
                                    id="reviews-tab-pane"
                                    role="tabpanel"
                                    aria-labelledby="reviews-tab"
                                >
                                    <Reviews reviewsAvgRating={courseData.reviews_avg_rating} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <Sidebar
                        course={courseData}
                        isEnrolled={isEnrolled}
                        enrollmentStatus={enrollmentStatus}
                        totalLessons={totalLessons}
                        totalQuizzes={totalQuizzes}
                        handleEnrollClick={handleEnrollClick}
                        isEnrolling={isEnrolling}
                    />
                </div>
            </div>
        </section>
    );
};

export default CourseDetailsArea;