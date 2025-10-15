"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import menu_data from "@/data/home-data/MenuData";
import { useState } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { useTranslation } from "react-i18next";

const MobileMenu = () => {
  const pathname = usePathname();
  const { isAuthenticated, hasRole, logout } = useAuth();
  const { t } = useTranslation("common");

  const [navTitle, setNavTitle] = useState("");
  const [subNavTitle, setSubNavTitle] = useState("");

  const isActive = (href: string) => pathname === href;

  const openMobileMenu = (menu: any) => {
    setNavTitle(navTitle === menu ? "" : menu);
  };

  const openMobileSubMenu = (sub_m: any) => {
    setSubNavTitle(subNavTitle === sub_m ? "" : sub_m);
  };

  const canAccess = (item: any): boolean => {
    if (item.authRequired && !isAuthenticated) return false;
    if (item.guestOnly && isAuthenticated) return false;
    if (item.rolesAllowed && !item.rolesAllowed.some((role: string) => hasRole(role))) return false;
    return true;
  };

  const getDashboardLink = () => {
    if (hasRole("admin") || hasRole("super_admin")) {
      return "http://localhost:8000/admin/dashboard"; // lien Laravel admin
    }
    if (hasRole("instructor")) {
      return "/instructor-dashboard";
    }
    if (hasRole("student")) {
      return "/student-dashboard";
    }
    return "/"; // fallback
  };

  return (
    <ul className="navigation">
      {menu_data
        .filter(canAccess)
        .map((menu) => (
          <li
            key={menu.id}
            className={`menu-item-has-children ${pathname.startsWith(menu.link) ? "active" : ""}`}
          >
            <Link href={menu.link}>{t(`menu.${menu.title}`)}</Link>

            {menu.sub_menus && (
              <ul
                className={`sub-menu ${menu.menu_class}`}
                style={{ display: navTitle === menu.title ? "block" : "none" }}
              >
                {menu.sub_menus
                  .filter(canAccess)
                  .map((sub_m) => (
                    <li
                      key={sub_m.id}
                      className={`${sub_m.dropdown ? "menu-item-has-children" : ""} ${
                        pathname.startsWith(sub_m.link) ? "active" : ""
                      }`}
                    >
                      <Link href={sub_m.link}>{t(`menu.${sub_m.title}`)}</Link>

                      {sub_m.mega_menus && (
                        <ul
                          className="sub-menu"
                          style={{
                            display: subNavTitle === sub_m.title ? "block" : "none",
                          }}
                        >
                          {sub_m.mega_menus
                            .filter(canAccess)
                            .map((mega_m) => (
                              <li
                                key={mega_m.id}
                                className={pathname === mega_m.link ? "active" : ""}
                              >
                                <Link href={mega_m.link}>{t(`menu.${mega_m.title}`)}</Link>
                              </li>
                            ))}
                        </ul>
                      )}

                      {sub_m.mega_menus && (
                        <div
                          className={`dropdown-btn ${subNavTitle === sub_m.title ? "open" : ""}`}
                          onClick={() => openMobileSubMenu(sub_m.title)}
                        >
                          <span className="plus-line"></span>
                        </div>
                      )}
                    </li>
                  ))}
              </ul>
            )}

            {menu.sub_menus && (
              <div
                className={`dropdown-btn ${navTitle === menu.title ? "open" : ""}`}
                onClick={() => openMobileMenu(menu.title)}
              >
                <span className="plus-line"></span>
              </div>
            )}
          </li>
        ))}

      {/* ✅ Ajout du Dashboard si connecté */}
      {isAuthenticated && (
        <li>
          <Link href={getDashboardLink()}>
            {t("menu.myspace")}
          </Link>
        </li>
      )}

      {/* ✅ Ajout du bouton Déconnexion si connecté */}
      {isAuthenticated && (
        <li>
          <button
            onClick={logout}
            className="mobile-logout-btn"
            style={{
              background: "transparent",
              border: "none",
              color: "inherit",
              padding: "10px 15px",
              textAlign: "left",
              width: "100%",
            }}
          >
            {t("menu.logout")}
          </button>
        </li>
      )}
    </ul>
  );
};

export default MobileMenu;
