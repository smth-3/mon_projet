'use client'
import React from 'react';
import { toast } from 'react-toastify';
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import BtnArrow from "@/svg/BtnArrow";
import { useTranslation } from 'react-i18next'; // Importez useTranslation

interface FormData {
    name: string;
    email: string;
    phone: number;
    topic: string;
    message: string;
}

const InstructorForm = () => {
    const { t } = useTranslation("common"); // Initialisez useTranslation

    // Mettez à jour le schéma Yup pour utiliser les clés de traduction pour les libellés et les messages d'erreur
    const schema = yup
        .object({
            name: yup.string().required().label(t("instructorForm.nameLabel")),
            email: yup.string().required().email().label(t("instructorForm.emailLabel")),
            phone: yup.number()
                .transform((originalValue, originalObject) => {
                    // Convert empty string to NaN
                    return originalObject && originalObject.phone === '' ? NaN : originalValue;
                })
                .typeError(t('instructorForm.phoneTypeError')) // Utilisez la clé de traduction pour le message d'erreur de type
                .required(t('instructorForm.phoneRequiredError')), // Utilisez la clé de traduction pour le message d'erreur requis
            topic: yup.string().required().label(t("instructorForm.topicLabel")),
            message: yup.string().required().label(t("instructorForm.messageLabel")),
        })
        .required();

    const { register, handleSubmit, reset, formState: { errors }, } = useForm<FormData>({ resolver: yupResolver(schema), });

    const onSubmit = () => {
        // Utilisez la clé de traduction pour le message de succès
        const notify = () => toast(t('instructorForm.successMessage'), { position: 'top-center' });
        notify();
        reset();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-grp">
                {/* Utilisez la clé de traduction pour le placeholder du nom */}
                <input type="text" {...register("name")} placeholder={t("instructorForm.namePlaceholder")} />
                <p className="form_error">{errors.name?.message}</p>
            </div>
            <div className="form-grp">
                {/* Utilisez la clé de traduction pour le placeholder de l'e-mail */}
                <input type="email" {...register("email")} placeholder={t("instructorForm.emailPlaceholder")} />
                <p className="form_error">{errors.email?.message}</p>
            </div>
            <div className="form-grp">
                {/* Utilisez la clé de traduction pour le placeholder du sujet */}
                <input type="text" {...register("topic")} placeholder={t("instructorForm.topicPlaceholder")} />
                <p className="form_error">{errors.topic?.message}</p>
            </div>
            <div className="form-grp">
                {/* Utilisez la clé de traduction pour le placeholder du téléphone */}
                <input type="number" {...register("phone")} placeholder={t("instructorForm.phonePlaceholder")} />
                <p className="form_error">{errors.phone?.message}</p>
            </div>
            <div className="form-grp">
                {/* Utilisez la clé de traduction pour le placeholder du message */}
                <textarea {...register("message")} placeholder={t("instructorForm.messagePlaceholder")}></textarea>
                <p className="form_error">{errors.message?.message}</p>
            </div>
            <button type="submit" className="btn arrow-btn">
                {/* Utilisez la clé de traduction pour le texte du bouton d'envoi */}
                {t("instructorForm.submitButton")} <BtnArrow />
            </button>
        </form>
    );
};

export default InstructorForm;