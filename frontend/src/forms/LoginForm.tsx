// src/forms/LoginForm.tsx
'use client'; 

import React from 'react';
// import { toast } from 'react-toastify'; 
import * as yup from "yup"; 
import { useForm } from "react-hook-form"; 
import { yupResolver } from '@hookform/resolvers/yup'; 
import BtnArrow from "@/svg/BtnArrow"; 
import Link from "next/link"; 
import { useTranslation } from "react-i18next"; 

import { useAuth } from '../providers/AuthProvider'; 

interface FormData {
    email: string;
    password: string;
}

const LoginForm = () => {
    // const router = useRouter(); // Plus besoin de useRouter ici
    const { t } = useTranslation("common");
    const { login, isLoading } = useAuth(); // hasRole n'est pas utilisé ici

    const schema = yup
        .object({
            email: yup.string()
                .required(t("loginForm.emailRequired")) 
                .email(t("loginForm.emailInvalid"))      
                .label(t("loginForm.emailLabel")),       
            password: yup.string()
                .required(t("loginForm.passwordRequired")) 
                .label(t("loginForm.passwordLabel")),      
        })
        .required(); 

    const {
        register, 
        handleSubmit, 
        reset, 
        setError, 
        formState: { errors }, 
    } = useForm<FormData>({ resolver: yupResolver(schema) });

    const onSubmit = async (data: FormData) => { // Type de data fixé
        setError('email', { type: 'manual', message: '' });
        setError('password', { type: 'manual', message: '' });

        console.log("Tentative de connexion avec:", data.email); 
        const result = await login(data.email, data.password);
        
        if (result.success) {
            // toast.success(t('loginForm.loginSuccess'), { position: 'top-center' });
            reset(); 
            // La redirection est maintenant entièrement gérée par AuthProvider.tsx
        } else {
            const errorMessage = result.message || t('loginForm.loginFailed');
            // toast.error(errorMessage, { position: 'top-center' });
            console.error("Échec de la connexion:", errorMessage); 
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="account__form">
            <div className="form-grp">
                <label htmlFor="email">{t("loginForm.emailLabel")}</label>
                <input
                    id="email"
                    {...register("email")}
                    type="text"
                    placeholder={t("loginForm.emailPlaceholder")}
                    aria-invalid={errors.email ? "true" : "false"}
                />
                {errors.email && <p className="form_error">{errors.email.message}</p>}
            </div>

            <div className="form-grp">
                <label htmlFor="password">{t("loginForm.passwordLabel")}</label>
                <input
                    id="password"
                    {...register("password")}
                    type="password"
                    placeholder={t("loginForm.passwordPlaceholder")}
                    aria-invalid={errors.password ? "true" : "false"}
                />
                {errors.password && <p className="form_error">{errors.password.message}</p>}
            </div>

            <div className="account__check">
                <div className="account__check-remember">
                    <input type="checkbox" className="form-check-input" value="" id="terms-check" />
                    <label htmlFor="terms-check" className="form-check-label">{t("loginForm.rememberMe")}</label>
                </div>
                <div className="account__check-forgot">
                    <Link href="/forgot-password">{t("loginForm.forgotPassword")}</Link>
                </div>
            </div>

            <button type="submit" className="btn btn-two arrow-btn" disabled={isLoading}>
                {isLoading ? t('loginForm.signInLoading') : t("loginForm.signInButton")}
                <BtnArrow />
            </button>
        </form>
    )
}

export default LoginForm;
