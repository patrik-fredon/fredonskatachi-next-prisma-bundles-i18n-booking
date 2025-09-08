"use client";

import { useState, useEffect, createContext, useContext, ReactNode } from "react";

interface LanguageContextType {
  language: "en" | "cs";
  toggleLanguage: () => void;
  setLanguage: (lang: "en" | "cs") => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<"en" | "cs">("en");

  useEffect(() => {
    // Get language from localStorage or default to 'en'
    const savedLanguage = (localStorage.getItem("language") as "en" | "cs") || "en";
    setLanguage(savedLanguage);
  }, []);

  const toggleLanguage = () => {
    const newLanguage = language === "en" ? "cs" : "en";
    setLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  const setLanguageDirect = (lang: "en" | "cs") => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage: toggleLanguage, setLanguage: setLanguageDirect }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}