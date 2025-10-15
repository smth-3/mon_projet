// src/dashboard/instructor-dashboard/dashboard-home/DashboardReviewTable.tsx
"use client"; // Assurez-vous que c'est un composant client

import Link from "next/link";
import { useTranslation } from "react-i18next"; // Importez useTranslation

interface DataType {
    id: number;
    name: string; // Cette chaîne sera maintenant une clé de traduction si les noms de cours sont statiques
    enroll: number;
    rating: number; // Ajout d'une propriété pour la note
}

// Données statiques pour la table. Idéalement, ces données viendraient d'une API.
const table_data: DataType[] = [
    {
        id: 1,
        name: "instructorDashboard.courseNames.accounting", // Clé de traduction
        enroll: 50,
        rating: 4.5,
    },
    {
        id: 2,
        name: "instructorDashboard.courseNames.marketing", // Clé de traduction
        enroll: 43,
        rating: 4.0,
    },
    {
        id: 3,
        name: "instructorDashboard.courseNames.webDesign", // Clé de traduction
        enroll: 36,
        rating: 5.0,
    },
    {
        id: 4,
        name: "instructorDashboard.courseNames.graphic", // Clé de traduction
        enroll: 22,
        rating: 3.5,
    },
];

const DashboardReviewTable = () => {
    const { t } = useTranslation("common"); // Initialise useTranslation

    return (
        <table className="table table-borderless">
            <thead>
                <tr>
                    <th>{t('instructorDashboard.tableHeaders.courseName')}</th> {/* Traduction */}
                    <th>{t('instructorDashboard.tableHeaders.enrolled')}</th> {/* Traduction */}
                    <th>{t('instructorDashboard.tableHeaders.rating')}</th> {/* Traduction */}
                </tr>
            </thead>
            <tbody>
                {table_data.map((list) => (
                    <tr key={list.id}>
                        <td>
                            <Link href="/course-details">
                                {t(list.name)} {/* Traduction du nom du cours */}
                            </Link>
                        </td>
                        <td>
                            <p className="color-black">{list.enroll}</p>
                        </td>
                        <td>
                            <div className="review__wrap">
                                <div className="rating">
                                    {/* Afficher les étoiles en fonction de la note */}
                                    {[...Array(5)].map((_, i) => (
                                        <i key={i} className={`fas fa-star ${i < Math.floor(list.rating) ? '' : 'empty'}`}></i>
                                    ))}
                                </div>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default DashboardReviewTable;
