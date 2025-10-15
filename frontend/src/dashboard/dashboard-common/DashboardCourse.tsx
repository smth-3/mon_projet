// src/dashboard/dashboard-common/DashboardCourse.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { getEnrolledCourses } from "@/lib/auth"; // Importez la fonction API

// Interface pour les données du cours, correspondant à ce que l'API renvoie
// J'ai renommé l'interface pour clarifier qu'elle vient de l'API
interface ApiCourseData {
    id: number;
    title: string;
    slug: string;
    thumbnail?: string; // Chemin relatif de l'image (ex: "course_images/abc.jpg")
    price: number;
    // Relations chargées
    instructor: {
        id: number;
        name: string;
        profile_picture_url?: string; // URL de l'avatar de l'instructeur (ex: "profile_pictures/xyz.png")
    };
    category: { // C'est category_course dans votre DB, mais l'API peut le renvoyer comme 'category'
        id: number;
        name: string;
    };
    reviews_avg_rating?: number; // Note moyenne des avis (si calculée par l'API)
    students_count?: number; // Nombre d'étudiants inscrits au cours (si compté par l'API)
    lessons_count?: number; // Nombre de leçons (si compté par l'API)
    duration_minutes?: number; // Durée totale en minutes (si l'API le fournit)
    // Données de la table pivot enrollment
    pivot: {
        user_id: number;
        course_id: number;
        enrollment_date: string;
        completion_date: string | null;
        status: 'in_progress' | 'completed' | 'dropped';
    };
}


const DashboardCourse = () => {
    const { t } = useTranslation('common');
    const { user, isAuthenticated, isLoading: authLoading } = useAuth(); // Utilisez authLoading pour éviter la confusion
    
    const [enrolledCourses, setEnrolledCourses] = useState<ApiCourseData[]>([]);
    const [loadingCourses, setLoadingCourses] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    useEffect(() => {
        const fetchCourses = async () => {
            // Attendre que l'authentification soit prête et que l'utilisateur soit authentifié
            if (authLoading || !isAuthenticated) {
                // Si l'auth est toujours en cours ou si l'utilisateur n'est pas authentifié,
                // on ne tente pas de charger les cours.
                // Si authLoading est terminé et isAuthenticated est false, on arrête le chargement.
                if (!authLoading && !isAuthenticated) {
                    setLoadingCourses(false);
                }
                return;
            }

            setLoadingCourses(true);
            setError(null);
            try {
                const result = await getEnrolledCourses();
                if (result.success && result.courses) {
                    setEnrolledCourses(result.courses);
                } else {
                    setError(result.message || t("dashboard.errorLoadingCourses"));
                    // toast.error(result.message || t("dashboard.errorLoadingCourses")); // Optionnel: afficher un toast
                }
            } catch (err) {
                console.error("Failed to fetch enrolled courses:", err);
                setError(t("dashboard.unexpectedErrorLoadingCourses"));
                // toast.error(t("dashboard.unexpectedErrorLoadingCourses")); // Optionnel: afficher un toast
            } finally {
                setLoadingCourses(false);
            }
        };

        fetchCourses();
    }, [isAuthenticated, authLoading, t]); // Dépendances: re-fetch si l'état d'auth change ou la langue

    if (loadingCourses) {
        return (
            <div className="progress__courses-wrap text-center py-5">
                <p>{t('dashboard.loading')}</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="progress__courses-wrap text-center py-5">
                <p className="text-danger">{error}</p>
            </div>
        );
    }

    if (!enrolledCourses || enrolledCourses.length === 0) {
        return (
            <div className="progress__courses-wrap text-center py-5">
                <p>{t('menu.no_courses_enrolled') || "Vous n'êtes inscrit à aucun cours pour le moment."}</p>
            </div>
        );
    }

    return (
        <div className="progress__courses-wrap">
            <div className="dashboard__content-title">
                <h4 className="title">{t('menu.my_courses')}</h4> {/* Utilise la clé de traduction existante */}
            </div>
            <div className="row">
                {enrolledCourses.map((item) => {
                    // Construire l'URL complète de la miniature du cours
                    // Assurez-vous que 'thumbnail' est le chemin relatif comme "course_images/mon_cours.jpg"
                    const courseThumbnailUrl = item.thumbnail ? `${backendUrl}/storage/${item.thumbnail}` : '/assets/img/courses/default_course_thumb.jpg'; 
                    
                    // Construire l'URL complète de l'avatar de l'instructeur
                    // Assurez-vous que 'profile_picture_url' est le chemin relatif comme "profile_pictures/mon_instructeur.png"
                    const instructorAvatarUrl = item.instructor?.profile_picture_url ? `${backendUrl}/storage/${item.instructor.profile_picture_url}` : '/assets/img/courses/course_author001.png'; 
                    
                    // Calculer la durée en heures et minutes
                    const durationHours = Math.floor((item.duration_minutes || 0) / 60);
                    const durationMinutes = (item.duration_minutes || 0) % 60;

                    // Déterminer le statut de progression (nécessitera une API future pour le progrès réel)
                    // Pour l'instant, on peut utiliser le statut de l'inscription pour une indication simple
                    let progressPercentage = 0;
                    if (item.pivot?.status === 'completed') {
                        progressPercentage = 100;
                    } else if (item.pivot?.status === 'in_progress') {
                        // Ici, vous pourriez avoir une logique plus complexe pour un % réel
                        // Par exemple, si vous avez un champ 'progress_percentage' dans la table pivot
                        progressPercentage = 50; // Placeholder: à remplacer par une valeur réelle
                    }

                    return (
                        <div key={item.id} className="col-xl-4 col-md-6">
                            <div className="courses__item courses__item-two shine__animate-item">
                                <div className="courses__item-thumb courses__item-thumb-two">
                                    <Link href={`/course-details/${item.slug || item.id}`} className="shine__animate-link">
                                        <Image 
                                            src={courseThumbnailUrl} 
                                            alt={item.title} 
                                            width={300} // Ajustez la largeur et la hauteur selon vos besoins
                                            height={200} 
                                            style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                                        />
                                    </Link>
                                </div>
                                <div className="courses__item-content courses__item-content-two">
                                    <ul className="courses__item-meta list-wrap">
                                        <li className="courses__item-tag">
                                            <Link href={`/courses/category/${item.category?.slug || 'general'}`}>{item.category?.name || t('studentDashboard.courseData.devTag')}</Link>
                                        </li>
                                    </ul>
                                    <h5 className="title"><Link href={`/course-details/${item.slug || item.id}`}>{item.title}</Link></h5>
                                    <div className="courses__item-content-bottom">
                                        <div className="author-two">
                                            <Link href={`/instructor-details/${item.instructor?.id || '#'}`}>
                                                <Image 
                                                    src={instructorAvatarUrl} 
                                                    alt={item.instructor?.name || t('profile.notAvailable')} 
                                                    width={30} 
                                                    height={30} 
                                                    style={{ borderRadius: '50%', objectFit: 'cover' }}
                                                />
                                                {item.instructor?.name || t('profile.notAvailable')}
                                            </Link>
                                        </div>
                                        <div className="avg-rating">
                                            <i className="fas fa-star"></i> 
                                            {/* Formatage de la note moyenne et du nombre d'avis */}
                                            {(item.reviews_avg_rating || 0).toFixed(1)} ({item.students_count || 0} {t('studentDashboard.courseData.reviewsLabel')})
                                        </div>
                                    </div>
                                    <div className="progress-item progress-item-two">
                                        <h6 className="title">
                                            {t('studentDashboard.courseData.completeLabel') || 'COMPLET'} {/* Nouvelle clé de traduction */}
                                            <span>{progressPercentage}%</span>
                                        </h6>
                                        <div className="progress">
                                            <div className="progress-bar" style={{ width: `${progressPercentage}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="courses__item-bottom-two">
                                    <ul className="list-wrap">
                                        <li>
                                            <i className="flaticon-book"></i>
                                            {item.lessons_count || 0} {t('studentDashboard.courseData.lessonsLabel')}
                                        </li>
                                        <li>
                                            <i className="flaticon-clock"></i>
                                            {durationHours}{t('studentDashboard.courseData.hoursShort')} {durationMinutes}{t('studentDashboard.courseData.minutesShort')}
                                        </li>
                                        <li>
                                            <i className="flaticon-mortarboard"></i>
                                            {item.students_count || 0} {t('studentDashboard.courseData.studentsLabel')}
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default DashboardCourse;
