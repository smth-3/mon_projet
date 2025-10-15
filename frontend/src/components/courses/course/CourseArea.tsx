'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, useCallback } from 'react';
import ReactPaginate from 'react-paginate';
import CourseSidebar from './CourseSidebar';
import CourseTop from './CourseTop';
import { 
    getCourses, 
    CourseData, 
    getCourseTitle, 
    getCourseSlug, 
    getCategoryName, 
    getInstructorName, 
    getCourseDescription 
} from '@/lib/auth'; // Remarquez que getInstructorImageUrl n'est plus importé ici
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

// Image par défaut pour les miniatures de cours si aucune n'est disponible
import defaultCourseThumbnail from "@/assets/img/courses/image-default-cours.jpg"; 
// Image par défaut pour les avatars d'instructeur
import defaultInstructorAvatar from "@/assets/img/instructor/default-avatar.png";

const CourseArea = () => {
    const { t, i18n } = useTranslation('common');
    // Utilisez la variable d'environnement définie pour l'URL du backend
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    const [courses, setCourses] = useState<CourseData[]>([]);
    const [totalCourses, setTotalCourses] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // États pour les filtres
    const [filters, setFilters] = useState({
        categorySlug: '',
        language: '',
        priceType: 'all' as 'free' | 'paid' | 'all',
        difficultyLevel: '',
        instructorId: null as number | null,
        minRating: null as number | null,
        sortBy: 'latest' as 'latest' | 'popular' | 'price' | 'rating',
        sortOrder: 'desc' as 'asc' | 'desc',
        searchQuery: '',
    });

    // Nombre de cours par page
    const itemsPerPage = 12;

    // Fonction utilitaire pour tronquer le texte
    const truncateText = useCallback((text: string, maxLength: number) => {
        if (text.length <= maxLength) {
            return text;
        }
        return text.substring(0, maxLength) + '...';
    }, []);

    // Nouvelle fonction utilitaire pour formater le prix
    const formatPrice = useCallback((price: number | null | undefined): string => {
        if (price === null || price === undefined) {
            return "0 FCFA"; 
        }
        
        // Formate le nombre en utilisant la locale 'fr-FR' (qui utilise des espaces pour les milliers)
        let formattedNumber = new Intl.NumberFormat('fr-FR').format(price);
        
        // Remplace tous les types d'espaces (espace normal et espace insécable) par des points
        formattedNumber = formattedNumber.replace(/\s/g, '.');

        return `${formattedNumber} FCFA`;
    }, []);

    const fetchCourses = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await getCourses({
                ...filters,
                page: currentPage,
                perPage: itemsPerPage,
            });

            if (result.success && result.courses) {
                setCourses(result.courses);
                setTotalCourses(result.total || 0);
                setCurrentPage(result.currentPage || 1);
                setLastPage(result.lastPage || 1);
            } else {
                setError(result.message || t('courses.unexpectedError'));
                toast.error(result.message || t('courses.unexpectedError'));
            }
        } catch (err) {
            setError(t('courses.unexpectedError'));
            toast.error(t('courses.unexpectedError'));
            console.error("Failed to fetch courses:", err);
        } finally {
            setLoading(false);
        }
    }, [filters, currentPage, itemsPerPage, t]);

    useEffect(() => {
        fetchCourses();
    }, [fetchCourses]);

    const handlePageClick = (event: { selected: number }) => {
        setCurrentPage(event.selected + 1);
    };

    const handleFilterChange = (newFilters: Partial<typeof filters>) => {
        setFilters(prevFilters => ({ ...prevFilters, ...newFilters }));
        setCurrentPage(1);
    };

    const [activeTab, setActiveTab] = useState(0);

    const handleTabClick = (index: number) => {
        setActiveTab(index);
    };

    // Nouvelle fonction getImageUrl pour gérer les chemins d'images (comme dans CourseDetailsArea)
    const getImageUrl = useCallback((path: string | null | undefined, isInstructorAvatar: boolean = false) => {
        if (!path) {
            return isInstructorAvatar ? defaultInstructorAvatar.src : defaultCourseThumbnail.src;
        }
        if (path.startsWith("http://") || path.startsWith("https://")) {
            return path;
        }
        // Gère les chemins qui commencent par /storage ou non
        if (path.startsWith("/storage")) {
            return `${backendUrl}${path}`;
        }
        return `${backendUrl}/storage/${path}`; // Chemin par défaut si /storage n'est pas présent
    }, [backendUrl]);


    if (loading && totalCourses === 0) {
        return (
            <section className="all-courses-area section-py-120">
                <div className="container">
                    <div className="text-center py-10">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
                        <p className="text-lg text-gray-700">{t('courses.loadingCourses')}</p>
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="all-courses-area section-py-120">
                <div className="container">
                    <div className="text-center py-10 text-red-600">
                        <p>{t('dashboard.errorLabel')}: {error}</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="all-courses-area section-py-120">
            <div className="container">
                <div className="row">
                    {/* Course Sidebar */}
                    <CourseSidebar 
                        currentFilters={filters}
                        onFilterChange={handleFilterChange}
                    />

                    <div className="col-xl-9 col-lg-8">
                        {/* Course Top */}
                        <CourseTop
                            startOffset={(currentPage - 1) * itemsPerPage + 1}
                            endOffset={Math.min(currentPage * itemsPerPage, totalCourses)}
                            totalItems={totalCourses}
                            onFilterChange={handleFilterChange}
                            handleTabClick={handleTabClick}
                            activeTab={activeTab}
                        />

                        <div className="tab-content" id="myTabContent">
                            {/* Grid View */}
                            <div className={`tab-pane fade ${activeTab === 0 ? 'show active' : ''}`} id="grid" role="tabpanel" aria-labelledby="grid-tab">
                                <div className="row courses__grid-wrap row-cols-1 row-cols-xl-3 row-cols-lg-2 row-cols-md-2 row-cols-sm-1">
                                    {courses.length === 0 ? (
                                        <div className="col-12 text-center py-10 text-gray-600">
                                            <p>{t('courses.noCoursesMatchingFilters')}</p>
                                        </div>
                                    ) : (
                                        courses.map((item) => (
                                            <div key={item.id} className="col">
                                                <div className="courses__item shine__animate-item">
                                                    <div className="courses__item-thumb">
                                                        <Link href={`/course-details/${getCourseSlug(item, i18n.language)}`} className="shine__animate-link">
                                                            <Image 
                                                                src={getImageUrl(item.thumbnail)} 
                                                                alt={getCourseTitle(item, i18n.language)} 
                                                                width={300} 
                                                                height={200} 
                                                                style={{ objectFit: 'cover' }} 
                                                                onError={(e) => { (e.target as HTMLImageElement).src = defaultCourseThumbnail.src; }} 
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="courses__item-content">
                                                        <ul className="courses__item-meta list-wrap">
                                                            <li className="courses__item-tag">
                                                                <Link href={`/courses?category=${getCategoryName(item.category, i18n.language)}`}>
                                                                    {getCategoryName(item.category, i18n.language)}
                                                                </Link>
                                                            </li>
                                                            <li className="avg-rating">
                                                                <i className="fas fa-star"></i> ({item.reviews_avg_rating ? item.reviews_avg_rating.toFixed(1) : "0.0"} {t('courses.reviewsLabel')})
                                                            </li>
                                                        </ul>
                                                        <h5 className="title">
                                                            <Link href={`/course-details/${getCourseSlug(item, i18n.language)}`}>{getCourseTitle(item, i18n.language)}</Link>
                                                        </h5>
                                                        <p className="author">{t('courses.by')} 
                                                                {/* <Image 
                                                                    src={getImageUrl(item.instructor?.profile_picture_url, true)} // Utilisez getImageUrl pour l'avatar de l'instructeur
                                                                    alt={getInstructorName(item.instructor)} 
                                                                    width={40} 
                                                                    height={40} 
                                                                    style={{ borderRadius: '50%', objectFit: 'cover' }}
                                                                    onError={(e) => { (e.target as HTMLImageElement).src = defaultInstructorAvatar.src; }} 
                                                                /> */}
                                                                 {getInstructorName(item.instructor)}
                                                        </p>
                                                        <div className="courses__item-bottom">
                                                            <div className="button">
                                                                <Link href={`/course-details/${getCourseSlug(item, i18n.language)}`}>
                                                                    <span className="text">{t('courses.enrollNow')}</span>
                                                                    <i className="flaticon-arrow-right"></i>
                                                                </Link>
                                                            </div>
                                                            {item.is_paid ? (
                                                                <h5 className="price">{formatPrice(item.price)}</h5>
                                                            ) : (
                                                                <h5 className="price">{t('courses.free')}</h5>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* List View */}
                            <div className={`tab-pane fade ${activeTab === 1 ? 'show active' : ''}`} id="list" role="tabpanel" aria-labelledby="list-tab">
                                <div className="row courses__list-wrap row-cols-1">
                                    {courses.length === 0 ? (
                                        <div className="col-12 text-center py-10 text-gray-600">
                                            <p>{t('courses.noCoursesMatchingFilters')}</p>
                                        </div>
                                    ) : (
                                        courses.map((item) => (
                                            <div key={item.id} className="col">
                                                <div className="courses__item courses__item-three shine__animate-item">
                                                    <div className="courses__item-thumb">
                                                        <Link href={`/courses/${getCourseSlug(item, i18n.language)}`} className="shine__animate-link">
                                                            <Image 
                                                                src={getImageUrl(item.thumbnail)} 
                                                                alt={getCourseTitle(item, i18n.language)} 
                                                                width={300} 
                                                                height={200} 
                                                                style={{ objectFit: 'cover' }} 
                                                                onError={(e) => { (e.target as HTMLImageElement).src = defaultCourseThumbnail.src; }} 
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="courses__item-content">
                                                        <ul className="courses__item-meta list-wrap">
                                                            <li className="courses__item-tag">
                                                                <Link href={`/courses?category=${getCategoryName(item.category, i18n.language)}`}>
                                                                    {getCategoryName(item.category, i18n.language)}
                                                                </Link>
                                                                <div className="avg-rating">
                                                                    <i className="fas fa-star"></i> ({item.reviews_avg_rating ? item.reviews_avg_rating.toFixed(1) : "0.0"} {t('courses.reviewsLabel')})
                                                                </div>
                                                            </li>
                                                            {item.is_paid ? (
                                                                // Utilisation de la nouvelle fonction formatPrice
                                                                <li className="price">{formatPrice(item.price)}</li>
                                                            ) : (
                                                                <li className="price">{t('courses.free')}</li>
                                                            )}
                                                        </ul>
                                                        <h5 className="title">
                                                            <Link href={`/courses/${getCourseSlug(item, i18n.language)}`}>{getCourseTitle(item, i18n.language)}</Link>
                                                        </h5>
                                                        <p className="author">{t('courses.by')} 
                                                                <Image 
                                                                    src={getImageUrl(item.instructor?.profile_picture_url, true)} 
                                                                    alt={getInstructorName(item.instructor)} 
                                                                    width={40} 
                                                                    height={40} 
                                                                    style={{ borderRadius: '50%', objectFit: 'cover' }}
                                                                    onError={(e) => { (e.target as HTMLImageElement).src = defaultInstructorAvatar.src; }} 
                                                                />
                                                                {getInstructorName(item.instructor)}
                                                        </p>
                                                        <p className="info">{truncateText(getCourseDescription(item, i18n.language) || t('courses.noDescription'), 150)}</p>
                                                        <div className="courses__item-bottom">
                                                            <div className="button">
                                                                <Link href={`/courses/${getCourseSlug(item, i18n.language)}`}>
                                                                    <span className="text">{t('courses.enrollNow')}</span>
                                                                    <i className="flaticon-arrow-right"></i>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Pagination */}
                        {totalCourses > itemsPerPage && (
                            <nav className="pagination__wrap mt-30">
                                <ReactPaginate
                                    breakLabel="..."
                                    nextLabel={<i className="fas fa-angle-right"></i>}
                                    onPageChange={handlePageClick}
                                    pageRangeDisplayed={3}
                                    pageCount={lastPage}
                                    previousLabel={<i className="fas fa-angle-left"></i>}
                                    renderOnZeroPageCount={null}
                                    containerClassName="pagination justify-content-center"
                                    pageLinkClassName="page-numbers"
                                    activeLinkClassName="current"
                                    previousLinkClassName="prev page-numbers"
                                    nextLinkClassName="next page-numbers"
                                    disabledClassName="disabled"
                                    forcePage={currentPage - 1}
                                />
                            </nav>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CourseArea;
