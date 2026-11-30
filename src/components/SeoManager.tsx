import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { applyPageSeo, resolveSeo } from "../lib/seo";

/** Updates title, meta tags and structured data on every route change. */
export function SeoManager() {
  const location = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    applyPageSeo(resolveSeo(location.pathname, language));
  }, [language, location.pathname]);

  return null;
}
