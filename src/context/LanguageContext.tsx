'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, TranslationData, translations } from '@/translations/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationData;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: translations.en,
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    // Keep layout strictly LTR even when Arabic is selected
    // As explicitly requested: "when changing to arab don't flip the page"
    document.documentElement.setAttribute('dir', 'ltr');

    const saved = localStorage.getItem('vtirne_portfolio_lang');
    if (saved === 'en' || saved === 'fr' || saved === 'ar') {
      setLanguageState(saved);
      document.documentElement.setAttribute('lang', saved);
    } else {
      document.documentElement.setAttribute('lang', 'en');
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('vtirne_portfolio_lang', lang);
    document.documentElement.setAttribute('lang', lang);
    // Guarantee dir remains strictly LTR regardless of language
    document.documentElement.setAttribute('dir', 'ltr');
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
