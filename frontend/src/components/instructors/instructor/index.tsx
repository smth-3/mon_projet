//src/app/instructors/page.tsx
"use client";
import HeaderOne from "@/layouts/headers/HeaderOne";
import FooterOne from "@/layouts/footers/FooterOne";
import BreadcrumbOne from "@/components/common/breadcrumb/BreadcrumbOne";
import InstructorArea from "./InstructorArea";
import { useTranslation } from "react-i18next"; // N'oubliez pas d'importer useTranslation

const Instructors = () => {
  const { t } = useTranslation("common"); // Initialisez useTranslation

  return (
    <>
      {/* <HeaderOne /> */}
      <main className="main-area fix">
        <BreadcrumbOne
          // Utilisez les clés de traduction pour le titre et le sous-titre des instructeurs
          title={t("breadcrumb.instructorsTitle")}
          sub_title={t("breadcrumb.instructorsSubTitle")}
        />
        <InstructorArea />
      </main>
      {/* <FooterOne /> */}
    </>
  );
};

export default Instructors;