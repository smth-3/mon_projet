"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { 
    getEnrolledCourses, 
    CourseData, 
    getCourseTitle as getCourseTitleHelper, 
    getCourseSlug as getCourseSlugHelper, 
    getCategoryName as getCategoryNameHelper,
    downloadCertificate
} from "@/lib/auth";
import { toast } from "react-toastify";
import defaultAvatarCours from "@/assets/img/courses/course_thumb13.jpg";

interface StudentEnrolledCoursesContentProps {
    onProgressUpdate?: (counts: {
        enrolled_courses_count?: number;
        completed_courses_count?: number;
        certificates_count?: number;
    }) => void;
}

const StudentEnrolledCoursesContent: React.FC<StudentEnrolledCoursesContentProps> = ({ onProgressUpdate }) => {
    const { t, i18n } = useTranslation("common");
    const [courses, setCourses] = useState<CourseData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState(0);
    const [downloadingId, setDownloadingId] = useState<number | null>(null);

    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    const getImageUrl = (thumbnailPath?: string | null) => {
        if (!thumbnailPath) return defaultAvatarCours.src;
        if (thumbnailPath.startsWith("http")) return thumbnailPath;
        if (thumbnailPath.startsWith("/storage")) return `${backendUrl}${thumbnailPath}`;
        return `${backendUrl}/storage/${thumbnailPath}`;
    };

    const getCourseTitle = (course: CourseData) => getCourseTitleHelper(course, i18n.language, "fr");
    const getCourseSlug = (course: CourseData) => getCourseSlugHelper(course, i18n.language, "fr");
    const getCategoryName = (category: CourseData["category"]) => getCategoryNameHelper(category, i18n.language, "fr");

    const tab_titles = [
        t("dashboard.enrolledCoursesTab.all"),
        t("dashboard.enrolledCoursesTab.active"),
        t("dashboard.enrolledCoursesTab.completed"),
    ];

    // Récupération des cours inscrits
    useEffect(() => {
        const fetchCourses = async () => {
            setLoading(true);
            setError(null);
            try {
                const result = await getEnrolledCourses();
                if (result.success && result.courses) {
                    setCourses(result.courses);
                    onProgressUpdate?.({
                        enrolled_courses_count: result.courses.length,
                        completed_courses_count: result.courses.filter(c => c.pivot?.status === "completed").length,
                        certificates_count: result.courses.filter(c => c.certificate_issued).length,
                    });
                } else {
                    setError(result.message || t("dashboard.fetchCoursesError"));
                    toast.error(result.message || t("dashboard.fetchCoursesError"));
                }
            } catch (err) {
                setError(t("dashboard.unexpectedFetchError"));
                toast.error(t("dashboard.unexpectedFetchError"));
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, [t, i18n.language, onProgressUpdate]);

    const filteredCourses = () => {
        if (activeTab === 1) return courses.filter(c => c.pivot?.status === "in_progress");
        if (activeTab === 2) return courses.filter(c => c.pivot?.status === "completed");
        return courses;
    };

    const handleDownloadCertificate = async (enrollmentId: number) => {
        setDownloadingId(enrollmentId);
        try {
            const result = await downloadCertificate(enrollmentId);
            setDownloadingId(null);

            if (result.success && result.url) {
                // Créer un lien temporaire pour télécharger le fichier
                const link = document.createElement('a');
                link.href = result.url;
                link.download = `certificat_${enrollmentId}.pdf`; // Nom personnalisé
                // link.target = '_blank'; // Optionnel, pour sécurité
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                // Pas besoin de revokeObjectURL ici, car c'est une URL serveur
                toast.success(t("dashboard.certificateDownloaded"));
            } else {
                toast.error(result.message || t("dashboard.certificateDownloadError"));
            }
        } catch (error) {
            setDownloadingId(null);
            toast.error(t("dashboard.certificateDownloadError"));
        }
    };

    if (loading) return (
        <div className="col-lg-9">
            <div className="dashboard__content-wrap dashboard__content-wrap-two">
                <div className="dashboard__content-title"><h4 className="title">{t("dashboard.myEnrolledCoursesTitle")}</h4></div>
                <div className="text-center py-10">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
                    <p className="text-lg text-gray-700">{t("dashboard.loadingCourses")}</p>
                </div>
            </div>
        </div>
    );

    if (error) return (
        <div className="col-lg-9">
            <div className="dashboard__content-wrap dashboard__content-wrap-two">
                <div className="dashboard__content-title"><h4 className="title">{t("dashboard.myEnrolledCoursesTitle")}</h4></div>
                <div className="text-center py-10 text-red-600"><p>{t("dashboard.errorLabel")}: {error}</p></div>
            </div>
        </div>
    );

    return (
        <div className="col-lg-9">
            <div className="dashboard__content-wrap dashboard__content-wrap-two">
                <div className="dashboard__content-title"><h4 className="title">{t("dashboard.myEnrolledCoursesTitle")}</h4></div>
                <div className="row">
                    <div className="col-12">
                        {/* Tabs */}
                        <div className="dashboard__nav-wrap mb-40">
                            <ul className="nav nav-tabs">
                                {tab_titles.map((tab, idx) => (
                                    <li key={idx} className="nav-item">
                                        <button
                                            className={`nav-link ${activeTab === idx ? "active" : ""}`}
                                            onClick={() => setActiveTab(idx)}
                                        >
                                            {tab}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contenu des cours */}
                        <div className="tab-content">
                            <div className="tab-pane fade show active">
                                {filteredCourses().length === 0 ? (
                                    <div className="text-center py-10 text-gray-600">
                                        <p>{t("dashboard.noCoursesInThisCategory")}</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {filteredCourses().map(course => (
                                            <div key={course.id} className="courses__item courses__item-two shine__animate-item">
                                                <div className="courses__item-thumb courses__item-thumb-two">
                                                    <Link href={`/course-details/${getCourseSlug(course)}`} className="shine__animate-link">
                                                        <Image
                                                            src={getImageUrl(course.thumbnail)}
                                                            alt={getCourseTitle(course)}
                                                            width={300}
                                                            height={200}
                                                            style={{ objectFit: "cover" }}
                                                        />
                                                    </Link>
                                                </div>

                                                <div className="courses__item-content courses__item-content-two">
                                                    <ul className="courses__item-meta list-wrap">
                                                        <li className="courses__item-tag">
                                                            <Link href={`/courses?category=${getCategoryName(course.category)}`}>
                                                                {getCategoryName(course.category)}
                                                            </Link>
                                                        </li>
                                                        <li className="price">
                                                            {course.is_paid && course.price ? `${course.price.toLocaleString("fr-FR")} FCFA` : t("courses.free")}
                                                        </li>
                                                    </ul>
                                                    <h5 className="title">
                                                        <Link href={`/course-details/${getCourseSlug(course)}`}>
                                                            {getCourseTitle(course)}
                                                        </Link>
                                                    </h5>

                                                    <div className="progress-item mt-2">
                                                        <h6>{t("dashboard.courseProgress")}: {course.progress}%</h6>
                                                        <div className="progress">
                                                            <div
                                                                className="progress-bar"
                                                                role="progressbar"
                                                                style={{ width: `${course.progress}%`, backgroundColor: course.progress >= 100 ? "#28a745" : "#0d6efd" }}
                                                                aria-valuenow={course.progress}
                                                                aria-valuemin={0}
                                                                aria-valuemax={100}
                                                            />
                                                        </div>
                                                    </div>

                                                    {course.progress === 100 && (
                                                        <button
                                                            className="btn btn-success mt-3"
                                                            disabled={downloadingId === course.pivot?.id}
                                                            onClick={() => course.pivot?.id && handleDownloadCertificate(course.pivot.id)}
                                                        >
                                                            {downloadingId === course.pivot?.id
                                                                ? t("dashboard.downloading")
                                                                : `🎓 ${t("dashboard.downloadCertificate")}`}
                                                        </button>
                                                    )}
                                                </div>

                                                <div className="courses__item-bottom-two">
                                                    <ul className="list-wrap">
                                                        <li><i className="flaticon-book"></i> {course.total_lessons || 0} {t("dashboard.lessons")}</li>
                                                        <li><i className="flaticon-clock"></i> {course.duration_minutes ? `${Math.floor(course.duration_minutes / 60)}h ${course.duration_minutes % 60}m` : 'N/A'}</li>
                                                        <li><i className="flaticon-mortarboard"></i> {course.students_count || 0} {t("dashboard.students")}</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentEnrolledCoursesContent;
