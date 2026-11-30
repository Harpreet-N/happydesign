import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { localizedPath } from "../lib/routes";

export type Language = "de" | "en";

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

/**
 * The language comes from the URL: German at the root, English under /en.
 * Switching language loads the same page at its other address, so every
 * language version has its own link that can be shared and indexed.
 */
export function LanguageProvider({
  children,
  language = "de",
}: {
  children: ReactNode;
  language?: Language;
}) {
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => {
    const setLanguage = (next: Language) => {
      if (next === language || typeof window === "undefined") return;
      const current = window.location.pathname.replace(/^\/en(?=\/|$)/, "") || "/";
      window.location.assign(localizedPath(current, next) + window.location.hash);
    };
    return {
      language,
      setLanguage,
      toggleLanguage: () => setLanguage(language === "de" ? "en" : "de"),
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
