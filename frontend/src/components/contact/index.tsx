"use client";
import HeaderOne from "@/layouts/headers/HeaderOne";
import FooterOne from "@/layouts/footers/FooterOne";
import BreadcrumbOne from "@/components/common/breadcrumb/BreadcrumbOne";
import ContactArea from "./ContactArea";
import { useTranslation } from "react-i18next"; // Importez useTranslation

const Contact = () => {
  const { t } = useTranslation("common"); // Initialisez useTranslation

  return (
    <>
      <HeaderOne />
      <main className="main-area fix">
        <BreadcrumbOne
          // Utilisez les clés de traduction pour le titre et le sous-titre
          title={t("breadcrumb.contactTitle")}
          sub_title={t("breadcrumb.contactSubTitle")}
        />
        <ContactArea />
      </main>
      <FooterOne />
    </>
  );
};

export default Contact;