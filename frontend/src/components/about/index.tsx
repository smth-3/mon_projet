"use client";
import HeaderOne from "@/layouts/headers/HeaderOne";
import FooterOne from "@/layouts/footers/FooterOne";
import BreadcrumbOne from "@/components/common/breadcrumb/BreadcrumbOne";
import About from "./About";
import BrandOne from "@/components/common/brands/BrandOne";
import { useTranslation } from "react-i18next"; // Importez useTranslation

const AboutUs = () => {
  const { t } = useTranslation("common"); // Initialisation de useTranslation

  return (
    <>
      <HeaderOne />
      <main className="main-area fix">
        <BreadcrumbOne
          title={t("breadcrumb.aboutTitle")}
          sub_title={t("breadcrumb.aboutSubTitle")}
        />
        <About />
        <BrandOne />
        
        
       
      </main>
      <FooterOne />
    </>
  );
};

export default AboutUs;
