"use client"
import { toast } from 'react-toastify';
import BtnArrow from "@/svg/BtnArrow";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import emailjs from '@emailjs/browser';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next'; // Importez useTranslation

interface FormData {
    user_name: string;
    user_email: string;
    web: string;
    message: string;
}

const ContactForm = () => {
    const { t } = useTranslation("common"); // Initialisez useTranslation

    // Mettez à jour le schéma Yup pour utiliser les clés de traduction pour les libellés
    const schema = yup
        .object({
            user_name: yup.string().required().label(t("contactForm.nameLabel")),
            user_email: yup.string().required().email().label(t("contactForm.emailLabel")),
            web: yup.string().required().label(t("contactForm.websiteLabel")),
            message: yup.string().required().label(t("contactForm.messageLabel")),
        })
        .required();

    const { register, handleSubmit, reset, formState: { errors }, } = useForm<FormData>({ resolver: yupResolver(schema), });

    const form = useRef<HTMLFormElement>(null);

    const sendEmail = (data: FormData) => {
        if (form.current) {
            emailjs.sendForm('themegenix', 'template_hdr7ic6', form.current, 'QOBCxT0bzNKEs-CwW')
                .then((result) => {
                    // Utilisez la clé de traduction pour le message de succès
                    const notify = () => toast(t('contactForm.successMessage'), { position: 'top-center' });
                    notify();
                    reset();
                    console.log(result.text);
                }, (error) => {
                    console.log(error.text);
                });
        } else {
            console.error("Form reference is null");
        }
    };

    return (
        <form ref={form} onSubmit={handleSubmit(sendEmail)} id="contact-form">
            <div className="form-grp">
                {/* Utilisez la clé de traduction pour le placeholder du commentaire */}
                <textarea {...register("message")} placeholder={t("contactForm.commentPlaceholder")} required></textarea>
                <p className="form_error">{errors.message?.message}</p>
            </div>
            <div className="row">
                <div className="col-md-4">
                    <div className="form-grp">
                        {/* Utilisez la clé de traduction pour le placeholder du nom */}
                        <input {...register("user_name")} type="text" placeholder={t("contactForm.namePlaceholder")} required />
                        <p className="form_error">{errors.user_name?.message}</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="form-grp">
                        {/* Utilisez la clé de traduction pour le placeholder de l'e-mail */}
                        <input {...register("user_email")} type="email" placeholder={t("contactForm.emailPlaceholder")} required />
                        <p className="form_error">{errors.user_email?.message}</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="form-grp">
                        {/* Utilisez la clé de traduction pour le placeholder du site web */}
                        <input {...register("web")} type="url" placeholder={t("contactForm.websitePlaceholder")} required />
                        <p className="form_error">{errors.web?.message}</p>
                    </div>
                </div>
            </div>
            <button type="submit" className="btn btn-two arrow-btn">
                {/* Utilisez la clé de traduction pour le texte du bouton d'envoi */}
                {t("contactForm.submitButton")} <BtnArrow />
            </button>
        </form>
    );
};

export default ContactForm;