// src/dashboard/student-dashboard/profile/StudentSettingProfile.tsx
"use client";
import Image from "next/image";
import { useState, useEffect, useRef, ChangeEvent } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { useTranslation } from "react-i18next";

import student_cover_bg from "@/assets/img/bg/student_bg.jpg"; // Couverture

// Définissez des chemins directs pour les avatars par défaut
const DEFAULT_FEMALE_AVATAR_SRC = "/assets/img/profil_student/avatar_female.png";
const DEFAULT_MALE_AVATAR_SRC = "/assets/img/profil_student/avatar_male.png"; // Assurez-vous d'avoir cette image
const DEFAULT_OTHER_AVATAR_SRC = "/assets/img/profil_student/avatar_female.png"; // Ou un avatar neutre

const StudentSettingProfile = () => {
    const { user, isLoading, isAuthenticated, updateProfile } = useAuth();
    const { t } = useTranslation("common");

    // États pour les champs
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [address, setAddress] = useState("");
    const [biography, setBiography] = useState("");
    const [gender, setGender] = useState<"male" | "female" | "other" | "">(""); // Type plus strict pour le genre
    const [skillOccupation, setSkillOccupation] = useState("");
    const [educationLevel, setEducationLevel] = useState("");

    // Photo de profil
    const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);
    const [selectedProfileFile, setSelectedProfileFile] = useState<File | null>(null);
    const profileFileInputRef = useRef<HTMLInputElement>(null);

    const [isUpdating, setIsUpdating] = useState(false);

    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    // URL complète de la photo backend (si existante)
    const profilePictureUrlFromBackend = user?.student_profile?.profile_picture_url
        ? `${backendUrl}${user.student_profile.profile_picture_url}`
        : null;

    // Fonction pour obtenir l'avatar par défaut basé sur le genre
    const getDefaultAvatarByGender = (currentGender: string | undefined): string => {
        switch (currentGender) {
            case 'female':
                return DEFAULT_FEMALE_AVATAR_SRC;
            case 'male':
                return DEFAULT_MALE_AVATAR_SRC;
            case 'other':
                return DEFAULT_OTHER_AVATAR_SRC;
            default:
                return DEFAULT_OTHER_AVATAR_SRC; // Fallback générique si le genre n'est pas défini
        }
    };

    // Pré-remplir le formulaire
    useEffect(() => {
        if (user && isAuthenticated) {
            setName(user.name || "");
            setEmail(user.email || "");

            const studentProfile = user.student_profile;
            if (studentProfile) {
                setDateOfBirth(studentProfile.date_of_birth ? new Date(studentProfile.date_of_birth).toISOString().split("T")[0] : "");
                setPhoneNumber(studentProfile.phone_number || "");
                setAddress(studentProfile.address || "");
                setBiography(studentProfile.biography || "");
                setSkillOccupation(studentProfile.skill_occupation || "");
                setEducationLevel(studentProfile.education_level || "");
                setGender(studentProfile.gender || ""); // Laisse vide si non défini, la logique de fallback sera dans le src de l'image.

                // Initialise l'aperçu avec l'URL du backend ou l'avatar par défaut basé sur le genre
                setProfileImagePreview(profilePictureUrlFromBackend || getDefaultAvatarByGender(studentProfile.gender));
            } else {
                // Si pas de profil étudiant, utilise un avatar par défaut générique
                setProfileImagePreview(getDefaultAvatarByGender(undefined));
            }
        }
    }, [user, isAuthenticated, profilePictureUrlFromBackend]);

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
            // Revert to existing backend image if selection is cleared, or to the default based on current gender
            setProfileImagePreview(profilePictureUrlFromBackend || getDefaultAvatarByGender(gender || undefined));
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
            date_of_birth: dateOfBirth,
            phone_number: phoneNumber,
            address,
            biography,
            gender: gender || undefined, // Envoie le genre, undefined si vide
            skill_occupation: skillOccupation,
            education_level: educationLevel,
            profile_picture: selectedProfileFile,
        };

        const result = await updateProfile(dataToUpdate);

        if (result.success) {
            setSelectedProfileFile(null); // Réinitialise le fichier sélectionné après succès
            // L'aperçu sera mis à jour automatiquement via l'effet useEffect qui dépend de 'user'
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
            <div className="instructor__cover-bg" style={{ backgroundImage: `url(${student_cover_bg.src})` }}>
                <div className="instructor__cover-info">
                    <div className="instructor__cover-info-left">
                        <div className="thumb" onClick={triggerProfileFileInput} style={{ cursor: "pointer" }}>
                            <Image
                                src={profileImagePreview || getDefaultAvatarByGender(gender || undefined)} // Fallback robuste
                                alt={user?.name || t("profile.user")}
                                width={80}
                                height={80}
                                style={{ borderRadius: "50%", objectFit: "cover" }}
                                // L'attribut onError est moins nécessaire avec cette logique robuste
                                // onError={(e) => { e.currentTarget.src = getDefaultAvatarByGender(gender || undefined); }}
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
                        {/* Masquer le lien "Modifier la photo de couverture" si non pertinent */}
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
                                    disabled
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-grp">
                                <label htmlFor="dateOfBirth">{t("profile.dateOfBirth")}</label>
                                <input
                                    id="dateOfBirth"
                                    type="date"
                                    value={dateOfBirth}
                                    onChange={(e) => setDateOfBirth(e.target.value)}
                                    disabled={isUpdating}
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
                        {/* Genre */}
                        <div className="col-md-6">
                            <div className="form-grp">
                                <label htmlFor="gender">{t("profile.gender")}</label>
                                <select
                                    id="gender"
                                    name="gender"
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value as 'male' | 'female' | 'other')}
                                    disabled={isUpdating}
                                >
                                    <option value="">{t("profile.selectGender")}</option>
                                    <option value="male">{t("profile.genderMale")}</option>
                                    <option value="female">{t("profile.genderFemale")}</option>
                                    <option value="other">{t("profile.genderOther")}</option>
                                </select>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-grp">
                                <label htmlFor="skillOccupation">{t("profile.skillOccupation")}</label>
                                <input
                                    id="skillOccupation"
                                    type="text"
                                    value={skillOccupation}
                                    onChange={(e) => setSkillOccupation(e.target.value)}
                                    disabled={isUpdating}
                                />
                            </div>
                        </div>
                        {/* Niveau d’études */}
                        <div className="col-md-6">
                            <div className="form-grp">
                                <label htmlFor="educationLevel">{t("profile.educationLevel")}</label>
                                <input
                                    id="educationLevel"
                                    type="text"
                                    value={educationLevel}
                                    onChange={(e) => setEducationLevel(e.target.value)}
                                    disabled={isUpdating}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="form-grp">
                        <label htmlFor="biography">{t("profile.biography")}</label>
                        <textarea
                            id="biography"
                            value={biography}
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

export default StudentSettingProfile;
