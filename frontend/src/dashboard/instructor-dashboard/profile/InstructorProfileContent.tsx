// src/dashboard/instructor-dashboard/profile/InstructorProfileContent.tsx
"use client"; // Assurez-vous que c'est un composant client

import { useAuth } from '@/providers/AuthProvider'; // Import du hook d'authentification
import { useTranslation } from 'react-i18next'; // Import pour la traduction

const InstructorProfileContent = () => { // Supprime le prop 'style' car les données sont dynamiques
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

    // Extraction des données de l'utilisateur et de son profil instructeur
    const registrationDate = user.created_at ? new Date(user.created_at).toLocaleDateString() : t('profile.notAvailable');
    const nameParts = user.name?.split(' ') || [];
    const firstName = nameParts[0] || t('profile.notAvailable');
    const lastName = nameParts.slice(1).join(' ') || t('profile.notAvailable');

    // Accès aux champs de l'instructor_profile
    const instructorProfile = user.instructor_profile;

    const phoneNumber = instructorProfile?.phone_number || t('profile.notAvailable');
    const biography = instructorProfile?.bio || t('profile.notAvailable'); // bio pour instructor_profile
    const skillOccupation = instructorProfile?.specialization || t('profile.notAvailable'); // specialization pour instructor_profile
    const address = instructorProfile?.address || t('profile.notAvailable');
    const qualifications = instructorProfile?.qualifications || t('profile.notAvailable'); // Nouveau champ pour instructeur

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
                                <li><span>{t('profile.fullName')}:</span> {user.name || t('profile.notAvailable')}</li>
                                <li><span>{t('profile.email')}:</span> {user.email || t('profile.notAvailable')}</li>
                                <li><span>{t('profile.phoneNumber')}:</span> {phoneNumber}</li>
                                <li><span>{t('profile.address')}:</span> {address}</li>
                                <li><span>{t('profile.skillOccupation')}:</span> {skillOccupation}</li>
                                <li><span>{t('profile.qualifications')}:</span> {qualifications}</li> {/* Nouveau champ */}
                                <li><span>{t('profile.biography')}:</span> {biography}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstructorProfileContent;
