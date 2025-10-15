'use client';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Rating } from 'react-simple-star-rating';
import { getCategories, getAllInstructorsForFilter, CategoryData, FilterInstructorData, getCategoryName, getCategorySlug } from '@/lib/auth';
import { toast } from 'react-toastify';

interface CourseSidebarProps {
    currentFilters: {
        categorySlug: string;
        language: string;
        priceType: 'free' | 'paid' | 'all';
        difficultyLevel: string;
        instructorId: number | null;
        minRating: number | null;
    };
    onFilterChange: (newFilters: Partial<CourseSidebarProps['currentFilters']>) => void;
}

const CourseSidebar: React.FC<CourseSidebarProps> = ({ currentFilters, onFilterChange }) => {
    const { t, i18n } = useTranslation('common');

    const [categories, setCategories] = useState<CategoryData[]>([]);
    const [instructors, setInstructors] = useState<FilterInstructorData[]>([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [loadingInstructors, setLoadingInstructors] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [showMoreCategory, setShowMoreCategory] = useState(false);
    const [showMoreLanguage, setShowMoreLanguage] = useState(false);
    const [showMoreInstructor, setShowMoreInstructor] = useState(false);

    // Récupérer les catégories
    useEffect(() => {
        const fetchCategoriesData = async () => {
            setLoadingCategories(true);
            try {
                const result = await getCategories();
                if (result.success && result.categories) {
                    setCategories(result.categories);
                } else {
                    setError(result.message || t('courses.unexpectedError'));
                    toast.error(result.message || t('courses.unexpectedError'));
                }
            } catch (err) {
                setError(t('courses.unexpectedError'));
                toast.error(t('courses.unexpectedError'));
                console.error("Failed to fetch categories:", err);
            } finally {
                setLoadingCategories(false);
            }
        };
        fetchCategoriesData();
    }, [t]);

    // Récupérer les instructeurs
    useEffect(() => {
        const fetchInstructorsData = async () => {
            setLoadingInstructors(true);
            try {
                const result = await getAllInstructorsForFilter();
                if (result.success && result.instructors) {
                    setInstructors(result.instructors);
                } else {
                    setError(result.message || t('courses.unexpectedError'));
                    toast.error(result.message || t('courses.unexpectedError'));
                }
            } catch (err) {
                setError(t('courses.unexpectedError'));
                toast.error(t('courses.unexpectedError'));
                console.error("Failed to fetch instructors:", err);
            } finally {
                setLoadingInstructors(false);
            }
        };
        fetchInstructorsData();
    }, [t]);

    // Options statiques pour les filtres (à rendre dynamiques si le backend les fournit)
    const allLanguages = ['All Language', 'Français', 'English', 'Español'];
    const allPriceTypes = ['all', 'free', 'paid'];
    const allSkillLevels = ['All Skill', 'beginner', 'intermediate', 'advanced'];

    // Gestionnaires de filtre
    const handleCategory = (category: CategoryData | null) => {
        const slug = category ? getCategorySlug(category, i18n.language) : '';
        onFilterChange({ categorySlug: slug === currentFilters.categorySlug ? '' : slug });
    };

    const handleLanguage = (language: string) => {
        onFilterChange({ language: language === currentFilters.language ? '' : language });
    };

    const handlePrice = (priceType: 'free' | 'paid' | 'all') => {
        onFilterChange({ priceType: priceType === currentFilters.priceType ? 'all' : priceType });
    };

    const handleSkill = (skillLevel: string) => {
        onFilterChange({ difficultyLevel: skillLevel === currentFilters.difficultyLevel ? '' : skillLevel });
    };

    const handleInstructor = (instructorId: number | null) => {
        onFilterChange({ instructorId: instructorId === currentFilters.instructorId ? null : instructorId });
    };

    const handleRating = (rating: number) => {
        onFilterChange({ minRating: rating === currentFilters.minRating ? null : rating });
    };

    // Fonctions pour le "Show More/Less"
    const categoriesToShow = showMoreCategory ? categories : categories.slice(0, 8);
    const languageToShow = showMoreLanguage ? allLanguages : allLanguages.slice(0, 4);
    const instructorToShow = showMoreInstructor ? instructors : instructors.slice(0, 4);

    return (
        <div className="col-xl-3 col-lg-4">
            <aside className="courses__sidebar">
                {/* Categories Filter */}
                <div className="courses-widget">
                    <h4 className="widget-title">{t('courses.filters.categories')}</h4>
                    <div className="courses-cat-list">
                        {loadingCategories ? (
                            <p className="text-center py-2">{t('courses.loadingCategories')}</p>
                        ) : error ? (
                            <p className="text-center text-red-600 py-2">{t('dashboard.errorLabel')}: {error}</p>
                        ) : (
                            <ul className="list-wrap">
                                <li>
                                    <div onClick={() => handleCategory(null)} className="form-check cursor-pointer">
                                        <input 
                                            className="form-check-input" 
                                            type="checkbox" 
                                            checked={currentFilters.categorySlug === ''} 
                                            readOnly 
                                            id="cat_all" 
                                        />
                                        <label className="form-check-label" htmlFor="cat_all">{t('courses.filters.allCategories')}</label>
                                    </div>
                                </li>
                                {categoriesToShow.map((category: CategoryData) => (
                                    <li key={category.id}>
                                        <div onClick={() => handleCategory(category)} className="form-check cursor-pointer">
                                            <input 
                                                className="form-check-input" 
                                                type="checkbox" 
                                                checked={currentFilters.categorySlug === getCategorySlug(category, i18n.language)} 
                                                readOnly 
                                                id={`cat_${category.id}`} 
                                            />
                                            <label className="form-check-label" htmlFor={`cat_${category.id}`}>{getCategoryName(category, i18n.language)}</label>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {categories.length > 8 && (
                            <div className="show-more">
                                <a className={`show-more-btn ${showMoreCategory ? 'active' : ''}`} style={{ cursor: "pointer" }} onClick={() => setShowMoreCategory(!showMoreCategory)}>
                                    {showMoreCategory ? t("courses.filters.showLess") : t("courses.filters.showMore")}
                                </a>
                            </div>
                        )}
                    </div>
                </div>

                {/* Language Filter (Statique pour l'instant) */}
                {/* <div className="courses-widget">
                    <h4 className="widget-title">{t('courses.filters.languages')}</h4>
                    <div className="courses-cat-list">
                        <ul className="list-wrap">
                            {allLanguages.map((language: string, i: number) => (
                                <li key={i}>
                                    <div onClick={() => handleLanguage(language)} className="form-check cursor-pointer">
                                        <input 
                                            className="form-check-input" 
                                            type="checkbox" 
                                            checked={currentFilters.language === language} 
                                            readOnly 
                                            id={`lang_${i}`} 
                                        />
                                        <label className="form-check-label" htmlFor={`lang_${i}`}>{language}</label>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        {allLanguages.length > 4 && (
                            <div className="show-more">
                                <a className={`show-more-btn ${showMoreLanguage ? 'active' : ''}`} style={{ cursor: "pointer" }} onClick={() => setShowMoreLanguage(!showMoreLanguage)}>
                                    {showMoreLanguage ? t("courses.filters.showLess") : t("courses.filters.showMore")}
                                </a>
                            </div>
                        )}
                    </div>
                </div> */}

                {/* Price Filter */}
                <div className="courses-widget">
                    <h4 className="widget-title">{t('courses.filters.price')}</h4>
                    <div className="courses-cat-list">
                        <ul className="list-wrap">
                            {allPriceTypes.map((priceType: 'free' | 'paid' | 'all', i: number) => (
                                <li key={i}>
                                    <div onClick={() => handlePrice(priceType)} className="form-check cursor-pointer">
                                        <input 
                                            className="form-check-input" 
                                            type="checkbox" 
                                            checked={currentFilters.priceType === priceType} 
                                            readOnly 
                                            id={`price_${i}`} 
                                        />
                                        <label className="form-check-label" htmlFor={`price_${i}`}>{t(`courses.filters.priceTypes.${priceType}`)}</label>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Skill Filter */}
                <div className="courses-widget">
                    <h4 className="widget-title">{t('courses.filters.skillLevel')}</h4>
                    <div className="courses-cat-list">
                        <ul className="list-wrap">
                            {allSkillLevels.map((skill: string, i: number) => (
                                <li key={i}>
                                    <div onClick={() => handleSkill(skill)} className="form-check cursor-pointer">
                                        <input 
                                            className="form-check-input" 
                                            type="checkbox" 
                                            checked={currentFilters.difficultyLevel === skill} 
                                            readOnly 
                                            id={`skill_${i}`} 
                                        />
                                        <label className="form-check-label" htmlFor={`skill_${i}`}>{t(`courses.filters.skillLevels.${skill.toLowerCase().replace(' ', '_')}`)}</label>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Instructors Filter */}
                <div className="courses-widget">
                    <h4 className="widget-title">{t('courses.filters.instructors')}</h4>
                    <div className="courses-cat-list">
                        {loadingInstructors ? (
                            <p className="text-center py-2">{t('courses.loadingInstructors')}</p>
                        ) : error ? (
                            <p className="text-center text-red-600 py-2">{t('dashboard.errorLabel')}: {error}</p>
                        ) : (
                            <ul className="list-wrap">
                                <li>
                                    <div onClick={() => handleInstructor(null)} className="form-check cursor-pointer">
                                        <input 
                                            className="form-check-input" 
                                            type="checkbox" 
                                            checked={currentFilters.instructorId === null} 
                                            readOnly 
                                            id="instructor_all" 
                                        />
                                        <label className="form-check-label" htmlFor="instructor_all">{t('courses.filters.allInstructors')}</label>
                                    </div>
                                </li>
                                {instructorToShow.map((instructor: FilterInstructorData) => (
                                    <li key={instructor.id}>
                                        <div onClick={() => handleInstructor(instructor.id)} className="form-check cursor-pointer">
                                            <input 
                                                className="form-check-input" 
                                                type="checkbox" 
                                                checked={currentFilters.instructorId === instructor.id} 
                                                readOnly 
                                                id={`instructor_${instructor.id}`} 
                                            />
                                            <label className="form-check-label" htmlFor={`instructor_${instructor.id}`}>{instructor.name}</label>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {instructors.length > 4 && (
                            <div className="show-more">
                                <a className={`show-more-btn ${showMoreInstructor ? 'active' : ''}`} style={{ cursor: "pointer" }} onClick={() => setShowMoreInstructor(!showMoreInstructor)}>
                                    {showMoreInstructor ? t("courses.filters.showLess") : t("courses.filters.showMore")}
                                </a>
                            </div>
                        )}
                    </div>
                </div>

                {/* Rating Filter */}
                <div className="courses-widget">
                    <h4 className="widget-title">{t('courses.filters.ratings')}</h4>
                    <div className="courses-rating-list">
                        <ul className="list-wrap">
                            {[5, 4, 3, 2, 1].map((rating, i) => (
                                <li key={i}>
                                    <div onClick={() => handleRating(rating)} className="form-check cursor-pointer">
                                        <input 
                                            className="form-check-input" 
                                            type="checkbox" 
                                            checked={currentFilters.minRating === rating} 
                                            readOnly 
                                            id={`rating_${i}`} 
                                        />
                                        <label className="form-check-label" htmlFor={`rating_${i}`}>
                                            <div className="rating">
                                                <Rating initialValue={rating} size={20} readonly />
                                            </div>
                                            {rating === 5 ? t('courses.filters.5StarsAndUp') : t('courses.filters.starsAndUp', { count: rating })}
                                        </label>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </aside>
        </div>
    );
}

export default CourseSidebar;
