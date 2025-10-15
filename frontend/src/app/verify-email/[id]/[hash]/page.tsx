'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { verifyEmail } from '@/lib/auth';
import { toast } from 'react-toastify'; // Assure-toi d'avoir react-toastify

export default function VerifyEmailPage({ params }: { params: { id: string; hash: string } }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { id, hash } = params;
    const [message, setMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const queryMessage = searchParams.get('message');
        if (queryMessage) {
            setMessage(queryMessage);
            setIsLoading(false);
            return;
        }

        if (id && hash) {
            verifyEmail(id, hash).then((result) => {
                setMessage(result.message);
                setIsLoading(false);
                if (result.success) {
                    toast.success(result.message || 'Email vérifié avec succès.');
                    setTimeout(() => router.push('/login'), 2000);
                } else {
                    toast.error(result.message || 'Erreur lors de la vérification.');
                }
            }).catch(() => {
                setMessage('Une erreur est survenue.');
                setIsLoading(false);
                toast.error('Une erreur est survenue.');
            });
        } else {
            setMessage('Paramètres de vérification invalides.');
            setIsLoading(false);
            toast.error('Paramètres invalides.');
        }
    }, [id, hash, router, searchParams]);

    if (isLoading) return <div>Vérification en cours...</div>;

    return (
        <div>
            <h1>Vérification de l'email</h1>
            <p>{message}</p>
        </div>
    );
}