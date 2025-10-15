"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import Image from "next/image";
import menu_data from "@/data/home-data/MenuData";
import { useAuth } from "@/providers/AuthProvider";

import logo from "@/assets/img/logo/log11.png";

const FooterCommon = () => {
  const { t } = useTranslation("common");
  const { isAuthenticated, hasRole, logout, user } = useAuth();

  const canAccess = (item: any): boolean => {
    if (item.authRequired && !isAuthenticated) return false;
    if (item.guestOnly && isAuthenticated) return false;
    if (item.rolesAllowed && !item.rolesAllowed.some((role: string) => hasRole(role))) return false;
    return true;
  };

  const getDashboardLink = (): string => {
    if (!user) return "/login";
    if (hasRole("admin") || hasRole("super_admin")) return "http://localhost:8000/admin/dashboard";
    if (hasRole("instructor")) return "/instructor-dashboard";
    return "/student-dashboard";
  };

  return (
    <>
      {/* Colonne 1 : Logo + Description */}
      <div className="col-xl-3 col-lg-4 col-md-6">
        <div className="footer__widget">
          <div className="logo mb-3">
            <Link href="/">
              <Image src={logo} width={250} alt="Logo du Groupe Icare" />
            </Link>
          </div>
          <div className="footer__content">
            <p>{t("footerCommon.description")}</p>
          </div>
        </div>
      </div>

      {/* Colonne 2 : Liens utiles (du menu) */}
      <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
        <div className="footer__widget">
          <h4 className="footer__widget-title">{t("footerCommon.usefulLinksTitle")}</h4>
          <div className="footer__link">
            <ul className="list-wrap">
              {menu_data
                .filter(canAccess)
                .slice(0, 5)
                .map((item) => (
                  <li key={item.id}>
                    <Link href={item.link}>{t(`menu.${item.title}`)}</Link>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>

      

      {/* Colonne 4 : Mon espace (si connecté) */}
      {isAuthenticated && (
        <div className="col-xl-3 col-lg-4 col-md-6">
          <div className="footer__widget">
            <h4 className="footer__widget-title">{t("footerCommon.mySpaceTitle")}</h4>
            <div className="footer__link">
              <ul className="list-wrap">
                <li>
                  <Link href={getDashboardLink()}>{t("menu.myspace")}</Link>
                </li>
                <li>
                  <button
                    onClick={logout}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "inherit",
                      padding: "8px 0",
                      width: "100%",
                      textAlign: "left",
                    }}
                  >
                    {t("menu.logout")}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FooterCommon;
