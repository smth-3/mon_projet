// src/components/courses/course-details/Overview.tsx
"use client"
import { useTranslation } from 'next-i18next'; // Pour la traduction

interface OverviewProps {
    courseDescription: string;
    // Si vous avez des "ce que vous apprendrez" sous forme de liste dans votre API,
    // vous pourriez ajouter une prop ici, par exemple: whatYoullLearn: string[];
}

const Overview = ({ courseDescription }: OverviewProps) => {
    const { t } = useTranslation("common");

    return (
        <div className="courses__overview-wrap">
            <h3 className="title">{t("courseDetails.courseDescriptionTitle")}</h3>
            {/* Affichage de la description du cours */}
            <p dangerouslySetInnerHTML={{ __html: courseDescription }}></p> {/* Utiliser dangerouslySetInnerHTML si le HTML est attendu */}
            
            {/* <h3 className="title">{t("courseDetails.whatYoullLearnTitle")}</h3>
            <p>Dorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan.</p>
            <ul className="about__info-list list-wrap">
                
                <li className="about__info-list-item">
                    <i className="flaticon-angle-right"></i>
                    <p className="content">Work with color & Gradients & Grids</p>
                </li>
                <li className="about__info-list-item">
                    <i className="flaticon-angle-right"></i>
                    <p className="content">All the useful shortcuts</p>
                </li>
                <li className="about__info-list-item">
                    <i className="flaticon-angle-right"></i>
                    <p className="content">Be able to create Flyers, Brochures, Advertisements</p>
                </li>
                <li className="about__info-list-item">
                    <i className="flaticon-angle-right"></i>
                    <p className="content">How to work with Images & Text</p>
                </li>
            </ul>
            <p className="last-info">Morem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan.Dorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magn.</p>
        */}</div> 
    )
}

export default Overview
