'use client';

import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const HeaderBtnLang = () => {
  const { i18n } = useTranslation();
  const router = useRouter();
  const [currentLang, setCurrentLang] = useState(i18n.language);

  useEffect(() => {
    setCurrentLang(i18n.language);
  }, [i18n.language]);

  const toggleLanguage = async () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    await i18n.changeLanguage(newLang);
    router.refresh();
  };

  const displayLang = currentLang === 'fr' ? 'EN' : 'FR';

  return (
    <button
      onClick={toggleLanguage}
      className="btn btn-outline-primary rounded-pill px-4 py-2"
    >
      {displayLang}
    </button>
  );
};

export default HeaderBtnLang;
