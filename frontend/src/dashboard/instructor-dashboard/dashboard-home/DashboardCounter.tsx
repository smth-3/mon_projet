// src/dashboard/instructor-dashboard/dashboard-home/DashboardCounter.tsx
"use client";

import Count from "@/components/common/Count";
import dashboard_count_data from "@/data/dashboard-data/DashboardCounterData"; // Importez vos données (maintenant avec des composants Lucide)
import { useTranslation } from "react-i18next";
import React from 'react'; // Assurez-vous que React est importé pour React.ElementType

const DashboardCounter = () => {
    const { t } = useTranslation('common');

    return (
        <>
            {dashboard_count_data.map((item) => {
                const IconComponent = item.icon; // Récupère le composant icône de l'objet item

                return (
                    <div key={item.id} className="col-lg-4 col-md-4 col-sm-6">
                        <div className="dashboard__counter-item">
                            <div className="icon">
                                {/* Rend le composant icône ici */}
                                <IconComponent size={32} color="#fff" /> {/* Vous pouvez ajuster la taille et la couleur */}
                            </div>
                            <div className="content">
                                <span className="count"><Count number={item.count} /></span>
                                <p style={{ marginTop: "5px" }}>{t(item.title)}</p> {/* Traduction du titre */}
                            </div>
                        </div>
                    </div>
                );
            })}
        </>
    );
};

export default DashboardCounter;
