// src/dashboard/student-dashboard/student-profile/StudentProfileContent.tsx
"use client"; // Assurez-vous que c'est un composant client

import { useAuth } from '@/providers/AuthProvider'; // Import du hook d'authentification
import { useTranslation } from 'react-i18next'; // Import pour la traduction

const StudentProfileContent = () => {
    const { user, isLoading } = useAuth(); // Récupère l'utilisateur et l'état de chargement
    const { t } = useTranslation('common'); // Initialise useTranslation

    // Affiche un message de chargement si les données de l'utilisateur ne sont pas encore disponibles
    if (isLoading) {
        return (
            <div className="col-lg-9">
                <div className="dashboard__content-wrap text-center py-5">
                    <h4 className="title">{t('dashboard.loadingUserData')}</h4>
                    <p>{t('dashboard.pleaseWait')}</p>
                </div>
            </div>
        );
    }

    // Si l'utilisateur n'est pas connecté ou n'a pas de données, affiche un message
    if (!user) {
        return (
            <div className="col-lg-9">
                <div className="dashboard__content-wrap text-center py-5">
                    <h4 className="title">{t('profile.noUserDataTitle')}</h4>
                    <p>{t('profile.noUserDataMessage')}</p>
                </div>
            </div>
        );
    }

    // Extraction des données de l'utilisateur et de son profil étudiant
    const registrationDate = user.created_at ? new Date(user.created_at).toLocaleDateString() : t('profile.notAvailable');
    const nameParts = user.name?.split(' ') || [];
    const firstName = nameParts[0] || t('profile.notAvailable');
    const lastName = nameParts.slice(1).join(' ') || t('profile.notAvailable');

    // Accès aux champs du student_profile
    const studentProfile = user.student_profile;

    const phoneNumber = studentProfile?.phone_number || t('profile.notAvailable');
    const biography = studentProfile?.biography || t('profile.notAvailable');
    const skillOccupation = studentProfile?.skill_occupation || t('profile.notAvailable');
    const dateOfBirth = studentProfile?.date_of_birth ? new Date(studentProfile.date_of_birth).toLocaleDateString() : t('profile.notAvailable');
    const address = studentProfile?.address || t('profile.notAvailable');
    const gender = studentProfile?.gender ? t(`profile.gender${studentProfile.gender.charAt(0).toUpperCase() + studentProfile.gender.slice(1)}`) : t('profile.notAvailable'); // Traduction du genre
    const educationLevel = studentProfile?.education_level || t('profile.notAvailable');


    return (
        <div className="col-lg-9">
            <div className="dashboard__content-wrap">
                <div className="dashboard__content-title">
                    <h4 className="title">{t('profile.myProfileTitle')}</h4>
                </div>
                <div className="row">
                    <div className="col-lg-12">
                        <div className="profile__content-wrap">
                            <ul className="list-wrap">
                                <li><span>{t('profile.registrationDate')}:</span> {registrationDate}</li>
                                <li><span>{t('profile.fullName')}:</span> {user.name || t('profile.notAvailable')}</li> {/* Afficher le nom complet directement */}
                                <li><span>{t('profile.email')}:</span> {user.email || t('profile.notAvailable')}</li>
                                <li><span>{t('profile.dateOfBirth')}:</span> {dateOfBirth}</li>
                                <li><span>{t('profile.phoneNumber')}:</span> {phoneNumber}</li>
                                <li><span>{t('profile.address')}:</span> {address}</li>
                                <li><span>{t('profile.gender')}:</span> {gender}</li>
                                <li><span>{t('profile.skillOccupation')}:</span> {skillOccupation}</li>
                                <li><span>{t('profile.educationLevel')}:</span> {educationLevel}</li>
                                {/* <li><span>{t('profile.biography')}:</span> {biography}</li> */}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentProfileContent;
