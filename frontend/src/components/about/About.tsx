"use client";
import Image from "next/image";
import BtnArrow from "@/svg/BtnArrow";
import Link from "next/link";
import VideoPopup from "@/modals/VideoPopup";
import { useState } from "react";
import SvgAnimation from "@/hooks/SvgAnimation";
import { useTranslation } from "react-i18next";

import about_img from "@/assets/img/others/about1.png";

const About = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const svgIconRef = SvgAnimation("/assets/img/others/inner_about_shape.svg");

  const { t } = useTranslation("common");

  const benefits = t("aboutPage.benefits", { returnObjects: true }) || [];

  return (
    <>
      <section className="about-area-three section-py-120">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-6 col-md-9">
              <div className="about__images-three tg-svg" ref={svgIconRef}>
                <Image src={about_img} alt={t("aboutPage.imageAlt")} />
                <span className="svg-icon" id="about-svg"></span>
                <a
                  onClick={() => setIsVideoOpen(true)}
                  style={{ cursor: "pointer" }}
                  className="popup-video"
                >
                  ▶
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="about__content-three">
                <div className="mb-10 section__title">
                  <span className="sub-title">{t("aboutPage.subTitle")}</span>
                  <h2 className="title">
                    {t("aboutPage.titlePart1")}
                    {t("aboutPage.titlePart2")}
                  </h2>
                </div>

                <p className="desc">{t("aboutPage.description")}</p>

              
                <div className="tg-button-wrap">
                  <Link href="/contact" className="btn arrow-btn">
                    {t("aboutPage.cta")} <BtnArrow />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VideoPopup
        isVideoOpen={isVideoOpen}
        setIsVideoOpen={setIsVideoOpen}
        videoId={"Ml4XCF-JS0k"}
      />
    </>
  );
};

export default About;
