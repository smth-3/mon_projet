// src/dashboard/instructor-dashboard/profile/InstructorSettingContent.tsx
"use client"
import InstructorSettingProfile from "./InstructorSettingProfile"
import InstructorSettingPassword from "./InstructorSettingPassword"
import { useState } from "react"
import { useTranslation } from "react-i18next";

const tab_title: string[] = ["profileTab", "passwordTab"]; // Utilisez les clés de traduction

const InstructorSettingContent = () => { // Supprime le prop 'style'
    const { t } = useTranslation("common");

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
                                {tab_title.map((tabKey, index) => (
                                    <li key={index} onClick={() => handleTabClick(index)} className="nav-item" role="presentation">
                                        <button className={`nav-link ${activeTab === index ? "active" : ""}`}>
                                            {t(`settings.${tabKey}`)} {/* Traduction dynamique des titres d'onglets */}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="tab-content" id="myTabContent">
                            <div className={`tab-pane fade ${activeTab === 0 ? 'show active' : ''}`} id="itemOne-tab-pane" role="tabpanel" aria-labelledby="itemOne-tab" >
                                <InstructorSettingProfile /> {/* Ne passe plus le prop 'style' */}
                            </div>
                            <div className={`tab-pane fade ${activeTab === 1 ? 'show active' : ''}`} id="itemTwo-tab-pane" role="tabpanel" aria-labelledby="itemTwo-tab" >
                                <InstructorSettingPassword />
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InstructorSettingContent;
