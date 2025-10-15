// src/dashboard/dashboard-common/DashboardSidebar.tsx
"use client"
import Link from "next/link";
import React from "react";
import { usePathname } from 'next/navigation';
import { useAuth } from '@/providers/AuthProvider'; // Importez useAuth
import { useTranslation } from 'react-i18next'; // Importez useTranslation

interface SidebarDetail {
    id: number;
    link: string;
    icon: string;
    title: string; // Cette chaîne sera maintenant une clé de traduction
    action?: 'logout'; // Ajout d'une propriété pour identifier l'action de déconnexion
}

interface SidebarSection {
    id: number;
    title: string; // Cette chaîne sera maintenant une clé de traduction
    class_name?: string;
    sidebar_details: SidebarDetail[];
}

// Les données de la barre latérale sont maintenant des clés de traduction
// La structure est statique, donc elle affiche tout ce qui est défini ici,
// et nous n'avons plus la logique de 'getSidebarData' dynamique.
const sidebar_data: SidebarSection[] = [
    {
        id: 1,
        title: "sidebar.welcome_section_title", // Clé de traduction pour "Welcome, {{userName}}"
        sidebar_details: [
            {
                id: 1,
                link: "/instructor-dashboard",
                icon: "fas fa-home",
                title: "sidebar.dashboard",
            },
            {
                id: 2,
                link: "/instructor-profile",
                icon: "skillgro-avatar",
                title: "sidebar.my_profile",
            },
            {
                id: 3,
                link: "/instructor-enrolled-courses",
                icon: "skillgro-book",
                title: "sidebar.enrolled_courses", // Note: Affichent toujours les cours inscrits de l'instructeur
            },
            {
                id: 4,
                link: "/instructor-wishlist",
                icon: "skillgro-label",
                title: "sidebar.wishlist",
            },
            {
                id: 5,
                link: "/instructor-review",
                icon: "skillgro-book-2",
                title: "sidebar.reviews",
            },
            {
                id: 6,
                link: "/instructor-quiz", // Note: Ce lien était "/instructor-attempts" dans la version précédente, ajusté pour correspondre à la clé de traduction
                icon: "skillgro-question",
                title: "sidebar.my_quiz_attempts",
            },
            {
                id: 7,
                link: "/instructor-history",
                icon: "skillgro-satchel",
                title: "sidebar.order_history",
            },
        ],
    },
    {
        id: 2,
        title: "sidebar.instructor_section_title", // Clé de traduction pour "INSTRUCTOR"
        class_name: "mt-40",
        sidebar_details: [
            {
                id: 1,
                link: "/instructor-courses",
                icon: "skillgro-video-tutorial",
                title: "menu.my_instructor_courses",
            },
            {
                id: 2,
                link: "/instructor-announcement",
                icon: "skillgro-marketing",
                title: "menu.announcements",
            },
            {
                id: 3,
                link: "/instructor-quiz",
                icon: "skillgro-chat",
                title: "menu.quiz_attempts",
            },
            {
                id: 4,
                link: "/instructor-assignment",
                icon: "skillgro-list",
                title: "menu.assignments",
            },
        ],
    },
    {
        id: 3,
        title: "sidebar.user_section_title", // Clé de traduction pour "User"
        class_name: "mt-30",
        sidebar_details: [
            {
                id: 1,
                link: "/instructor-setting",
                icon: "skillgro-settings",
                title: "sidebar.settings",
            },
            {
                id: 2,
                link: "#", // Le lien sera géré par l'action de déconnexion
                icon: "skillgro-logout",
                title: "sidebar.logout", // Clé de traduction: "Logout"
                action: 'logout', // Indique que c'est une action de déconnexion
            },
        ],
    },
];

const DashboardSidebar = () => {
    const pathname = usePathname();
    const { user, logout } = useAuth(); // Récupère l'utilisateur et la fonction de déconnexion
    const { t } = useTranslation('common'); // Initialise useTranslation

    
    return (
        <div className="col-lg-3">
            <div className="dashboard__sidebar-wrap">
                {sidebar_data.map((item) => (
                    <React.Fragment key={item.id}>
                        {/* Traduit le titre de la section. Pour le titre de bienvenue, utilise le nom de l'utilisateur. */}
                        <div className={`dashboard__sidebar-title mb-20 ${item.class_name || ''}`}>
                            <h6 className="title">
                                {item.id === 1 && user ? t(item.title, { userName: user.name }) : t(item.title)}
                            </h6>
                        </div>
                        <nav className="dashboard__sidebar-menu">
                            <ul className="list-wrap">
                                {item.sidebar_details.map((list) => {
                                    // Filtrer les éléments de la barre latérale en fonction des règles de visibilité
                                    

                                    // Gérer l'action de déconnexion
                                    if (list.action === 'logout') {
                                        return (
                                            <li key={list.id}>
                                                <a onClick={logout} style={{ cursor: 'pointer' }}>
                                                    <i className={list.icon}></i>
                                                    {t(list.title)} {/* Traduit le titre du lien */}
                                                </a>
                                            </li>
                                        );
                                    }

                                    return (
                                        <li key={list.id} className={pathname === list.link ? 'active' : ''}>
                                            <Link href={list.link}>
                                                <i className={list.icon}></i>
                                                {t(list.title)} {/* Traduit le titre du lien */}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>
                    </React.Fragment>
                ))}
            </div>
        </div>
    )
}

export default DashboardSidebar;
