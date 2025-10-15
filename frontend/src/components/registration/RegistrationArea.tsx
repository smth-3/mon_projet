'use client';

import RegistrationForm from "@/forms/RegistrationForm";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";

import icon from "@/assets/img/icons/google.svg";

interface RegistrationAreaProps {
    onRegister: (name: string, email: string, password: string, password_confirmation: string, user_type: 'student' | 'instructor') => void;
    message?: string;
}

const RegistrationArea = ({ onRegister, message }: RegistrationAreaProps) => {
    const { t } = useTranslation("common");

    return (
        <section className="singUp-area section-py-120">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-6 col-lg-8">
                        <div className="singUp-wrap">
                            <h2 className="title">{t("registrationArea.title")}</h2>
                            <p>{t("registrationArea.subtitle")}</p>
                            {message && <p className="text-success">{message}</p>}
                            <div className="account__social">
                                <Link href="#" className="account__social-btn">
                                    <Image src={icon} alt={t("registrationArea.googleIconAlt")} />
                                    {t("registrationArea.continueWithGoogle")}
                                </Link>
                            </div>
                            <div className="account__divider">
                                <span>{t("registrationArea.orDivider")}</span>
                            </div>
                            <RegistrationForm onRegister={onRegister} />
                            <div className="account__switch">
                                <p>{t("registrationArea.alreadyHaveAccount")} <Link href="/login">{t("registrationArea.loginLink")}</Link></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RegistrationArea;