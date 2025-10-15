'use client';

import Registration from "@/components/registration";
import Wrapper from "@/layouts/Wrapper";
import { useAuth } from '@/providers/AuthProvider';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import LoadingScreen from '@/components/LoadingScreen/LoadingScreen';
import { toast } from 'react-toastify'; // Assure-toi d'avoir react-toastify installé

const RegistrationPage = () => {
    const { isAuthenticated, isLoading, user } = useAuth();
    const router = useRouter();
    const [registrationMessage, setRegistrationMessage] = useState<string | null>(null);

    useEffect(() => {
        if (!isLoading && isAuthenticated && user) {
            router.replace('/'); // Redirection si déjà authentifié et vérifié
        }
    }, [isAuthenticated, isLoading, user, router]);

    const handleRegistration = async (name: string, email: string, password: string, password_confirmation: string, user_type: 'student' | 'instructor') => {
        const result = await register(name, email, password, password_confirmation, user_type);
        if (result.success) {
            if (result.requires_verification) {
                setRegistrationMessage('Inscription réussie ! Vérifiez votre email pour activer votre compte.');
                toast.success('Un email de vérification a été envoyé.');
            } else {
                router.push('/');
            }
        } else {
            toast.error(result.message || 'Erreur lors de l\'inscription.');
        }
    };

    if (isLoading || (isAuthenticated && user)) {
        return <LoadingScreen />;
    }

    return (
        <Wrapper>
            <Registration onRegister={handleRegistration} message={registrationMessage} />
        </Wrapper>
    );
};

export default RegistrationPage;