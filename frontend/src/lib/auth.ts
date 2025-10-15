// src/lib/auth.ts
import axios from 'axios';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode';

// Configure Axios pour envoyer les cookies avec les requêtes
axios.defaults.withCredentials = true;

// Définir l'URL de base de l'API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const API_URL = API_BASE_URL;

// Vérification de la configuration de l'API URL
if (!API_URL) {
    console.error('Erreur de configuration: NEXT_PUBLIC_API_URL n\'est pas défini dans votre fichier .env.local.');
}

// Intercepteur de requête Axios
axios.interceptors.request.use(config => {
    const xsrfToken = Cookies.get('XSRF-TOKEN');
    // Ajoute le token X-XSRF-TOKEN pour les requêtes non-GET afin de prévenir les attaques CSRF
    if (xsrfToken && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(config.method?.toUpperCase() || '') && !config.headers?.['X-XSRF-TOKEN']) {
        config.headers = {
            ...config.headers,
            'X-XSRF-TOKEN': xsrfToken,
        };
    }

    // Ajout de l'en-tête Accept-Language basé sur la locale actuelle de l'application
    if (typeof window !== 'undefined') {
        const currentLang = localStorage.getItem('NEXT_LOCALE') || 'fr';
        config.headers['Accept-Language'] = currentLang;
    }
    
    return config;
}, error => {
    return Promise.reject(error);
});

// Intercepteur de réponse Axios pour gérer les erreurs 401 (Non autorisé) globalement
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('user');
            Cookies.remove('XSRF-TOKEN');
            Cookies.remove('sanctum_token');

            if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

// ====================================================================================================
//                                          INTERFACES
// ====================================================================================================

export interface User { 
    id: number;
    name: string;
    email: string;
    roles?: Array<{ id: number; name: string }>;
    student_profile?: {
        phone_number?: string;
        address?: string;
        profile_picture_url?: string;
        enrollment_date?: string;
        biography?: string;
        skill_occupation?: string;
        date_of_birth?: string;
        gender?: 'male' | 'female' | 'other';
        education_level?: string;
        enrolled_courses_count?: number; 
        certificates_count?: number;     
        completed_courses_count?: number; 
    };
    instructor_profile?: {
        bio?: string;
        specialization?: string;
        qualifications?: string;
        phone_number?: string;
        address?: string;
        profile_picture_url?: string;
        hourly_rate?: number;
        is_approved?: boolean;
    };
    created_at?: string;
}

export interface HomePageInstructorData {
    id: number;
    name: string;
    email: string;
    profile_picture_url?: string;
    designation?: string;
    bio?: string;
    courses_count?: number;
    average_rating?: number;
}

export interface FilterInstructorData {
    id: number;
    name: string;
    profile_picture_url?: string;
    designation?: string;
}

export interface UserProfileUpdateData { 
    name?: string;
    email?: string;
    phone_number?: string;
    biography?: string;
    skill_occupation?: string;
    date_of_birth?: string;
    address?: string;
    gender?: 'male' | 'female' | 'other';
    education_level?: string;
    bio?: string;
    specialization?: string;
    qualifications?: string;
    profile_picture?: File | null;
}

export interface UserPasswordChangeData { 
    current_password: string;
    new_password: string;
    new_password_confirmation: string;
}

export interface QuizAnswerData { 
    id: number;
    quiz_question_id: number;
    answer_text_fr: string; 
    answer_text_en: string | null;
    is_correct: boolean;
    [key: string]: any;
}

export interface QuizQuestionData { 
    id: number;
    lesson_id: number;
    question_text_fr: string; 
    question_text_en: string | null;
    question_type: 'multiple_choice' | 'single_choice' | 'true_false';
    order_index: number;
    answers: QuizAnswerData[];
    [key: string]: any;
}

export interface LessonData { 
    id: number;
    section_id: number;
    title_fr: string; 
    title_en: string | null;
    slug_fr: string; 
    slug_en: string | null;
    lesson_type: 'text' | 'video' | 'quiz' | 'pdf';
    content_fr: string | null; 
    content_en: string | null;
    media_url: string | null;  // <--- C'est la bonne propriété pour le média
    order_index: number;
    is_published: boolean;
    duration_minutes: number | null; 
    is_completed?: boolean; 
    is_accessible?: boolean; 
    quiz_questions?: QuizQuestionData[];
    [key: string]: any;
}

export interface SectionData { 
    id: number;
    course_id: number;
    title_fr: string; 
    title_en: string | null;
    description_fr: string | null;
    description_en: string | null;
    order_index: number;
    lessons: LessonData[];
    [key: string]: any;
}

export interface CategoryData {
    id: number;
    name_fr: string; 
    name_en: string | null;
    slug_fr: string; 
    slug_en: string | null;
    description_fr: string | null;
    description_en: string | null;
    courses_count?: number;
    [key: string]: any;
}

export interface CourseData {
    id: number;
    title_fr: string; 
    title_en: string | null;
    slug_fr: string; 
    slug_en: string | null;
    description_fr: string | null; 
    description_en: string | null;
    price: number;
    thumbnail: string | null;
    video_url: string | null; // This is for course intro video, not lesson video. Keep it.
    status: 'draft' | 'published' | 'archived';
    difficulty_level: 'beginner' | 'intermediate' | 'advanced';
    duration_minutes: number | null;
    is_paid: boolean;
    created_at: string;
    updated_at: string;
    instructor?: {
        id: number;
        name: string;
        profile_picture_url?: string;
    };
    category?: CategoryData;
    reviews_avg_rating?: number;
    students_count?: number;
    sections?: SectionData[];
    pivot?: {
        id: number;
        user_id: number;
        course_id: number;
        enrollment_date?: string;
        completion_date?: string | null;
        status?: 'in_progress' | 'completed' | 'dropped';
    };
    is_enrolled?: boolean; 
    enrollment_status?: string | null; 
    [key: string]: any;
}


// ====================================================================================================
//                                           FONCTIONS UTILITAIRES POUR LA TRADUCTION
// ====================================================================================================

export const getTranslatedField = (
    item: Record<string, any> | null | undefined,
    fieldName: string,
    currentLang: string,
    fallbackLang: string = 'fr',
    defaultValue: string = ''
): string => {
    if (!item || typeof item !== 'object') {
        return defaultValue; // évite l'erreur si item est null/undefined
    }

    const langSpecificField = `${fieldName}_${currentLang}`;
    const fallbackField = `${fieldName}_${fallbackLang}`;

    let value = item[langSpecificField];
    if (typeof value === 'string' && value.trim() !== '') {
        return value;
    }

    value = item[fallbackField];
    if (typeof value === 'string' && value.trim() !== '') {
        return value;
    }

    // fallback sur le champ non localisé
    value = item[fieldName];
    if (typeof value === 'string' && value.trim() !== '') {
        return value;
    }

    return defaultValue;
};


export const getCategoryName = (category: CategoryData | undefined, currentLang: string, fallbackLang: string = 'fr'): string => {
    if (!category) return 'Catégorie inconnue';
    return getTranslatedField(category, 'name', currentLang, fallbackLang, 'Catégorie inconnue');
};

export const getCategorySlug = (category: CategoryData | undefined, currentLang: string, fallbackLang: string = 'fr'): string => {
    if (!category) return '';
    const slug = getTranslatedField(category, 'slug', currentLang, fallbackLang, '');
    return slug || '';
};

export const getCategoryDescription = (category: CategoryData | undefined, currentLang: string, fallbackLang: string = 'fr'): string => {
    if (!category) return '';
    return getTranslatedField(category, 'description', currentLang, fallbackLang, '');
};

export const getCourseTitle = (course: CourseData, currentLang: string, fallbackLang: string = 'fr'): string => {
    return getTranslatedField(course, 'title', currentLang, fallbackLang, 'Titre inconnu');
};

export const getCourseSlug = (course: CourseData, currentLang: string, fallbackLang: string = 'fr'): string => {
    const slug = getTranslatedField(course, 'slug', currentLang, fallbackLang, '');
    return slug || '';
};

export const getCourseDescription = (course: CourseData, currentLang: string, fallbackLang: string = 'fr'): string => {
    return getTranslatedField(course, 'description', currentLang, fallbackLang, 'Description inconnue');
};

export const getSectionTitle = (section: SectionData, currentLang: string, fallbackLang: string = 'fr'): string => {
    return getTranslatedField(section, 'title', currentLang, fallbackLang, 'Titre de section inconnu');
};

export const getSectionDescription = (section: SectionData, currentLang: string, fallbackLang: string = 'fr'): string => {
    return getTranslatedField(section, 'description', currentLang, fallbackLang, '');
};

export const getLessonTitle = (lesson: LessonData, currentLang: string, fallbackLang: string = 'fr'): string => {
    return getTranslatedField(lesson, 'title', currentLang, fallbackLang, 'Titre de leçon inconnu');
};

export const getLessonSlug = (lesson: LessonData, currentLang: string, fallbackLang: string = 'fr'): string => {
    const slug = getTranslatedField(lesson, 'slug', currentLang, fallbackLang, '');
    return slug || '';
};

export const getLessonContent = (lesson: LessonData, currentLang: string, fallbackLang: string = 'fr'): string => {
    return getTranslatedField(lesson, 'content', currentLang, fallbackLang, 'Contenu de leçon inconnu');
};

export const getQuizQuestionText = (question: QuizQuestionData, currentLang: string, fallbackLang: string = 'fr'): string => {
    return getTranslatedField(question, 'question_text', currentLang, fallbackLang, 'Question de quiz inconnue');
};

export const getQuizAnswerText = (answer: QuizAnswerData, currentLang: string, fallbackLang: string = 'fr'): string => {
    return getTranslatedField(answer, 'answer_text', currentLang, fallbackLang, 'Réponse inconnue');
};

export const getInstructorName = (instructor: { name: string } | undefined): string => {
    return instructor?.name || 'Instructeur Inconnu';
};

// ====================================================================================================
//                                           FONCTIONS UTILITAIRES POUR LA NAVIGATION DANS LES COURS
// ====================================================================================================

/**
 * Trouve la leçon précédente et la leçon suivante dans un cours.
 * @param courseData Les données complètes du cours.
 * @param currentLessonId L'ID de la leçon actuelle.
 * @returns Un objet contenant les leçons précédente et suivante, si elles existent.
 */
export const getPrevNextLessons = (courseData: CourseData, currentLessonId: number): { prevLesson: LessonData | null; nextLesson: LessonData | null } => {
    const allLessons = courseData.sections
        .sort((a, b) => a.order_index - b.order_index)
        .flatMap(section => 
            section.lessons.sort((a, b) => a.order_index - b.order_index)
        );

    const currentIndex = allLessons.findIndex(lesson => lesson.id === currentLessonId);

    const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
    const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

    return { prevLesson, nextLesson };
};


// ====================================================================================================
//                                           FONCTIONS D'AUTHENTIFICATION
// ====================================================================================================

export const getCsrfCookie = async (): Promise<{ success: boolean; message?: string }> => {
    try {
        await axios.get(`${API_URL}/sanctum/csrf-cookie`);
        const xsrfToken = Cookies.get('XSRF-TOKEN');
        if (!xsrfToken) {
            return { success: false, message: 'Jeton XSRF-TOKEN non trouvé après la requête CSRF.' };
        }
        return { success: true };
    } catch (error: any) {
        return { success: false, message: error.response?.data?.message || 'Impossible de récupérer le cookie CSRF.' };
    }
};

export const login = async (email: string, password: string): Promise<{ success: boolean; user?: User; message?: string }> => {
    const csrfResult = await getCsrfCookie();
    if (!csrfResult.success) { 
        return { success: false, message: csrfResult.message || 'Échec de la récupération du jeton CSRF pour la connexion.' }; 
    }
    try {
        const response = await axios.post(`${API_URL}/auth-spa/login`, { email, password });
        const { user } = response.data;
        localStorage.setItem('user', JSON.stringify(user));
        return { success: true, user: user as User };
    } catch (error: any) {
        const message = error.response?.data?.message || 'Erreur lors de la connexion.';
        return { success: false, message };
    }
};

export const verifyEmail = async (id: string, hash: string): Promise<{ success: boolean; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/verify-email/${id}/${hash}`);
        return { success: true, message: response.data.message };
    } catch (error: any) {
        const message = error.response?.data?.message || 'Erreur lors de la vérification de l\'email.';
        return { success: false, message };
    }
};

export const register = async (name: string, email: string, password: string, password_confirmation: string, user_type: 'student' | 'instructor'): Promise<{ success: boolean; user?: User; message?: string; requires_verification?: boolean }> => {
    const csrfResult = await getCsrfCookie();
    if (!csrfResult.success) {
        return { success: false, message: csrfResult.message || 'Échec de la récupération du jeton CSRF pour l\'inscription.' };
    }
    try {
        const response = await axios.post(`${API_URL}/auth-spa/register`, { name, email, password, password_confirmation, user_type });
        const { user, message, requires_verification } = response.data;
        if (requires_verification) {
            // Ne stocke pas l'utilisateur dans localStorage tant que l'email n'est pas vérifié
            return { success: true, message, requires_verification: true };
        }
        localStorage.setItem('user', JSON.stringify(user));
        return { success: true, user: user as User, message };
    } catch (error: any) {
        const validationErrors = error.response?.data?.errors ? Object.values(error.response.data.errors).flat().join(' ') : '';
        const errorMessage = validationErrors || error.response?.data?.message || 'Une erreur est survenue lors de l\'inscription.';
        return { success: false, message: errorMessage };
    }
};

export const logout = async (): Promise<{ success: boolean; message?: string }> => {
    try {
        const csrfResult = await getCsrfCookie();
        if (!csrfResult.success) { console.warn('Impossible de récupérer le jeton CSRF pour la déconnexion. La déconnexion côté serveur peut échouer.'); }
        await axios.post(`${API_URL}/auth-spa/logout`);
        return { success: true };
    } catch (error: any) {
        return { success: false, message: error.response?.data?.message || 'Une erreur est survenue lors de la déconnexion.' };
    } finally {
        localStorage.removeItem('user');
        Cookies.remove('XSRF-TOKEN');
        Cookies.remove('sanctum_token');
    }
};

export const updateUserProfile = async (data: UserProfileUpdateData): Promise<{ success: boolean; user?: User; message?: string }> => {
    const csrfResult = await getCsrfCookie();
    if (!csrfResult.success) {
        return { success: false, message: csrfResult.message || 'Échec de la récupération du jeton CSRF pour la mise à jour du profil.' };
    }

    try {
        const formData = new FormData();

        for (const key in data) {
            if (Object.prototype.hasOwnProperty.call(data, key)) {
                const value = (data as any)[key];
                if (value !== undefined && value !== null) {
                    if (key === 'profile_picture' && value instanceof File) {
                        formData.append(key, value);
                    } else if (key !== 'profile_picture') {
                        formData.append(key, String(value));
                    }
                }
            }
        }

        formData.append('_method', 'PUT');

        const response = await axios.post(`${API_URL}/api/user`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        const updatedUser = response.data.user;
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        return { success: true, user: updatedUser as User, message: 'Profil mis à jour avec succès.' };
    } catch (error: any) {
        const validationErrors = error.response?.data?.errors ?
            Object.values(error.response.data.errors).flat().join(' ') :
            '';
        const errorMessage = validationErrors || error.response?.data?.message || 'Une erreur est survenue lors de la mise à jour du profil.';
        return { success: false, message: errorMessage };
    }
};

export const changeUserPassword = async (data: UserPasswordChangeData): Promise<{ success: boolean; message?: string }> => {
    const csrfResult = await getCsrfCookie();
    if (!csrfResult.success) {
        return { success: false, message: csrfResult.message || 'Échec de la récupération du jeton CSRF pour le changement de mot de passe.' };
    }

    try {
        await axios.put(`${API_URL}/api/user/password`, data);

        return { success: true, message: 'Mot de passe mis à jour avec succès.' };
    } catch (error: any) {
        const validationErrors = error.response?.data?.errors ?
            Object.values(error.response.data.errors).flat().join(' ') :
            '';
        const errorMessage = validationErrors || error.response?.data?.message || 'Une erreur est survenue lors du changement de mot de passe.';
        return { success: false, message: errorMessage };
    }
};

export const getCurrentUser = (): User | null => {
    const userString = localStorage.getItem('user');
    if (userString) {
        try {
            return JSON.parse(userString) as User;
        } catch (e) {
            console.error("Erreur lors de l'analyse des données utilisateur du localStorage:", e);
            localStorage.removeItem('user');
            return null;
        }
    }
    return null;
};

// ====================================================================================================
//                                           FONCTIONS API POUR COURS, INSTRUCTEURS, ETC.
// ====================================================================================================

export const enrollCourse = async (courseId: number): Promise<{ success: boolean; message?: string; enrollment?: any }> => {
    const csrfResult = await getCsrfCookie();
    if (!csrfResult.success) {
        return { success: false, message: csrfResult.message || "Jeton CSRF manquant. Veuillez rafraîchir la page." };
    }

    try {
        const response = await axios.post(`${API_URL}/api/courses/${courseId}/enroll`);
        return { success: true, message: response.data.message, enrollment: response.data.enrollment };
    } catch (error: any) {
        console.error("Erreur lors de l'inscription au cours:", error.response?.data || error.message);
        return { success: false, message: error.response?.data?.message || "Échec de l'inscription au cours." };
    }
};


export const getEnrolledCourses = async (): Promise<{ success: boolean; courses?: CourseData[]; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/user/enrolled-courses`);
        return { success: true, courses: response.data.enrolled_courses as CourseData[] || response.data.courses as CourseData[] };
    } catch (error: any) {
        console.error("Erreur lors de la récupération des cours inscrits:", error.response?.data || error.message);
        const message = error.response?.data?.message || 'Une erreur est survenue lors de la récupération des cours inscrits.';
        return { success: false, message };
    }
};

export const getStudentProgress = async (): Promise<{ success: boolean; courses?: any[]; message?: string }> => {
    console.log('Appel de getStudentProgress');
    const csrfResult = await getCsrfCookie();
    if (!csrfResult.success) {
        return { success: false, message: csrfResult.message || 'Échec de la récupération du jeton CSRF.' };
    }

    try {
        const response = await axios.get(`${API_URL}/api/user/progress`);
        return { success: true, courses: response.data.courses };
    } catch (error: any) {
        console.error('Erreur lors de la récupération de la progression:', error.response?.data || error.message);
        return { success: false, message: error.response?.data?.message || 'Une erreur est survenue.' };
    }
};


export const getCourseDetails = async (identifier: string): Promise<{ success: boolean; course?: CourseData; message?: string; isEnrolled?: boolean; enrollmentStatus?: string | null; totalDurationMinutes?: number;
 }> => {
    try {
        const response = await axios.get(`${API_URL}/api/courses/${identifier}`);
        return {
            success: true,
            course: response.data.course as CourseData,
            isEnrolled: response.data.is_enrolled,
            enrollmentStatus: response.data.enrollment_status,
            totalDurationMinutes: response.data.total_duration_minutes,
        };
    } catch (error: any) {
        console.error(`Erreur lors de la récupération des détails du cours ${identifier}:`, error.response?.data || error.message);
        const message = error.response?.data?.message || 'Cours non trouvé ou une erreur est survenue.';
        return { success: false, message };
    }
};

export const getCategories = async (): Promise<{ success: boolean; categories?: CategoryData[]; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/categories`);
        return { success: true, categories: response.data.categories as CategoryData[] };
    } catch (error: any) {
        console.error("Erreur lors de la récupération des catégories:", error.response?.data || error.message);
        const message = error.response?.data?.message || 'Une erreur est survenue lors de la récupération des catégories.';
        return { success: false, message };
    }
};

// export const markLessonCompleted = async (lessonId: number): Promise<{ success: boolean; message?: string }> => {
//     const csrfResult = await getCsrfCookie();
//     if (!csrfResult.success) {
//         return { success: false, message: csrfResult.message || 'Échec de la récupération du jeton CSRF.' };
//     }

//     try {
//         const response = await axios.post(`${API_URL}/api/lessons/${lessonId}/complete`, {});
//         return { success: true, message: response.data.message };
//     } catch (error: any) {
//         console.error(`Erreur lors de la mise à jour de la leçon ${lessonId}:`, error.response?.data || error.message);
//         const message = error.response?.data?.message || 'Une erreur est survenue lors de la mise à jour de la leçon.';
//         return { success: false, message };
//     }
// };

export const getHomepageInstructors = async (): Promise<{ success: boolean; instructors?: HomePageInstructorData[]; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/instructors-home`);
        if (response.data && response.data.instructors) {
            return { success: true, instructors: response.data.instructors as HomePageInstructorData[] };
        } else {
            return { success: false, message: "Données instructeurs manquantes ou format inattendu." };
        }
    } catch (error: any) {
        console.error("Erreur réseau lors de la récupération des instructeurs pour la page d'accueil:", error.response?.data || error.message);
        return { success: false, message: error.response?.data?.message || "Erreur réseau lors de la récupération des instructeurs." };
    }
};

export const getCourses = async (
    filters: { 
        categorySlug?: string; 
        language?: string; 
        priceType?: 'free' | 'paid' | 'all'; 
        difficultyLevel?: 'beginner' | 'intermediate' | 'advanced'; 
        instructorId?: number; 
        minRating?: number; 
        sortBy?: 'latest' | 'popular' | 'price' | 'rating'; 
        sortOrder?: 'asc' | 'desc'; 
        page?: number; 
        perPage?: number; 
        searchQuery?: string;
    } = {}
): Promise<{ success: boolean; courses?: CourseData[]; total?: number; currentPage?: number; lastPage?: number; perPage?: number; message?: string }> => {
    try {
        const params = new URLSearchParams();
        if (filters.categorySlug) params.append('category_slug', filters.categorySlug);
        if (filters.language) params.append('language', filters.language);
        if (filters.priceType && filters.priceType !== 'all') params.append('price_type', filters.priceType);
        if (filters.difficultyLevel && filters.difficultyLevel !== 'All Skill') params.append('difficulty_level', filters.difficultyLevel);
        if (filters.instructorId) params.append('instructor_id', filters.instructorId.toString());
        if (filters.minRating) params.append('min_rating', filters.minRating.toString());
        if (filters.sortBy) params.append('sort_by', filters.sortBy);
        if (filters.sortOrder) params.append('sort_order', filters.sortOrder);
        if (filters.page) params.append('page', filters.page.toString());
        if (filters.perPage) params.append('per_page', filters.perPage.toString());
        if (filters.searchQuery) params.append('search', filters.searchQuery); 

        const url = `${API_URL}/api/courses?${params.toString()}`;
        
        const response = await axios.get(url, {
            headers: { 'Accept': 'application/json' },
        });

        return { 
            success: true, 
            courses: response.data.courses as CourseData[],
            total: response.data.total,
            currentPage: response.data.current_page,
            lastPage: response.data.last_page,
            perPage: response.data.per_page,
        };
    } catch (error: any) {
        console.error("Erreur lors de la récupération des cours:", error.response?.data || error.message);
        return { success: false, message: error.response?.data?.message || "Échec de la récupération des cours." };
    }
};

export const getAllInstructorsForFilter = async (): Promise<{ success: boolean; instructors?: FilterInstructorData[]; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/instructors`);
        return { success: true, instructors: response.data.instructors as FilterInstructorData[] };
    } catch (error: any) {
        console.error("Erreur lors de la récupération des instructeurs pour le filtre:", error.response?.data || error.message);
        return { success: false, message: error.response?.data?.message || "Échec de la récupération des instructeurs pour le filtre." };
    }
};

export const getWishlistCourses = async (): Promise<{ success: boolean; wishlist?: CourseData[]; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/wishlist`);
        return { success: true, wishlist: response.data.wishlist as CourseData[] };
    } catch (error: any) {
        console.error("Erreur réseau lors de la récupération de la liste de souhaits:", error.response?.data || error.message);
        return { success: false, message: error.response?.data?.message || "Échec de la récupération de la liste de souhaits." };
    }
};

export const toggleWishlist = async (courseId: number, isAdding: boolean): Promise<{ success: boolean; message?: string }> => {
    const csrfResult = await getCsrfCookie();
    if (!csrfResult.success) {
        return { success: false, message: csrfResult.message || "Jeton CSRF manquant. Veuillez rafraîchir la page." };
    }

    const method = isAdding ? 'post' : 'delete';
    const url = isAdding ? `${API_URL}/api/wishlist` : `${API_URL}/api/wishlist/${courseId}`;
    const data = isAdding ? { course_id: courseId } : {};

    try {
        const response = await axios({
            method: method,
            url: url,
            headers: {
                'X-XSRF-TOKEN': (csrfResult as any).token || Cookies.get('XSRF-TOKEN'),
            },
            data: data,
        });

        return { success: true, message: response.data.message };
    } catch (error: any) {
        console.error("Erreur réseau lors de l'opération de la liste de souhaits:", error.response?.data || error.message);
        return { success: false, message: error.response?.data?.message || "Échec de l'opération de la liste de souhaits." };
    }
};

// ====================================================================================================
//                                           NOUVELLES FONCTIONS POUR LA PAGE LEÇON
// ====================================================================================================

/**
 * Récupère les données d'un cours et d'une leçon spécifiques par leurs slugs.
 * @param courseSlug Le slug du cours.
 * @param lessonSlug Le slug de la leçon.
 * @returns Un objet contenant les données du cours et de la leçon actuelle, ou une erreur.
 */
export const getLessonData = async (courseSlug: string, lessonSlug: string): Promise<{ success: boolean; course?: CourseData; currentLesson?: LessonData; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/courses/${courseSlug}/lessons/${lessonSlug}`);
        console.log("Réponse API getLessonData:", response.data); // Débogage
        return {
            success: true,
            course: response.data.course as CourseData,
            currentLesson: response.data.currentLesson as CourseData,
        };
    } catch (error: any) {
        console.error(`Erreur lors de la récupération de la leçon ${lessonSlug} du cours ${courseSlug}:`, error.response?.data || error.message);
        const message = error.response?.data?.message || "Une erreur est survenue lors de la récupération de la leçon.";
        return { success: false, message };
    }
};
    /**
     * Marque une leçon comme complétée par l'utilisateur.
     * @param lessonId L'ID de la leçon à marquer comme complétée.
     * @returns Un objet indiquant le succès de l'opération ou une erreur.
     */
    export const markLessonCompleted = async (lessonId: number): Promise<{ success: boolean; message?: string; all_completed?: boolean; certificate_url?: string;
}> => {
        // La fonction `getCsrfCookie` est déjà présente et utilisée ailleurs. C'est bien.
        const csrfResult = await getCsrfCookie();
        if (!csrfResult.success) {
            return { success: false, message: csrfResult.message || 'Échec de la récupération du jeton CSRF.' };
        }

        try {
            const response = await axios.post(`${API_URL}/api/lessons/${lessonId}/complete`, {});
            return { success: true, message: response.data.message };
        } catch (error: any) {
            console.error(`Erreur lors de la mise à jour de la leçon ${lessonId}:`, error.response?.data || error.message);
            const message = error.response?.data?.message || 'Une erreur est survenue lors de la mise à jour de la leçon.';
            return { success: false, message };
        }
    };

// ====================================================================================================
//                                   FONCTIONS DE PROGRESSION DE COURS
// ====================================================================================================

/**
 * Calcule la progression globale d'un cours pour l'étudiant en pourcentage.
 * @param course Le cours complet avec sections et leçons.
 * @returns Un objet contenant le nombre total de leçons, le nombre de leçons complétées, et le pourcentage.
 */
export const calculateCourseProgress = (course: CourseData) => {
    if (!course.sections || course.sections.length === 0) {
        return { completedLessons: 0, totalLessons: 0, progressPercent: 0 };
    }

    let totalLessons = 0;
    let completedLessons = 0;

    course.sections.forEach(section => {
        section.lessons.forEach(lesson => {
            totalLessons += 1;
            if (lesson.is_completed) completedLessons += 1;
        });
    });

    const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    return { completedLessons, totalLessons, progressPercent };
};

// ====================================================================================================
//                                   FONCTION DE TÉLÉCHARGEMENT DE CERTIFICAT
// ====================================================================================================

/**
 * Télécharge le certificat pour une inscription donnée.
 * @param enrollmentId L'ID de l'inscription (pivot.id dans CourseData).
 * @returns Un objet contenant le succès de l'opération, une URL temporaire du fichier ou un message d'erreur.
 */
export const downloadCertificate = async (
    enrollmentId: number
): Promise<{ success: boolean; url?: string; message?: string }> => {
    const csrfResult = await getCsrfCookie();
    if (!csrfResult.success) return { success: false, message: csrfResult.message };

    try {
        const response = await axios.get(`${API_URL}/api/certificate/${enrollmentId}/generate`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token') || ''}` },
        });
        
        if (response.data.success && response.data.download_url) {
            return { success: true, url: response.data.download_url };
        } else {
            return { success: false, message: response.data.message || 'Certificat non disponible.' };
        }
    } catch (error: any) {
        return { 
            success: false, 
            message: error.response?.data?.message || 'Erreur lors du téléchargement du certificat.' 
        };
    }
};




export const completeEnrollment = async (
    enrollmentId: number
    ): Promise<{ success: boolean; message?: string }> => {
        // 1. Vérifier et récupérer le CSRF cookie
        const csrfResult = await getCsrfCookie();
        if (!csrfResult.success) {
            return { 
                success: false, 
                message: csrfResult.message || 'Échec de la récupération du jeton CSRF pour la complétion.' 
            };
        }

        try {
            // 2. Appeler l’API Laravel pour compléter l’enrollment
            const response = await axios.post(
                `${API_URL}/api/user/enrollment/${enrollmentId}/complete`
            );

            return { 
                success: true, 
                message: response.data?.message || 'Inscription complétée avec succès.' 
            };
        } catch (error: any) {
            const message = error.response?.data?.message || 'Erreur lors de la complétion de l’inscription.';
            return { success: false, message };
        }
};

