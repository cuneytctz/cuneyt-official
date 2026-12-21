
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import tr from "../locales/tr";
import ru from "../locales/ru";
import kz from "../locales/kz";
import en from "../locales/en";
import { htmlLanguages } from "../lib/i18n";

const languages = { tr, ru, kz, en };

export type Language = keyof typeof languages;

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof tr;
};

const LanguageContext =
  createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  children,
  initialLanguage,
}: {
  children: ReactNode;
  initialLanguage?: Language;
}) {
  const [savedLanguage, setLanguageState] =
    useState<Language>(initialLanguage ?? "tr");

  const language = initialLanguage ?? savedLanguage;

  useEffect(() => {
    if (initialLanguage) return;

    const saved = window.localStorage.getItem(
      "site-language"
    ) as Language | null;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved && saved in languages) setLanguageState(saved);
  }, [initialLanguage]);

  useEffect(() => {
    document.documentElement.lang = htmlLanguages[language];
    window.localStorage.setItem("site-language", language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: languages[language] as typeof tr,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
