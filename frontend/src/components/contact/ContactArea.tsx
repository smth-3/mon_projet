"use client";
// components/ContactArea.js (ou ContactArea.tsx)
import ContactForm from "@/forms/ContactForm";
import InjectableSvg from "@/hooks/InjectableSvg";
import Link from "next/link";
import { useTranslation } from "react-i18next"; // Importez useTranslation

const ContactArea = () => {
  // Initialisez la fonction 't' pour accéder aux traductions du namespace 'common'
  const { t } = useTranslation("common");

  return (
    <section className="contact-area section-py-120">
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="contact-info-wrap">
              <ul className="list-wrap">
                <li>
                  <div className="icon">
                    <InjectableSvg
                      src="assets/img/icons/map.svg"
                      alt="img"
                      className="injectable"
                    />
                  </div>
                  <div className="content">
                    {/* Utilisez la clé de traduction pour le titre de l'adresse */}
                    <h4 className="title">{t("contactPage.addressTitle")}</h4>
                    {/* Utilisez la clé de traduction pour le texte de l'adresse */}
                    <p>{t("contactPage.addressText")}</p>
                  </div>
                </li>
                <li>
                  <div className="icon">
                    <InjectableSvg
                      src="assets/img/icons/contact_phone.svg"
                      alt="img"
                      className="injectable"
                    />
                  </div>
                  <div className="content">
                    {/* Utilisez la clé de traduction pour le titre du téléphone */}
                    <h4 className="title">{t("contactPage.phoneTitle")}</h4>
                    {/* Pour les numéros de téléphone, nous les extrayons de footerCommon.phone */}
                    <Link href="tel:+2252522010158">
                      {t("footerCommon.phone").split(" / ")[1]?.trim()}
                    </Link>
                    <Link href="tel:+2250103863838">
                      {t("footerCommon.phone").split(" / ")[0]?.trim()}
                    </Link>
                  </div>
                </li>
                <li>
                  <div className="icon">
                    <InjectableSvg
                      src="assets/img/icons/emial.svg"
                      alt="img"
                      className="injectable"
                    />
                  </div>
                  <div className="content">
                    {/* Utilisez la clé de traduction pour le titre de l'e-mail */}
                    <h4 className="title">{t("contactPage.emailTitle")}</h4>
                    {/* Utilisez la clé de traduction pour l'adresse e-mail */}
                    <Link href="mailto:contact@icare-formations.com">
                      {t("footerCommon.email")}
                    </Link>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="contact-form-wrap">
              {/* Utilisez la clé de traduction pour le titre du formulaire */}
              <h4 className="title">{t("contactPage.sendMessageTitle")}</h4>
              {/* Utilisez la clé de traduction pour la notice des champs obligatoires */}
              <p>{t("contactPage.requiredFieldsNotice")}</p>
              <ContactForm />
              <p className="ajax-response mb-0"></p>
            </div>
          </div>
        </div>
        <div className="contact-map">
          {/* L'URL de la carte reste la même car elle ne dépend pas de la langue du texte */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.953835473722!2d-4.008985585231737!3d6.602521895240212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1edb0a2b5e2d1%3A0x6b8d4e9c7d4e9c7d!2sAttoban%20Doraville%2C%20Abidjan!5e0!3m2!1sfr!2sci!4v1700000000000!5m2!1sfr!2sci"
            style={{ border: "0" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactArea;