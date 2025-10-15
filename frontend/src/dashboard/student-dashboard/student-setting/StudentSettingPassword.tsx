// src/dashboard/student-dashboard/student-setting/StudentSettingPassword.tsx
"use client";
import { useState } from "react";
import { useAuth } from "@/providers/AuthProvider"; // MODIFICATION: Importe useAuth
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const StudentSettingPassword = () => {
    const { t } = useTranslation("common");
    const { updatePassword, isLoading: isAuthLoading } = useAuth(); // MODIFICATION: Ajout de updatePassword et renommage de isLoading
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [reTypeNewPassword, setReTypeNewPassword] = useState("");
    const [isUpdating, setIsUpdating] = useState(false); // NOUVEAU: État de chargement spécifique au formulaire

    /**
     * Gère la soumission du formulaire de changement de mot de passe.
     * Appelle la fonction updatePassword du contexte d'authentification.
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUpdating(true); // Démarre le chargement

        // Validation basique
        if (!currentPassword || !newPassword || !reTypeNewPassword) {
            toast.error(t("settings.password.fillAllFields"));
            setIsUpdating(false);
            return;
        }
        if (newPassword !== reTypeNewPassword) {
            toast.error(t("settings.password.newPasswordMismatch"));
            setIsUpdating(false);
            return;
        }
        if (newPassword.length < 8) { // Exemple de règle de mot de passe
            toast.error(t("settings.password.newPasswordTooShort"));
            setIsUpdating(false);
            return;
        }
        if (currentPassword === newPassword) {
            toast.error(t("settings.password.sameAsCurrent")); // "Le nouveau mot de passe ne peut pas être identique au mot de passe actuel."
            setIsUpdating(false);
            return;
        }


        const dataToUpdate = {
            current_password: currentPassword,
            new_password: newPassword,
            new_password_confirmation: reTypeNewPassword,
        };

        const result = await updatePassword(dataToUpdate); // Appel à la fonction de mise à jour du contexte Auth

        if (result.success) {
            // L'état de l'utilisateur n'est pas réinitialisé ici, mais les champs sont effacés
            setCurrentPassword("");
            setNewPassword("");
            setReTypeNewPassword("");
            // La toast de succès est affichée par AuthProvider
        } else {
            // La toast d'erreur est affichée par AuthProvider
        }
        setIsUpdating(false); // Arrête le chargement
    };

    return (
        <div className="instructor__profile-form-wrap">
            <form onSubmit={handleSubmit} className="instructor__profile-form">
                <div className="form-grp">
                    <label htmlFor="currentpassword">{t("settings.password.currentPasswordLabel")}</label>
                    <input
                        id="currentpassword"
                        type="password"
                        placeholder={t("settings.password.currentPasswordPlaceholder")}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        disabled={isUpdating || isAuthLoading} // Désactiver pendant les mises à jour
                    />
                </div>
                <div className="form-grp">
                    <label htmlFor="newpassword">{t("settings.password.newPasswordLabel")}</label>
                    <input
                        id="newpassword"
                        type="password"
                        placeholder={t("settings.password.newPasswordPlaceholder")}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        disabled={isUpdating || isAuthLoading}
                    />
                </div>
                <div className="form-grp">
                    <label htmlFor="repassword">{t("settings.password.retypeNewPasswordLabel")}</label>
                    <input
                        id="repassword"
                        type="password"
                        placeholder={t("settings.password.retypeNewPasswordPlaceholder")}
                        value={reTypeNewPassword}
                        onChange={(e) => setReTypeNewPassword(e.target.value)}
                        disabled={isUpdating || isAuthLoading}
                    />
                </div>
                <div className="submit-btn mt-25">
                    <button type="submit" className="btn" disabled={isUpdating || isAuthLoading}>
                        {isUpdating ? t("settings.password.updating") : t("settings.password.updateButton")}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default StudentSettingPassword;
