import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import type { Language } from "./context/LanguageContext";
import { projects } from "./data/projects";
import { serviceSlugs } from "./data/services";
import { renderHeadHtml, resolveSeo } from "./lib/seo";
import { EN_PREFIX, localizedPath, projectPath } from "./lib/routes";
import { SITE, siteUrl } from "./config/site";

/** Every page of the site, as route paths without language prefix. */
export const routes: string[] = [
  "/",
  ...projects.map((project) => projectPath(project.slug)),
  ...serviceSlugs.map((slug) => `/${slug}/`),
  "/impressum/",
  "/datenschutz/",
];

export const languages: Language[] = ["de", "en"];

export { localizedPath, siteUrl, SITE, projects };

export function renderPage(route: string, language: Language) {
  const seo = resolveSeo(route, language);
  const html = renderToString(
    <StrictMode>
      <StaticRouter
        location={localizedPath(route, language)}
        basename={language === "en" ? EN_PREFIX : undefined}
      >
        <App language={language} />
      </StaticRouter>
    </StrictMode>
  );
  return { html, head: renderHeadHtml(seo), seo };
}
