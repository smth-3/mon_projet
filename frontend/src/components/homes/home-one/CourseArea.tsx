// src/components/CourseArea.tsx / une section de la page avec une liste de cours de la page d'accueil
"use client";
import { useState, useEffect, useCallback } from "react"; 
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from 'next-i18next';
import { 
    getCourses, 
    getCategories, 
    CourseData, 
    CategoryData,
    // Importe les fonctions d'aide de traduction avec des alias pour éviter les conflits
    getCategoryName as getCategoryNameHelper, 
    getCategorySlug as getCategorySlugHelper, 
    getCourseTitle as getCourseTitleHelper,     
    getCourseDescription as getCourseDescriptionHelper,
    getCourseSlug as getCourseSlugHelper 
} from '../../../lib/auth'; 
import defaultAvatarCours from "@/assets/img/courses/course_thumb13.jpg"
import { toast } from 'react-toastify';

const setting = {
    slidesPerView: 4,
    loop: true,
    spaceBetween: 30,
    observer: true,
    observeParents: true,
    autoplay: false,
    navigation: {
        nextEl: '.courses-button-next',
        prevEl: '.courses-button-prev',
    },
    breakpoints: {
        '1500': { slidesPerView: 4 },
        '1200': { slidesPerView: 4 },
        '992': { slidesPerView: 3, spaceBetween: 24 },
        '768': { slidesPerView: 2, spaceBetween: 24 },
        '576': { slidesPerView: 1 },
        '0': { slidesPerView: 1 },
    },
};

const CourseArea = ({ style }: any) => {
    const { t, i18n } = useTranslation("common"); 
    const [activeTab, setActiveTab] = useState(0);
    const [courses, setCourses] = useState<CourseData[]>([]);
    const [filteredCourses, setFilteredCourses] = useState<CourseData[]>([]); 
    const [categories, setCategories] = useState<CategoryData[]>([]); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    const getSingleDefaultAvatarSrc = () => {
        return defaultAvatarCours.src;
    };

    const getImageUrl = (thumbnailPath: string | null | undefined) => {
        if (!thumbnailPath) {
            return getSingleDefaultAvatarSrc();
        }
        if (thumbnailPath.startsWith("http://") || thumbnailPath.startsWith("https://")) {
            return thumbnailPath;
        }
        if (thumbnailPath.startsWith("/storage")) {
            return `${backendUrl}${thumbnailPath}`;
        }
        return `${backendUrl}/storage/${thumbnailPath}`;
    };

    // Fonctions locales pour obtenir les champs traduits, utilisant les helpers importés
    const getCategoryName = useCallback((category: CategoryData | undefined): string => {
        if (!category) return t("courses.uncategorized");
        return getCategoryNameHelper(category, i18n.language, 'fr');
    }, [i18n.language, t]);

    const getCategorySlug = useCallback((category: CategoryData | undefined): string => {
        if (!category) return ""; 
        return getCategorySlugHelper(category, i18n.language, 'fr');
    }, [i18n.language]);

    const getCourseTitle = useCallback((course: CourseData): string => {
        return getCourseTitleHelper(course, i18n.language, 'fr');
    }, [i18n.language]);

    const getCourseDescription = useCallback((course: CourseData): string => {
        return getCourseDescriptionHelper(course, i18n.language, 'fr');
    }, [i18n.language]);

    const getCourseSlug = useCallback((course: CourseData): string => {
        return getCourseSlugHelper(course, i18n.language, 'fr');
    }, [i18n.language]);


    // Effet pour récupérer les cours et les catégories au chargement
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                // 1. Récupérer les catégories
                const categoriesResult = await getCategories();
                let fetchedCategories: CategoryData[] = [];
                if (categoriesResult.success && categoriesResult.categories) {
                    // Filtrer pour n'afficher que les catégories avec au moins un cours
                    const categoriesWithCourses = categoriesResult.categories.filter(cat => 
                        (cat.courses_count || 0) > 0
                    );
                    // Limiter à un maximum de 3 catégories
                    fetchedCategories = categoriesWithCourses.slice(0, 3); 
                    setCategories(fetchedCategories);
                } else {
                    console.warn("Impossible de charger les catégories:", categoriesResult.message);
                }

                // 2. Récupérer tous les cours
                const coursesResult = await getCourses();
                if (coursesResult.success && coursesResult.courses) {
                    setCourses(coursesResult.courses);
                    setFilteredCourses(coursesResult.courses); 
                } else {
                    setError(coursesResult.message || t("courses.noCoursesAvailable"));
                    toast.error(coursesResult.message || t("courses.unexpectedError"));
                }
            } catch (err) {
                setError(t("courses.unexpectedError"));
                toast.error(t("courses.unexpectedError"));
                console.error("Failed to fetch data:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [t, i18n.language]); 


    // Effet pour filtrer les cours quand l'onglet actif ou les cours changent
    useEffect(() => {
        if (activeTab === 0) { // "Toutes les Formations"
            setFilteredCourses(courses);
        } else {
            const selectedCategory = categories[activeTab - 1]; 
            if (selectedCategory) {
                const selectedCategoryNameTranslated = getCategoryName(selectedCategory);
                const filtered = courses.filter(course => {
                    const courseCategoryNameTranslated = getCategoryName(course.category);
                    return courseCategoryNameTranslated === selectedCategoryNameTranslated;
                });
                setFilteredCourses(filtered);
            } else {
                setFilteredCourses([]); 
            }
        }
    }, [activeTab, courses, categories, getCategoryName]); 

    const handleTabClick = (index: number) => {
        setActiveTab(index);
    };

    // Construire les onglets dynamiquement
    const dynamicTabs = [
        { name: t("tabs.all"), slug: "all" },
        ...categories.map(cat => ({ 
            name: getCategoryName(cat), 
            slug: getCategorySlug(cat) 
        }))
    ];

    if (loading) {
        return (
            <section className={`courses-area ${style ? "section-py-120" : "section-pt-120 section-pb-90"}`}>
                <div className="container">
                    <div className="text-center py-10">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gray-900 mx-auto mb-4"></div>
                        <p className="text-lg text-gray-700">{t("courses.loadingCourses")}</p>
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className={`courses-area ${style ? "section-py-120" : "section-pt-120 section-pb-90"}`}>
                <div className="container">
                    <div className="text-center py-10 text-red-600">
                        <p>{t("courses.unexpectedError")}: {error}</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className={`courses-area ${style ? "section-py-120" : "section-pt-120 section-pb-90"}`}
            style={{ backgroundImage: `url(/assets/img/bg/courses_bg.jpg)` }}>
            <div className="container">

                {/* TITRE + ONGLET */}
                <div className="section__title-wrap">
                    <div className="row justify-content-center">
                        <div className="col-lg-8"> 
                            <div className="section__title text-center mb-40">
                                <span className="sub-title">{t("courses.subtitle")}</span>
                                <h2 className="title">{t("courses.title")}</h2>
                                <p className="desc">{t("courses.description")}</p>
                            </div>
                            <div className="courses__nav">
                                <ul className="nav nav-tabs justify-content-center" id="courseTab" role="tablist">
                                    {dynamicTabs.map((tab, index) => ( 
                                        <li key={index} onClick={() => handleTabClick(index)} className="nav-item">
                                            <button className={`nav-link ${activeTab === index ? "active" : ""}`}>{tab.name}</button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* LISTE DES COURS */}
                <div className="tab-content" id="courseTabContent">
                    <div className={`tab-pane fade show active`} role="tabpanel"> 
                        {filteredCourses.length === 0 ? ( 
                            <div className="text-center py-10 text-gray-700">
                                {t("courses.noCoursesAvailable")}
                            </div>
                        ) : (
                            <Swiper {...setting} modules={[Autoplay, Navigation]} className="swiper courses-swiper-active">
                                {filteredCourses.map((item) => ( 
                                    <SwiperSlide key={item.id}>
                                        <div className="courses__item shine__animate-item">
                                            <div className="courses__item-thumb">
                                                <Link href={`/course-details/${getCourseSlug(item)}`} className="shine__animate-link"> 
                                                    <Image
                                                        src={getImageUrl(item.thumbnail)}
                                                        alt={getCourseTitle(item)} 
                                                        width={300}
                                                        height={200}
                                                        style={{ objectFit: "cover" }}
                                                        onError={(e) => {
                                                            (e.target as HTMLImageElement).src = getSingleDefaultAvatarSrc();
                                                        }}
                                                    />
                                                </Link>
                                            </div>
                                            <div className="courses__item-content">
                                                <ul className="courses__item-meta list-wrap">
                                                    <li className="courses__item-tag">
                                                        <Link href={`/courses?category=${getCategorySlug(item.category)}`}> 
                                                            {getCategoryName(item.category)} 
                                                        </Link>
                                                    </li>
                                                    <li className="avg-rating">
                                                        <i className="fas fa-star"></i>
                                                        {item.reviews_avg_rating ? item.reviews_avg_rating.toFixed(1) : "0.0"} {t("courses.reviewsLabel")}
                                                    </li>
                                                </ul>
                                                <h5 className="title">
                                                    <Link href={`/course-details/${getCourseSlug(item)}`}>{getCourseTitle(item)}</Link> 
                                                </h5>
                                                <p className="author">
                                                    {t("courses.by")} <Link href="#">{item.instructor?.name || t("courses.unknownInstructor")}</Link>
                                                </p>
                                                <div className="courses__item-bottom">
                                                    <div className="button">
                                                        <Link href={`/course-details/${getCourseSlug(item)}`} className="link-btn">
                                                            <span className="text">{t("courses.viewMore")}</span>
                                                            <i className="flaticon-arrow-right"></i>
                                                        </Link>
                                                    </div>
                                                    <h5 className="price">
                                                        {item.is_paid ? `${item.price?.toLocaleString("fr-FR")} FCFA` : t("courses.free")}
                                                    </h5>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        )}
                        
                        {!style &&
                            <div className="courses__nav">
                                <div className="courses-button-prev"><i className="flaticon-arrow-right"></i></div>
                                <div className="courses-button-next"><i className="flaticon-arrow-right"></i></div>
                            </div>
                        }
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CourseArea;
