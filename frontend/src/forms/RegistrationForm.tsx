// src/forms/RegistrationForm.tsx
'use client';

import React from 'react';
import { toast } from 'react-toastify';
import * as yup from "yup";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import BtnArrow from "@/svg/BtnArrow";
// import Link from "next/link";
import { useTranslation } from "react-i18next"; // Importe useTranslation

import { useAuth } from '../providers/AuthProvider'; // Chemin d'import de useAuth

// Définition des types pour les données du formulaire
interface FormData {
    fname: string; // Champ du template
    lname: string; // Champ du template
    email: string;
    password: string;
    cpassword: string; // Champ du template pour confirmation de mot de passe
    user_type: 'student' | 'instructor'; // Ajout du champ pour le type d'utilisateur
}

const RegistrationForm = () => {
    const { t } = useTranslation("common"); // Initialise useTranslation
    // Renomme 'register' de useAuth en 'authRegister' pour éviter les conflits avec react-hook-form
    const { register: authRegister, isLoading } = useAuth(); 

    // Définition du schéma de validation avec yup
    const schema = yup
        .object({
            fname: yup.string()
                .required(t("registrationForm.firstNameRequired")) // Nouvelle clé
                .label(t("registrationForm.firstNameLabel")), // Nouvelle clé
            lname: yup.string()
                .required(t("registrationForm.lastNameRequired")) // Nouvelle clé
                .label(t("registrationForm.lastNameLabel")), // Nouvelle clé
            email: yup.string()
                .required(t("registrationForm.emailRequired"))
                .email(t("registrationForm.emailInvalid"))
                .label(t("registrationForm.emailLabel")),
            password: yup.string()
                .required(t("registrationForm.passwordRequired"))
                .min(8, t("registrationForm.passwordMin")) // Ajout de la minLength
                .label(t("registrationForm.passwordLabel")),
            cpassword: yup.string()
                .required(t("registrationForm.passwordConfirmationRequired"))
                .oneOf([yup.ref('password')], t("registrationForm.passwordConfirmed"))
                .label(t("registrationForm.passwordConfirmationLabel")),
            user_type: yup.string() // Validation pour le type d'utilisateur
                .oneOf(['student', 'instructor'], t("registrationForm.userTypeInvalid"))
                .required(t("registrationForm.userTypeRequired"))
                .label(t("registrationForm.userTypeLabel")),
        })
        .required();

    // Initialisation de react-hook-form avec le schéma de validation
    const {
        register, 
        handleSubmit, 
        reset, 
        formState: { errors }, 
    } = useForm<FormData>({ 
        resolver: yupResolver(schema),
        defaultValues: { // Valeurs par défaut pour les champs
            user_type: 'student' // Par défaut, l'inscription est pour un étudiant
        }
    });

    // Fonction appelée lors de la soumission du formulaire
    const onSubmit: SubmitHandler<FormData> = async (data) => {
        // Combiner fname et lname en un seul champ 'name' pour le backend
        const fullName = `${data.fname} ${data.lname}`;
        console.log("Tentative d'inscription avec:", fullName, data.email, "Type:", data.user_type);
        
        // Appel de la fonction d'inscription de AuthProvider
        // Note: Le backend s'attend à 'name', 'email', 'password', 'password_confirmation', 'user_type'
        const result = await authRegister(fullName, data.email, data.password, data.cpassword, data.user_type);

        if (result.success) {
            toast.success(t('registrationForm.registrationSuccess'), { position: 'top-center' });
            reset(); // Réinitialise le formulaire après succès
            console.log("Inscription réussie ! Redirection gérée par AuthProvider.");
        } else {
            // Affiche le message d'erreur retourné par l'API ou un message générique
            const errorMessage = result.message || t('registrationForm.registrationFailed');
            toast.error(errorMessage, { position: 'top-center' });
            console.error("Échec de l'inscription:", errorMessage);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="account__form">
            <div className="row gutter-20">
                <div className="col-md-6">
                    <div className="form-grp">
                        <label htmlFor="fast-name">{t("registrationForm.firstNameLabel")}</label>
                        <input type="text" {...register("fname")} id="fast-name" placeholder={t("registrationForm.firstNamePlaceholder")} />
                        {errors.fname && <p className="form_error">{errors.fname.message}</p>}
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-grp">
                        <label htmlFor="last-name">{t("registrationForm.lastNameLabel")}</label>
                        <input type="text" {...register("lname")} id="last-name" placeholder={t("registrationForm.lastNamePlaceholder")} />
                        {errors.lname && <p className="form_error">{errors.lname.message}</p>}
                    </div>
                </div>
            </div>
            <div className="form-grp">
                <label htmlFor="email">{t("registrationForm.emailLabel")}</label>
                <input type="email" {...register("email")} id="email" placeholder={t("registrationForm.emailPlaceholder")} />
                {errors.email && <p className="form_error">{errors.email.message}</p>}
            </div>
            <div className="form-grp">
                <label htmlFor="password">{t("registrationForm.passwordLabel")}</label>
                <input type="password" {...register("password")} id="password" placeholder={t("registrationForm.passwordPlaceholder")} />
                {errors.password && <p className="form_error">{errors.password.message}</p>}
            </div>
            <div className="form-grp">
                <label htmlFor="confirm-password">{t("registrationForm.passwordConfirmationLabel")}</label>
                <input type="password" {...register("cpassword")} id="confirm-password" placeholder={t("registrationForm.passwordConfirmationPlaceholder")} />
                {errors.cpassword && <p className="form_error">{errors.cpassword.message}</p>}
            </div>


            <button type="submit" className="btn btn-two arrow-btn" disabled={isLoading}>
                {isLoading ? t('registrationForm.registerLoading') : t("registrationForm.registerButton")}
                    <BtnArrow />
                </button>
                
            </form>
        )
}

export default RegistrationForm;
