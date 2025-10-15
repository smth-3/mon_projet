"use client";
import HeaderOne from "@/layouts/headers/HeaderOne";
import FooterOne from "@/layouts/footers/FooterOne";
import InstructorDetailsArea from "./InstructorDetailsArea";
import BreadcrumbTwo from "@/components/common/breadcrumb/BreadcrumbTwo";
import { useTranslation } from "react-i18next"; // N'oubliez pas d'importer useTranslation

const InstructorsDetails = () => {
  const { t } = useTranslation("common"); // Initialisez useTranslation

  return (
    <>
      <HeaderOne />
      <main className="main-area fix">
        <BreadcrumbTwo
          title="Robert Fox" // Le nom propre "Robert Fox" reste non traduit ici.
          // Choisissez l'une des options pour le sub_title :
          // Option 1: Réutiliser la clé existante pour "Instructors"
          sub_title={t("breadcrumb.instructorsSubTitle")}
          // Option 2: Utiliser la nouvelle clé plus spécifique (si vous l'avez ajoutée)
          // sub_title={t("breadcrumb.instructorDetailsSubTitle")}
        />
        <InstructorDetailsArea />
      </main>
      <FooterOne />
    </>
  );
};

export default InstructorsDetails;