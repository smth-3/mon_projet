"use client";
import Image from "next/image";
import { useState, useEffect, useRef, ChangeEvent } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

// Importez l'image d'avatar par défaut unique
import defaultAvatar from "/public/assets/img/profil_student/avatar_female.png"; // Utilisez le même avatar par défaut que pour les étudiants
import instructor_cover_bg from "@/assets/img/bg/instructor_dashboard_bg.jpg"; // Couverture spécifique à l'instructeur

const InstructorSettingProfile = () => {
    const { user, isLoading, isAuthenticated, updateProfile } = useAuth();
    const { t } = useTranslation("common");

    // États pour les champs de l'instructeur
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [address, setAddress] = useState("");
    const [bio, setBiography] = useState(""); // Correspond à 'bio' dans le backend
    const [specialization, setSpecialization] = useState(""); // Correspond à 'skill_occupation' dans le frontend étudiant
    const [qualifications, setQualifications] = useState(""); // Nouveau champ spécifique à l'instructeur

    // Photo de profil
    const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);
    const [selectedProfileFile, setSelectedProfileFile] = useState<File | null>(null);
    const profileFileInputRef = useRef<HTMLInputElement>(null);

    const [isUpdating, setIsUpdating] = useState(false);

    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    // URL complète de la photo backend (si existante) pour l'instructeur
    const instructorProfilePictureUrl = user?.instructor_profile?.profile_picture_url
        ? `${backendUrl}${user.instructor_profile.profile_picture_url}`
        : null;

    // Fonction pour obtenir l'URL de l'avatar par défaut unique
    const getSingleDefaultAvatarSrc = () => {
        return defaultAvatar.src;
    };

    // Pré-remplir le formulaire
    useEffect(() => {
        if (user && isAuthenticated) {
            setName(user.name || "");
            setEmail(user.email || "");

            const instructorProfile = user.instructor_profile;
            if (instructorProfile) {
                setPhoneNumber(instructorProfile.phone_number || "");
                setAddress(instructorProfile.address || "");
                setBiography(instructorProfile.bio || ""); // 'bio' du backend
                setSpecialization(instructorProfile.specialization || ""); // 'specialization' du backend
                setQualifications(instructorProfile.qualifications || ""); // 'qualifications' du backend

                // Définir l'aperçu de l'image de profil en utilisant l'URL complète
                setProfileImagePreview(instructorProfilePictureUrl);
            } else {
                setProfileImagePreview(getSingleDefaultAvatarSrc());
            }
        }
    }, [user, isAuthenticated, instructorProfilePictureUrl]); // Ajoutez instructorProfilePictureUrl aux dépendances

    // Gestion changement photo
    const handleProfileImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedProfileFile(file);
            const reader = new FileReader();
            reader.onload = (event) => {
                setProfileImagePreview(event.target?.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setSelectedProfileFile(null);
            // Revert to existing backend image if selection is cleared
            setProfileImagePreview(instructorProfilePictureUrl);
        }
    };

    // Déclencher input file
    const triggerProfileFileInput = () => {
        profileFileInputRef.current?.click();
    };

    // Soumission formulaire
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsUpdating(true);

        const dataToUpdate = {
            name,
            phone_number: phoneNumber,
            address,
            bio, // Sera mappé à 'bio' dans le backend
            specialization, // Sera mappé à 'specialization' dans le backend
            qualifications, // Nouveau champ pour l'instructeur
            profile_picture: selectedProfileFile,
        };

        const result = await updateProfile(dataToUpdate);

        if (result.success) {
            setSelectedProfileFile(null);
        }
        setIsUpdating(false);
    };

    if (isLoading) {
        return (
            <div className="instructor__profile-form-wrap text-center py-5">
                <p>{t("dashboard.loadingUserData")}</p>
            </div>
        );
    }

    return (
        <>
            {/* Couverture */}
            <div className="instructor__cover-bg" style={{ backgroundImage: `url(${instructor_cover_bg.src})` }}>
                <div className="instructor__cover-info">
                    <div className="instructor__cover-info-left">
                        <div className="thumb" onClick={triggerProfileFileInput} style={{ cursor: "pointer" }}>
                            <Image
                                src={
                                    profileImagePreview
                                    || instructorProfilePictureUrl
                                    || getSingleDefaultAvatarSrc()
                                }
                                alt={user?.name || t("profile.fullName")}
                                width={80}
                                height={80}
                                style={{ borderRadius: "50%", objectFit: "cover" }}
                            />
                        </div>
                        <input
                            type="file"
                            ref={profileFileInputRef}
                            style={{ display: "none" }}
                            onChange={handleProfileImageChange}
                            accept="image/*"
                            disabled={isUpdating}
                        />
                        <button title={t("settings.uploadPhoto")} onClick={triggerProfileFileInput} disabled={isUpdating}>
                            <i className="fas fa-camera"></i>
                        </button>
                    </div>
                    <div className="instructor__cover-info-right">
                        {/* Masquer le lien "Modifier la photo de couverture" */}
                    </div>
                </div>
            </div>

            {/* Formulaire */}
            <div className="instructor__profile-form-wrap">
                <form onSubmit={handleSubmit} className="instructor__profile-form">
                    <div className="row">
                        <div className="col-md-6">
                            <div className="form-grp">
                                <label htmlFor="name">{t("profile.fullName")}</label>
                                <input
                                    id="name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    disabled={isUpdating}
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-grp">
                                <label htmlFor="email">{t("profile.email")}</label>
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    disabled // L'email est généralement non modifiable
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-grp">
                                <label htmlFor="phoneNumber">{t("profile.phoneNumber")}</label>
                                <input
                                    id="phoneNumber"
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    disabled={isUpdating}
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-grp">
                                <label htmlFor="address">{t("profile.address")}</label>
                                <input
                                    id="address"
                                    type="text"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    disabled={isUpdating}
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-grp">
                                <label htmlFor="specialization">{t("profile.specialization")}</label>
                                <input
                                    id="specialization"
                                    type="text"
                                    value={specialization}
                                    onChange={(e) => setSpecialization(e.target.value)}
                                    disabled={isUpdating}
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-grp">
                                <label htmlFor="qualifications">{t("profile.qualifications")}</label>
                                <input
                                    id="qualifications"
                                    type="text"
                                    value={qualifications}
                                    onChange={(e) => setQualifications(e.target.value)}
                                    disabled={isUpdating}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="form-grp">
                        <label htmlFor="biography">{t("profile.biography")}</label>
                        <textarea
                            id="biography"
                            value={bio}
                            onChange={(e) => setBiography(e.target.value)}
                            disabled={isUpdating}
                        />
                    </div>
                    <div className="submit-btn mt-25">
                        <button type="submit" className="btn" disabled={isUpdating}>
                            {isUpdating ? t("settings.profileUpdating") : t("settings.updateInfoButton")}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default InstructorSettingProfile;