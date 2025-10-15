"use client";
import Link from "next/link";
import HeaderTopOne from "./menu/HeaderTopOne";
import Image from "next/image";
import NavMenu from "./menu/NavMenu";
import React, { useState, useCallback } from "react";
import UseSticky from "@/hooks/UseSticky";
import MobileSidebar from "./menu/MobileSidebar";
import InjectableSvg from "@/hooks/InjectableSvg";
import dynamic from "next/dynamic";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../src/providers/AuthProvider";
import HeaderBtnLang from "./menu/HeaderBtnLang";
import 'react-toastify/dist/ReactToastify.css';


const TotalCart = dynamic(() => import("@/components/common/TotalCart"), { ssr: false });
const TotalWishlist = dynamic(() => import("@/components/common/TotalWishlist"), { ssr: false });

import logo from "@/assets/img/logo/logo11.png";

const HeaderOne = () => {
  const { t } = useTranslation("common");
  const { sticky } = UseSticky();
  const [isActive, setIsActive] = useState(false);
  const { isAuthenticated, user, hasRole, logout } = useAuth();

  const getMySpaceLink = useCallback(() => {
    if (!user) return "/login";
    if (hasRole("admin") || hasRole("super_admin")) return "http://localhost:8000/admin/dashboard";
    if (hasRole("instructor")) return "/instructor-dashboard";
    return "/student-dashboard";
  }, [user, hasRole]);

  return (
    <>
      <header>
        <HeaderTopOne />
        <div id="header-fixed-height"></div>
        <div id="sticky-header" className={`tg-header__area ${sticky ? "sticky-menu" : ""}`}>
          <div className="container custom-container">
            <div className="row">
              <div className="col-12">
                <div className="tgmenu__wrap">
                  <nav className="tgmenu__nav">
                    {/* Logo */}
                    <div className="logo">
                      <Link href="/">
                        <Image src={logo} alt="Logo" width={160} priority />
                      </Link>
                    </div>

                    {/* Menu principal */}
                    <div className="tgmenu__navbar-wrap tgmenu__main-menu d-none d-xl-flex">
                      <NavMenu />
                    </div>

                    {/* Actions desktop (langue, panier, wishlist, login/logout) */}
                    <div className="tgmenu__action d-none d-lg-flex">
                      <ul className="list-wrap">
                        {/* Bouton langue (affiché uniquement à partir de lg) */}
                        <li>
                          <HeaderBtnLang />
                        </li>

                        {/* Panier */}
                        <li className="mini-cart-icon">
                          <Link href="/cart" className="cart-count">
                            <InjectableSvg src="/assets/img/icons/cart.svg" className="injectable" alt="cart" />
                            <TotalCart />
                          </Link>
                        </li>

                        {/* Wishlist */}
                        <li className="wishlist-icon">
                          <Link href="/wishlist" className="cart-count">
                            <InjectableSvg src="/assets/img/icons/heart.svg" className="injectable" alt="wishlist" />
                            <TotalWishlist />
                          </Link>
                        </li>

                        {/* Login / Espace utilisateur */}
                        <li className="header-btn login-btn">
                          {isAuthenticated ? (
                            <div className="d-flex align-items-center">
                              {(hasRole("admin") || hasRole("super_admin")) ? (
                                <a
                                  href="http://localhost:8000/admin/dashboard"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="tg-btn-2 -btn-border mr-10"
                                >
                                  {t("menu.admin_panel")}
                                </a>
                              ) : (
                                <Link
                                  href={getMySpaceLink()}
                                  className="tg-btn-2 -btn-border mr-10"
                                >
                                  {t("menu.myspace")}
                                </Link>
                              )}
                              <button
                                onClick={logout}
                                className="tg-btn-2 -btn-border logout-btn"
                              >
                                {t("menu.logout")}
                              </button>
                            </div>
                          ) : (
                            <Link href="/login" className="tg-btn-2 -btn-border">
                              {t("menu.login")}
                            </Link>
                          )}
                        </li>
                      </ul>
                    </div>

                    {/* Actions mobile (langue et login) */}
                    <div className="mobile-login-btn d-flex align-items-center gap-2 d-lg-none">
                      <HeaderBtnLang />
                      {!isAuthenticated ? (
                        <Link href="/login">
                          <InjectableSvg src="/assets/img/icons/user.svg" alt="user" className="injectable" />
                        </Link>
                      ) : (
                        <div className="placeholder-icon" style={{ width: "15px" }}></div> // Ajoute un espace vide
                      )}
                    </div>


                    {/* Bouton menu mobile */}
                    <div onClick={() => setIsActive(true)} className="mobile-nav-toggler">
                      <i className="tg-flaticon-menu-1"></i>
                    </div>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar mobile */}
      <MobileSidebar isActive={isActive} setIsActive={setIsActive} />
    </>
  );
};

export default HeaderOne;
