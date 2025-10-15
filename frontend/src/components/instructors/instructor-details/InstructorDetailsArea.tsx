"use client"
import Image from "next/image"
import Link from "next/link"
import InstructorSlider from "./InstructorSlider"
import InstructorForm from "@/forms/InstructorForm"
import { useTranslation } from "react-i18next" // Importez useTranslation

import instructor_details_img from "@/assets/img/instructor/instructor_details_thumb.png"

interface DataType {
  id: number;
  title: string;
  count: number
}[]

// Note: Pour les noms de compétences (PHP, React, Java, Angular), ils sont souvent universels
// et ne nécessitent pas de traduction. Cependant, si vous souhaitez les traduire,
// nous avons ajouté une section "skillNames" dans le JSON pour cela.
// Ici, nous allons les chercher dans les traductions.
const progress_data: DataType[] = [
  {
    id: 1,
    title: "php", // Utilisez la clé du JSON
    count: 88
  },
  {
    id: 2,
    title: "react", // Utilisez la clé du JSON
    count: 65
  },
  {
    id: 3,
    title: "java", // Utilisez la clé du JSON
    count: 55
  },
  {
    id: 4,
    title: "angular", // Utilisez la clé du JSON
    count: 40
  },
];

const InstructorDetailsArea = () => {
  const { t } = useTranslation("common"); // Initialisez useTranslation

  return (
    <section className="instructor__details-area section-pt-120 section-pb-90">
      <div className="container">
        <div className="row">
          <div className="col-xl-9">
            <div className="instructor__details-wrap">
              <div className="instructor__details-info">
                <div className="instructor__details-thumb">
                  <Image src={instructor_details_img} alt="img" />
                </div>
                <div className="instructor__details-content">
                  {/* Le nom propre Robert Fox n'est pas traduit */}
                  <h2 className="title">Robert Fox</h2>
                  {/* Traduction de la désignation */}
                  <span className="designation">{t("instructorDetailsPage.designation")}</span>
                  <ul className="list-wrap">
                    {/* Traduction du texte des avis */}
                    <li className="avg-rating"><i className="fas fa-star"></i>(4.8 {t("instructorDetailsPage.reviewsText")})</li>
                    {/* Les adresses e-mail et numéros de téléphone sont généralement fixes,
                        mais si vous voulez un texte de lien traduit, utilisez t() */}
                    <li><i className="far fa-envelope"></i><Link href="mailto:contact@icare-formations.com">{t("instructorDetailsPage.emailLinkText")}</Link></li>
                    <li><i className="fas fa-phone-alt"></i><Link href="tel:0123456789">{t("instructorDetailsPage.phoneLinkText")}</Link></li>
                  </ul>
                  {/* Traduction du paragraphe de description */}
                  <p>{t("instructorDetailsPage.biographyParagraph1")}</p>
                  <div className="instructor__details-social">
                    <ul className="list-wrap">
                      <li><Link href="#"><i className="fab fa-facebook-f"></i></Link></li>
                      <li><Link href="#"><i className="fab fa-twitter"></i></Link></li>
                      <li><Link href="#"><i className="fab fa-instagram"></i></Link></li>
                      <li><Link href="#"><i className="fab fa-whatsapp"></i></Link></li>
                      <li><Link href="#"><i className="fab fa-youtube"></i></Link></li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="instructor__details-biography">
                {/* Traduction du titre de la biographie */}
                <h4 className="title">{t("instructorDetailsPage.biographyTitle")}</h4>
                {/* Traduction des paragraphes de la biographie */}
                <p>{t("instructorDetailsPage.biographyParagraph1")}</p>
                <p>{t("instructorDetailsPage.biographyParagraph2")}</p>
              </div>

              <div className="instructor__details-Skill">
                {/* Traduction du titre des compétences */}
                <h4 className="title">{t("instructorDetailsPage.skillsTitle")}</h4>
                {/* Traduction du paragraphe des compétences */}
                <p>{t("instructorDetailsPage.skillsParagraph")}</p>
                <div className="instructor__progress-wrap">
                  <ul className="list-wrap">
                    {progress_data.map((item) => (
                      <li key={item.id}>
                        <div className="progress-item">
                          {/* Traduction dynamique des noms de compétences */}
                          <h6 className="title">{t(`instructorDetailsPage.skillNames.${item.title}`)} <span>{item.count}%</span></h6>
                          <div className="progress" role="progressbar" aria-label="Example with label">
                            <div className="progress-bar" style={{ width: `${item.count}%` }}></div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="instructor__details-courses">
                <div className="row align-items-center mb-30">
                  <div className="col-md-8">
                    {/* Traduction du titre des cours */}
                    <h2 className="main-title">{t("instructorDetailsPage.myCoursesTitle")}</h2>
                    {/* Traduction du sous-titre des cours */}
                    <p>{t("instructorDetailsPage.myCoursesSubtitle")}</p>
                  </div>
                  <div className="col-md-4">
                    <div className="instructor__details-nav">
                      <button className="courses-button-prev"><i className="flaticon-arrow-right"></i></button>
                      <button className="courses-button-next"><i className="flaticon-arrow-right"></i></button>
                    </div>
                  </div>
                </div>
                <InstructorSlider />
              </div>
            </div>
          </div>

          <div className="col-xl-3">
            <div className="instructor__sidebar">
              {/* Traduction du titre de contact rapide */}
              <h4 className="title">{t("instructorDetailsPage.quickContactTitle")}</h4>
              {/* Traduction de la description de contact rapide */}
              <p>{t("instructorDetailsPage.quickContactDescription")}</p>
              <InstructorForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstructorDetailsArea;