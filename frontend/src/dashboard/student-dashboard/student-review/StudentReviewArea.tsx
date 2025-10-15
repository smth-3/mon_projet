"use client";
import DashboardBannerTwo from "@/dashboard/dashboard-common/DashboardBannerTwo";
import DashboardSidebarTwo from "@/dashboard/dashboard-common/DashboardSidebarTwo";
import Link from "next/link";
import Image from "next/image";
import bg_img from "@/assets/img/bg/dashboard_bg.jpg";
import { useTranslation } from "react-i18next"; // N'oubliez pas d'importer useTranslation

// Assurez-vous que student_review_data contient des clés de traduction (par exemple, "graphicDesignBeginners")
// au lieu des titres complets en texte brut.
const student_review_data: string[] = [
  "graphicDesignBeginners",
  "graphicDesignBeginners", // Si vous voulez répéter le même cours, la clé est la même
  "webDevelopmentAdvanced",
  "dataSciencePython",
  "digitalMarketingEssentials",
  "photographyMasterclass",
  "businessManagement",
  "uiUxDesign",
  // Si vous avez d'autres cours, ajoutez leurs clés ici
];

const StudentReviewArea = () => {
  const { t } = useTranslation("common"); // Initialisez useTranslation

  return (
    <section className="dashboard__area section-pb-120">
      <div className="dashboard__bg">
        <Image src={bg_img} alt="" />
      </div>
      <div className="container">
        {/* Ces composants (DashboardBannerTwo, DashboardSidebarTwo) doivent être traduits à l'intérieur d'eux-mêmes */}
        <DashboardBannerTwo />
        <div className="dashboard__inner-wrap">
          <div className="row">
            <DashboardSidebarTwo />
            <div className="col-lg-9">
              <div className="dashboard__content-wrap">
                <div className="dashboard__content-title">
                  {/* Traduction du titre "Reviews" */}
                  <h4 className="title">{t("studentReviewsPage.reviewsTitle")}</h4>
                </div>
                <div className="row">
                  <div className="col-12">
                    <div className="dashboard__review-table">
                      <table className="table table-borderless">
                        <thead>
                          <tr>
                            {/* Traduction des en-têtes de tableau */}
                            <th>{t("studentReviewsPage.tableHeaders.course")}</th>
                            <th>{t("studentReviewsPage.tableHeaders.feedback")}</th>
                            <th>{t("studentReviewsPage.tableHeaders.action")}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {student_review_data.map((item, i) => (
                            <tr key={i}>
                              <td>
                                {/* Traduction dynamique du titre du cours */}
                                <Link href="/course-details">
                                  {t(`studentReviewsPage.courseReviews.${item}`)}
                                </Link>
                              </td>
                              <td>
                                <div className="review__wrap">
                                  <div className="rating">
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                    <i className="fas fa-star"></i>
                                  </div>
                                  {/* Traduction du nombre d'avis et du texte "Reviews" */}
                                  <span>
                                    (3 {t("studentReviewsPage.reviewsCountText")})
                                  </span>
                                </div>
                                {/* Traduction du texte de l'avis ("Good") */}
                                <p>{t("studentReviewsPage.defaultFeedbackText")}</p>
                              </td>
                              <td>
                                <div className="dashboard__review-action">
                                  {/* Traduction des titres des actions (Edit, Delete) */}
                                  <Link href="#" title={t("studentReviewsPage.editAction")}>
                                    <i className="skillgro-edit"></i>
                                  </Link>
                                  <Link href="#" title={t("studentReviewsPage.deleteAction")}>
                                    <i className="skillgro-bin"></i>
                                  </Link>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentReviewArea;