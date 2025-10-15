'use client';

import { useTranslation } from 'react-i18next';
import Image from "next/image";
import Link from "next/link";

// Import des icônes (chemins conservés tels quels)
import icon_1 from "@/assets/img/icons/map_marker.svg";
import icon_2 from "@/assets/img/icons/envelope.svg";
import icon_3 from "@/assets/img/icons/phone.svg";

/**
 * Composant HeaderTopOne - Barre d'informations supérieure multilingue
 * Affiche les coordonnées et réseaux sociaux d'Icare Groupe
 * @param {Object} props - Propriétés du composant
 * @param {boolean} [props.style] - Option de style du container
 */
const HeaderTopOne = ({ style }: { style?: boolean }) => {
  const { t } = useTranslation('common');

  return (
    <div className="tg-header__top">
      <div className={`container ${style ? "" : "custom-container"}`}>
        <div className="row">
          {/* ============================================ */}
          {/* Colonne gauche - Informations de contact */}
          {/* ============================================ */}
          <div className="col-lg-6">
            <ul className="tg-header__top-info list-wrap">
              
              {/* Bloc Adresse */}
              <li>
                <Image 
                  src={icon_1} 
                  alt={t('header.top.location_icon_alt')} 
                  width={16} 
                  height={16} 
                />
                <span>{t('header.top.address')}</span>
              </li>
              
              {/* Bloc Email */}
              <li>
                <Image 
                  src={icon_2} 
                  alt={t('header.top.email_icon_alt')} 
                  width={16} 
                  height={16} 
                />
                <Link href="mailto:contact@icare-groupe.com">
                  {t('header.top.email')}
                </Link>
              </li>
            </ul>
          </div>

          {/* ============================================ */}
          {/* Colonne droite - Téléphone et réseaux sociaux */}
          {/* ============================================ */}
          <div className="col-lg-6">
            <div className="tg-header__top-right">
              
              {/* Bloc Téléphone */}
              <div className="tg-header__phone">
                <Image 
                  src={icon_3} 
                  alt={t('header.top.phone_icon_alt')} 
                  width={16} 
                  height={16} 
                />
                <span>{t('header.top.contact_text')} </span>
                <Link href="tel:+2252522010158">{t('header.top.phone1')}</Link>
                <span> / </span>
                <Link href="tel:+2250103863838">{t('header.top.phone2')}</Link>
              </div>

              {/* Bloc Réseaux sociaux */}
              <ul className="tg-header__top-social list-wrap">
                <li>{t('header.top.follow_us')} :</li>
                <li><Link href="#"><i className="fab fa-facebook-f"></i></Link></li>
                <li><Link href="#"><i className="fab fa-twitter"></i></Link></li>
                <li><Link href="#"><i className="fab fa-whatsapp"></i></Link></li>
                <li><Link href="#"><i className="fab fa-linkedin-in"></i></Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTopOne;