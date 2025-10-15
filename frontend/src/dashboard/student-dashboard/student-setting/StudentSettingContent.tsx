// src/dashboard/student-dashboard/student-setting/StudentSettingContent.tsx
"use client";
import StudentSettingProfile from "./StudentSettingProfile";
import { useState } from "react";
import StudentSettingPassword from "./StudentSettingPassword";
import { useTranslation } from "react-i18next"; // Import de useTranslation

// Définition des titres des onglets avec des clés de traduction
const tab_keys: string[] = ["settings.profileTab", "settings.passwordTab"];

const StudentSettingContent = () => { // Supprimé le prop 'style' car il n'est pas utilisé ici
    const { t } = useTranslation("common"); // Initialise useTranslation
    const [activeTab, setActiveTab] = useState(0);

    const handleTabClick = (index: number) => {
        setActiveTab(index);
    };

    return (
        <div className="col-lg-9">
            <div className="dashboard__content-wrap">
                <div className="dashboard__content-title">
                    <h4 className="title">{t("settings.mainTitle")}</h4> {/* Traduction du titre principal */}
                </div>
                <div className="row">
                    <div className="col-lg-12">
                        <div className="dashboard__nav-wrap">
                            <ul className="nav nav-tabs" id="myTab" role="tablist">
                                {tab_keys.map((key, index) => (
                                    <li key={index} onClick={() => handleTabClick(index)} className="nav-item" role="presentation">
                                        <button className={`nav-link ${activeTab === index ? "active" : ""}`}>
                                            {t(key)} {/* Traduction du titre de l'onglet */}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="tab-content" id="myTabContent">
                            <div className={`tab-pane fade ${activeTab === 0 ? 'show active' : ''}`} id="itemOne-tab-pane" role="tabpanel" aria-labelledby="itemOne-tab" >
                                <StudentSettingProfile /> {/* Le prop 'style' n'est plus passé ici */}
                            </div>
                            <div className={`tab-pane fade ${activeTab === 1 ? 'show active' : ''}`} id="itemTwo-tab-pane" role="tabpanel" aria-labelledby="itemTwo-tab" >
                                <StudentSettingPassword />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentSettingContent;
