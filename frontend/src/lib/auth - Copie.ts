// src/lib/auth.ts
import axios from 'axios';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode';

axios.defaults.withCredentials = true;

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const API_URL = API_BASE_URL;

if (!API_URL) {
    console.error('Erreur de configuration: NEXT_PUBLIC_API_URL n\'est pas défini dans votre fichier .env.local.');
}

axios.interceptors.request.use(config => {
    const xsrfToken = Cookies.get('XSRF-TOKEN');
    if (xsrfToken && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(config.method?.toUpperCase() || '') && !config.headers?.['X-XSRF-TOKEN']) {
        config.headers = {
            ...config.headers,
            'X-XSRF-TOKEN': xsrfToken,
        };
    }

    if (typeof window !== 'undefined') {
        const currentLang = localStorage.getItem('NEXT_LOCALE') || 'fr';
        config.headers['Accept-Language'] = currentLang;
    }
    
    return config;
}, error => {
    return Promise.reject(error);
});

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
//                                     INTERFACES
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
    media_url: string | null; 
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
    video_url: string | null; 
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
        user_id: number;
        course_id: number;
        enrollment_date?: string;
        completion_date?: string | null;
        status?: 'in_progress' | 'completed' | 'dropped';
    };
    [key: string]: any;
}


// ====================================================================================================
//                                     FONCTIONS UTILITAIRES POUR LA TRADUCTION
// ====================================================================================================

export const getTranslatedField = (
    item: Record<string, any>,
    fieldName: string,
    currentLang: string,
    fallbackLang: string = 'fr',
    defaultValue: string = ''
): string => {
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
//                                     FONCTIONS D'AUTHENTIFICATION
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

export const register = async (name: string, email: string, password: string, password_confirmation: string, user_type: 'student' | 'instructor'): Promise<{ success: boolean; user?: User; message?: string }> => {
    const csrfResult = await getCsrfCookie();
    if (!csrfResult.success) { 
        return { success: false, message: csrfResult.message || 'Échec de la récupération du jeton CSRF pour l\'inscription.' }; 
    }
    try {
        const response = await axios.post(`${API_URL}/auth-spa/register`, { name, email, password, password_confirmation, user_type });
        const { user } = response.data;
        localStorage.setItem('user', JSON.stringify(user));
        return { success: true, user: user as User };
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
//                                     FONCTIONS API POUR COURS, INSTRUCTEURS, ETC.
// ====================================================================================================

export const getEnrolledCourses = async (): Promise<{ success: boolean; courses?: CourseData[]; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/user/enrolled-courses`);
        return { success: true, courses: response.data.enrolled_courses as CourseData[] || response.data.courses as CourseData[] };
    } catch (error: any) {
        const message = error.response?.data?.message || 'Une erreur est survenue lors de la récupération des cours inscrits.';
        return { success: false, message };
    }
};

export const getCourseDetails = async (identifier: string): Promise<{ success: boolean; course?: CourseData; message?: string; isEnrolled?: boolean; enrollmentStatus?: string | null }> => {
    try {
        const response = await axios.get(`${API_URL}/api/courses/${identifier}`);
        return {
            success: true,
            course: response.data.course as CourseData,
            isEnrolled: response.data.is_enrolled,
            enrollmentStatus: response.data.enrollment_status,
        };
    } catch (error: any) {
        const message = error.response?.data?.message || 'Cours non trouvé ou une erreur est survenue.';
        return { success: false, message };
    }
};

export const getCategories = async (): Promise<{ success: boolean; categories?: CategoryData[]; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/categories`);
        return { success: true, categories: response.data.categories as CategoryData[] };
    } catch (error: any) {
        const message = error.response?.data?.message || 'Une erreur est survenue lors de la récupération des catégories.';
        return { success: false, message };
    }
};

export const markLessonCompleted = async (lessonId: number): Promise<{ success: boolean; message?: string }> => {
    const csrfResult = await getCsrfCookie();
    if (!csrfResult.success) {
        return { success: false, message: csrfResult.message || 'Échec de la récupération du jeton CSRF.' };
    }

    try {
        const response = await axios.post(`${API_URL}/api/lessons/${lessonId}/complete`, {});
        return { success: true, message: response.data.message };
    } catch (error: any) {
        const message = error.response?.data?.message || 'Une erreur est survenue lors de la mise à jour de la leçon.';
        return { success: false, message };
    }
};

export const getHomepageInstructors = async (): Promise<{ success: boolean; instructors?: HomePageInstructorData[]; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/instructors-home`);
        if (response.data && response.data.instructors) {
            return { success: true, instructors: response.data.instructors as HomePageInstructorData[] };
        } else {
            return { success: false, message: "Données instructeurs manquantes ou format inattendu." };
        }
    } catch (error: any) {
        console.error("Erreur réseau lors de la récupération des instructeurs pour la page d'accueil:", error);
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
        console.error("Erreur lors de la récupération des cours:", error);
        return { success: false, message: error.response?.data?.message || "Échec de la récupération des cours." };
    }
};

export const getAllInstructorsForFilter = async (): Promise<{ success: boolean; instructors?: FilterInstructorData[]; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/instructors`);
        return { success: true, instructors: response.data.instructors as FilterInstructorData[] };
    } catch (error: any) {
        console.error("Erreur lors de la récupération des instructeurs pour le filtre:", error);
        return { success: false, message: error.response?.data?.message || "Échec de la récupération des instructeurs pour le filtre." };
    }
};

export const getWishlistCourses = async (): Promise<{ success: boolean; wishlist?: CourseData[]; message?: string }> => {
    try {
        const response = await axios.get(`${API_URL}/api/wishlist`);
        return { success: true, wishlist: response.data.wishlist as CourseData[] };
    } catch (error: any) {
        console.error("Erreur réseau lors de la récupération de la liste de souhaits:", error);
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
        console.error("Erreur réseau lors de l'opération de la liste de souhaits:", error);
        return { success: false, message: error.response?.data?.message || "Échec de l'opération de la liste de souhaits." };
    }
};
