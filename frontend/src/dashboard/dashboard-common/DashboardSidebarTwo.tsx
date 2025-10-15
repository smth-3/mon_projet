// src/dashboard/dashboard-common/DashboardSidebarTwo.tsx
"use client";
import Link from "next/link";
import React from "react";
import { usePathname } from 'next/navigation';
import { useAuth } from '@/providers/AuthProvider'; 
import { useTranslation } from 'react-i18next'; 

interface SidebarDetail {
    id: number;
    link: string;
    icon: string;
    title: string; 
    authRequired?: boolean; 
    rolesAllowed?: string[]; 
    action?: 'logout'; 
}

interface SidebarSection {
    id: number;
    title: string; 
    class_name?: string;
    sidebar_details: SidebarDetail[];
}

const sidebar_data: SidebarSection[] = [
    {
        id: 1,
        title: "sidebar.welcome_section_title", 
        sidebar_details: [
            {
                id: 1,
                link: "/student-dashboard",
                icon: "fas fa-home",
                title: "sidebar.dashboard", 
            },
            {
                id: 2,
                link: "/student-profile",
                icon: "skillgro-avatar",
                title: "sidebar.my_profile", 
            },
            {
                id: 3,
                link: "/student-enrolled-courses",
                icon: "skillgro-book",
                title: "sidebar.enrolled_courses", 
            },
            {
                id: 4,
                link: "/student-wishlist",
                icon: "skillgro-label",
                title: "sidebar.wishlist", 
            },
            {
                id: 5,
                link: "/student-review",
                icon: "skillgro-book-2",
                title: "sidebar.reviews", 
            },
            {
                id: 6,
                link: "/student-attempts",
                icon: "skillgro-question",
                title: "sidebar.my_quiz_attempts", 
            },
            {
                id: 7,
                link: "/student-history",
                icon: "skillgro-satchel",
                title: "sidebar.order_history", 
            },
        ],
    },
    {
        id: 2,
        title: "sidebar.user_section_title", 
        class_name: "mt-30",
        sidebar_details: [
            {
                id: 1,
                link: "/student-setting",
                icon: "skillgro-settings",
                title: "sidebar.settings", 
            },
            {
                id: 2,
                link: "#", 
                icon: "skillgro-logout",
                title: "sidebar.logout", 
                action: 'logout', 
            },
        ],
    },
];

const DashboardSidebarTwo = () => {
    const pathname = usePathname();
    const { user, isAuthenticated, hasRole, logout } = useAuth(); 
    const { t } = useTranslation('common'); 

    const shouldShowSidebarItem = (item: SidebarDetail) => {
        if (item.authRequired && !isAuthenticated) return false;
        if (item.rolesAllowed && item.rolesAllowed.length > 0) {
            if (!isAuthenticated) return false;
            return item.rolesAllowed.some(role => hasRole(role));
        }
        return true;
    };

    return (
        <div className="col-lg-3">
            <div className="dashboard__sidebar-wrap">
                {sidebar_data.map((item) => (
                    <React.Fragment key={item.id}>
                        <div className={`dashboard__sidebar-title mb-20 ${item.class_name || ''}`}>
                            <h6 className="title">
                                {item.id === 1 && user ? t(item.title, { userName: user.name }) : t(item.title)}
                            </h6>
                        </div>
                        <nav className="dashboard__sidebar-menu">
                            <ul className="list-wrap">
                                {item.sidebar_details.map((list) => {
                                    if (!shouldShowSidebarItem(list)) {
                                        return null;
                                    }

                                    if (list.action === 'logout') {
                                        return (
                                            <li key={list.id}>
                                                <a onClick={logout} style={{ cursor: 'pointer' }}>
                                                    <i className={list.icon}></i>
                                                    {t(list.title)} 
                                                </a>
                                            </li>
                                        );
                                    }

                                    return (
                                        <li key={list.id} className={pathname === list.link ? 'active' : ''}>
                                            <Link href={list.link}>
                                                <i className={list.icon}></i>
                                                {t(list.title)} 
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
    );
};

export default DashboardSidebarTwo;
