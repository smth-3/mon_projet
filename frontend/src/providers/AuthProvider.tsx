// src/providers/AuthProvider.tsx
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { getCurrentUser, getCsrfCookie, login as apiLogin, register as apiRegister, logout as apiLogout, updateUserProfile as apiUpdateUserProfile, changeUserPassword as apiChangeUserPassword } from '../lib/auth';
import { toast } from 'react-toastify';

// Interface pour la structure de l'objet utilisateur
interface User {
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
    };
    instructor_profile?: {
        bio?: string;
        specialization?: string;
        qualifications?: string; // Nouveau champ
        phone_number?: string;
        address?: string;
        profile_picture_url?: string;
        hourly_rate?: number;
        is_approved?: boolean;
    };
    created_at?: string;
}

// Interfaces pour les données de mise à jour de profil et de mot de passe
interface UserProfileUpdateData {
    name?: string;
    email?: string;
    phone_number?: string;
    biography?: string; // Pour les étudiants
    skill_occupation?: string; // Pour les étudiants
    date_of_birth?: string; // Pour les étudiants
    address?: string;
    gender?: 'male' | 'female' | 'other';
    education_level?: string; // Pour les étudiants
    
    // Champs spécifiques à l'instructeur
    bio?: string;
    specialization?: string;
    qualifications?: string; // Nouveau champ

    profile_picture?: File | null;
}

interface UserPasswordChangeData {
    current_password: string;
    new_password: string;
    new_password_confirmation: string;
}

// Interface pour le contexte d'authentification
interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<{ success: boolean; user?: User; message?: string }>;
    register: (name: string, email: string, password: string, password_confirmation: string, user_type: 'student' | 'instructor') => Promise<{ success: boolean; user?: User; message?: string }>;
    logout: () => void;
    hasRole: (roleName: string) => boolean;
    updateProfile: (data: UserProfileUpdateData) => Promise<{ success: boolean; user?: User; message?: string }>;
    updatePassword: (data: UserPasswordChangeData) => Promise<{ success: boolean; message?: string }>;
    determineRedirectPath: (loggedInUser: User) => string;
}

// Création du contexte d'authentification
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Composant fournisseur d'authentification
export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    const isAuthenticated = !!user;

    // Détermine le chemin de tableau de bord par défaut en fonction des rôles
    const determineRedirectPath = useCallback((loggedInUser: User): string => {
        if (loggedInUser.roles?.some(role => role.name === 'super_admin' || role.name === 'admin')) {
            return 'http://localhost:8000/admin/dashboard';
        }
        if (loggedInUser.roles?.some(role => role.name === 'instructor')) {
            return '/instructor-dashboard';
        }
        return '/student-dashboard';
    }, []);

    // Vérifie si l'utilisateur a un rôle spécifique
    const hasRole = useCallback((roleName: string): boolean => {
        return !!user?.roles?.some(role => role.name === roleName);
    }, [user]);

    // EFFET 1: Initialisation de l'état d'authentification au montage du composant
    useEffect(() => {
        const initializeAuth = async () => {
            setIsLoading(true);
            const csrfResult = await getCsrfCookie();
            if (!csrfResult.success) {
                // console.warn('Échec de la récupération du cookie CSRF lors de l\'initialisation.');
            }
            const storedUser = getCurrentUser();
            if (storedUser) {
                setUser(storedUser);
            } else {
                setUser(null);
            }
            setIsLoading(false);
        };
        initializeAuth();
    }, []);

    // EFFET 2: Gestion des redirections pour les pages d'authentification
    useEffect(() => {
        if (isLoading) {
            return;
        }

        const authPages = ['/login', '/register', '/forgot-password'];
        const isAuthPage = authPages.includes(pathname);

        if (isAuthenticated && user && isAuthPage) {
            toast.info("Vous êtes déjà connecté.");
            router.replace(determineRedirectPath(user));
            return;
        }
    }, [user, isLoading, pathname, router, isAuthenticated, determineRedirectPath]);


    const login = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            const result = await apiLogin(email, password);
            if (result.success && result.user) {
                setUser(result.user as User);
                toast.success("Connexion réussie !");
                router.replace(determineRedirectPath(result.user));
                return { success: true, user: result.user };
            } else {
                toast.error(result.message || "Échec de la connexion.");
                return { success: false, message: result.message };
            }
        } catch (error) {
            toast.error("Une erreur est survenue lors de la connexion.");
            return { success: false, message: "Erreur inattendue." };
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (name: string, email: string, password: string, password_confirmation: string, user_type: 'student' | 'instructor') => {
        setIsLoading(true);
        try {
            const result = await apiRegister(name, email, password, password_confirmation, user_type);
            if (result.success && result.user) {
                setUser(result.user as User);
                toast.success("Inscription réussie !");
                router.replace(determineRedirectPath(result.user));
                return { success: true, user: result.user };
            } else {
                toast.error(result.message || "Échec de l'inscription.");
                return { success: false, message: result.message };
            }
        } catch (error) {
            toast.error("Une erreur est survenue lors de l'inscription.");
            return { success: false, message: "Erreur inattendue." };
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        setIsLoading(true);
        try {
            await apiLogout();
            setUser(null);
            toast.info("Vous avez été déconnecté.");
            router.push('/login');
        } catch (error) {
            toast.error("Une erreur est survenue lors de la déconnexion.");
        } finally {
            setIsLoading(false);
        }
    };

    const updateProfile = async (data: UserProfileUpdateData) => {
        setIsLoading(true);
        try {
            const result = await apiUpdateUserProfile(data);
            if (result.success && result.user) {
                setUser(result.user as User);
                toast.success(result.message || "Profil mis à jour avec succès !");
                return { success: true, user: result.user };
            } else {
                toast.error(result.message || "Échec de la mise à jour du profil.");
                return { success: false, message: result.message };
            }
        } catch (error) {
            toast.error("Une erreur inattendue est survenue lors de la mise à jour du profil.");
            return { success: false, message: "Erreur inattendue." };
        } finally {
            setIsLoading(false);
        }
    };

    const updatePassword = async (data: UserPasswordChangeData) => {
        setIsLoading(true);
        try {
            const result = await apiChangeUserPassword(data);
            if (result.success) {
                toast.success(result.message || "Mot de passe mis à jour avec succès !");
                return { success: true };
            } else {
                toast.error(result.message || "Échec de la mise à jour du mot de passe.");
                return { success: false, message: result.message };
            }
        } catch (error) {
            toast.error("Une erreur inattendue est survenue lors de la mise à jour du mot de passe.");
            return { success: false, message: "Erreur inattendue." };
        } finally {
            setIsLoading(false);
        }
    };

    const contextValue = {
        user,
        isAuthenticated,
        isLoading,
        login,
        register,
        logout,
        hasRole,
        updateProfile,
        updatePassword,
        determineRedirectPath,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth doit être utilisé au sein d\'un AuthProvider');
    }
    return context;
};
