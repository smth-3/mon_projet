"use client";

import { useTranslation } from "next-i18next";
import feature_data from "@/data/home-data/FeatureData";
import Image from "next/image";

const Features = () => {
  const { t } = useTranslation("common");

  return (
    <section className="features__area">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-6">
            <div className="section__title white-title text-center mb-50">
              <span className="sub-title">{t("features.subtitle")}</span>
              <h2 className="title">{t("features.title")}</h2>
              <p>
                {t("features.desc")}
              </p>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          {feature_data
            .filter((items) => items.page === "home_1")
            .map((item) => (
              <div key={item.id} className="col-xl-3 col-lg-4 col-md-6">
                <div className="features__item">
                  <div className="features__icon">
                    <Image
                      src={item.icon || "/assets/img/default-icon.svg"}
                      className="injectable"
                      alt="icone"
                    /> 
                  </div>
                  <div className="features__content">
                    <h4 className="title">{t(`features.items.${item.id}.title`)}</h4>
                    <p>{t(`features.items.${item.id}.desc`)}</p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
