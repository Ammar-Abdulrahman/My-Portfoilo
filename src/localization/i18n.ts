"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

const STORAGE_KEY = "portfolio-lang";

const getInitialLang = () => {
  if (typeof window === "undefined") return "en";
  return localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";
};

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    lng: getInitialLang(),
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });
}

const applyDocumentDirection = (lang: string) => {
  if (typeof document === "undefined") return;
  const dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  localStorage.setItem(STORAGE_KEY, lang);
};

if (typeof window !== "undefined") {
  applyDocumentDirection(i18n.language);
  i18n.on("languageChanged", applyDocumentDirection);
}

export default i18n;
