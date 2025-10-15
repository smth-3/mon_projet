"use client";

import InjectableSvg from "@/hooks/InjectableSvg";
import BtnArrow from "@/svg/BtnArrow";
import Link from "next/link";
import { useTranslation } from "react-i18next"; // Import i18next

const ErrorArea = () => {
  const { t } = useTranslation("common"); // Namespace 'common'

  return (
    <section className="error-area">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="error-wrap text-center">
              <div className="error-img">
                <InjectableSvg
                  src="assets/img/others/error_img.svg"
                  alt={t("errorPage.imageAlt")}
                  className="injectable"
                />
              </div>
              <div className="error-content">
                <h2 className="title">
                  {t("errorPage.title")}{" "}
                  <span>{t("errorPage.subtitle")}</span>
                </h2>
                <div className="tg-button-wrap">
                  <Link href="/" className="btn arrow-btn">
                    {t("errorPage.goHome")} <BtnArrow />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ErrorArea;
