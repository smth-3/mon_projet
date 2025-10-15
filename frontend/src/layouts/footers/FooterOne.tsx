"use client";

import { useTranslation } from "next-i18next";
import Social from "@/components/common/Social";
import FooterCommon from "./FooterCommon";
import Image from "next/image";
import Link from "next/link";

import icon_1 from "@/assets/img/others/google-play.svg";
import icon_2 from "@/assets/img/others/apple-store.svg";

const FooterOne = ({ style, style_2 }: any) => {
  const { t } = useTranslation("common");

  return (
    <footer className={`footer__area ${style_2 ? "footer__area-five" : style ? "footer__area-two" : ""}`}>
      <div className={`footer__top ${style_2 ? "footer__top-three" : ""}`}>
        <div className="container">
          <div className="row">
            {/* Colonne 1 à 3 : via FooterCommon */}
            <FooterCommon />

            {/* Colonne 4 : Contact et réseaux sociaux */}
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="footer__widget">
                <h4 className="footer__widget-title">{t("footer.contactTitle")}</h4>
                <div className="footer__contact-content">
                  <p>{t("footer.contactDesc")}</p>
                  <ul className="list-wrap footer__social">
                    <Social />
                  </ul>
                </div>

                {/* App download buttons (désactivés) */}
                {/* 
                <div className="app-download">
                  <Link href="#"><Image src={icon_1} alt="Google Play" /></Link>
                  <Link href="#"><Image src={icon_2} alt="App Store" /></Link>
                </div> 
                */}
              </div>
            </div>
          </div>
        </div>

        {style_2 && (
          <div
            className="footer__shape"
            style={{ backgroundImage: `url(/assets/img/others/h8_footer_shape.svg)` }}
          ></div>
        )}
      </div>

      <div className={`footer__bottom ${style_2 ? "footer__bottom-four" : ""}`}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-7">
              <div className="copy-right-text">
                <p>© {new Date().getFullYear()} Groupe Icare - {t("footer.rightsReserved")}</p>
              </div>
            </div>
            <div className="col-md-5">
              <div className="footer__bottom-menu">
                <ul className="list-wrap">
                  <li><Link href="/mentions-legales">{t("footer.terms")}</Link></li>
                  <li><Link href="/confidentialite">{t("footer.privacy")}</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterOne;
