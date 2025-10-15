// src/layouts/headers/menu/NavMenu.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import menu_data from "@/data/home-data/MenuData";
import { useAuth } from "../../../../src/providers/AuthProvider";

const NavMenu = () => {
  const pathname = usePathname();
  const { t } = useTranslation("common");
  const { isAuthenticated, hasRole } = useAuth();

  const isActive = (href: string) => pathname === href;

  // Fonction récursive pour vérifier si un élément de menu ou l'un de ses enfants est actif
  const isAnyChildActive = (menuItem: any): boolean => {
    if (isActive(menuItem.link)) return true;

    if (menuItem.sub_menus) {
      for (const subMenu of menuItem.sub_menus) {
        if (isAnyChildActive(subMenu)) return true;
      }
    }
    return false;
  };

  // Fonction pour déterminer si un élément de menu doit être affiché
  const shouldShowMenuItem = (item: any) => {
    if (item.guestOnly) return !isAuthenticated;
    if (item.authRequired && !isAuthenticated) return false;
    if (item.rolesAllowed?.length && !item.rolesAllowed.some(role => hasRole(role))) return false;
    return true;
  };

  // Composant récursif pour rendre les sous-menus
  const renderSubMenus = (sub_menus: any[], parentMenuId: number, level: number = 1) => {
    return (
      <ul className={`sub-menu ${level > 1 ? 'sub-sub-menu' : ''}`}> {/* Ajoute une classe pour les sous-sous-menus */}
        {sub_menus.map((sub_m) => {
          if (!shouldShowMenuItem(sub_m)) return null;

          const hasNestedSubMenu = sub_m.sub_menus && sub_m.sub_menus.length > 0;

          return (
            <li
              key={sub_m.id}
              className={`${hasNestedSubMenu ? "menu-item-has-children" : ""} ${isActive(sub_m.link) || isAnyChildActive(sub_m) ? "active" : ""}`}
            >
              {sub_m.link.startsWith('http') ? (
                <a href={sub_m.link} target="_blank" rel="noopener noreferrer">
                  {t(`menu.${sub_m.title.toLowerCase()}`)}
                </a>
              ) : (
                <Link href={sub_m.link}>
                  {t(`menu.${sub_m.title.toLowerCase()}`)}
                </Link>
              )}
              {hasNestedSubMenu && renderSubMenus(sub_m.sub_menus, sub_m.id, level + 1)}
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <ul className="navigation">
      {menu_data.map((menu) => {
        if (!shouldShowMenuItem(menu)) return null;

        const hasSubMenu = menu.sub_menus && menu.sub_menus.length > 0;

        return (
          <li
            key={menu.id}
            className={`${hasSubMenu ? "menu-item-has-children" : ""} ${isAnyChildActive(menu) ? "active" : ""}`}
          >
            {menu.link.startsWith('http') ? (
              <a href={menu.link} target="_blank" rel="noopener noreferrer">
                {t(`menu.${menu.title.toLowerCase()}`)}
              </a>
            ) : (
              <Link href={menu.link}>{t(`menu.${menu.title.toLowerCase()}`)}</Link>
            )}

            {hasSubMenu && renderSubMenus(menu.sub_menus, menu.id)}
          </li>
        );
      })}
    </ul>
  );
};

export default NavMenu;