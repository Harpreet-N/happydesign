import { SITE, absoluteAssetUrl, siteUrl } from "../config/site";
import type { Language } from "../context/LanguageContext";
import { localizeProject, projects } from "../data/projects";
import {
  getServiceBySlug,
  getServiceContent,
  getServiceSlugFromPath,
} from "../data/services";
import { localizedPath, projectPath, stripTrailingSlash } from "./routes";

type JsonLd = Record<string, unknown>;

export interface PageSeo {
  language: Language;
  title: string;
  description: string;
  /** Route path without language prefix, e.g. "/project/ochre". */
  path: string;
  type: "website" | "article";
  /** Absolute image URL for link previews. */
  image: string;
  noindex?: boolean;
  jsonLd: JsonLd[];
}

const META_ATTR = "data-seo-managed";

/** Shortens text to a search-result friendly length without cutting words. */
export function clip(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:–-]$/, "")}…`;
}

function pageUrl(path: string, language: Language): string {
  return siteUrl(localizedPath(path, language));
}

/* ---------- structured data ---------- */

export function buildPersonJsonLd(language: Language): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl("/")}#person`,
    name: SITE.fullName,
    alternateName: [SITE.name, SITE.brand],
    url: siteUrl("/"),
    image: absoluteAssetUrl(SITE.portrait),
    jobTitle: SITE.jobTitle[language],
    email: `mailto:${SITE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: language === "de" ? "Wien" : "Vienna",
      addressCountry: "AT",
    },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "FH St. Pölten" },
      { "@type": "CollegeOrUniversity", name: "FH Technikum Wien" },
    ],
    knowsLanguage: ["de", "en"],
    sameAs: SITE.sameAs,
    knowsAbout: [
      "UX Design",
      "UI Design",
      "Web Design",
      "Brand Identity",
      "Design Systems",
      "Frontend Development",
      "SEO",
    ],
  };
}

function buildWebsiteJsonLd(language: Language): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl("/")}#website`,
    name: SITE.brand,
    alternateName: `${SITE.fullName} Portfolio`,
    url: siteUrl("/"),
    inLanguage: language,
    publisher: { "@id": `${siteUrl("/")}#person` },
  };
}

function buildProjectListJsonLd(language: Language): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: language === "de" ? "Projekte & Case Studies" : "Projects & Case Studies",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: localizeProject(project, language).title,
      url: pageUrl(projectPath(project.slug), language),
    })),
  };
}

function buildBreadcrumbJsonLd(
  language: Language,
  trail: { name: string; path: string }[]
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path, language),
    })),
  };
}

/* ---------- one place that decides the SEO data of every page ---------- */

export function resolveSeo(pathname: string, language: Language): PageSeo {
  const path = stripTrailingSlash(pathname);
  const de = language === "de";
  const person = buildPersonJsonLd(language);
  const home = { name: de ? "Startseite" : "Home", path: "/" };
  const defaults = {
    language,
    type: "website" as const,
    image: absoluteAssetUrl(SITE.defaultOgImage),
  };

  const serviceSlug = getServiceSlugFromPath(path);
  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;
  if (serviceSlug && service) {
    const content = getServiceContent(service, language);
    return {
      ...defaults,
      title: content.seoTitle,
      description: clip(content.seoDescription),
      path: `/${serviceSlug}`,
      jsonLd: [
        person,
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: content.title,
          description: content.seoDescription,
          url: pageUrl(`/${serviceSlug}`, language),
          provider: { "@id": `${siteUrl("/")}#person` },
          areaServed: [
            { "@type": "City", name: de ? "Wien" : "Vienna" },
            { "@type": "Country", name: de ? "Österreich" : "Austria" },
          ],
        },
        buildBreadcrumbJsonLd(language, [home, { name: content.title, path: `/${serviceSlug}` }]),
      ],
    };
  }

  const projectSlug = path.match(/^\/project\/([^/]+)$/)?.[1];
  const project = projectSlug ? projects.find((item) => item.slug === projectSlug) : undefined;
  if (project) {
    const localized = localizeProject(project, language);
    const routePath = `/project/${project.slug}`;
    const image = absoluteAssetUrl(`/og/${project.slug}.jpg`);
    return {
      ...defaults,
      title: `${localized.title} | ${SITE.fullName}`,
      description: clip(localized.summary),
      path: routePath,
      type: "article",
      image,
      jsonLd: [
        person,
        {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: localized.title,
          headline: localized.title,
          description: localized.summary,
          url: pageUrl(routePath, language),
          image,
          inLanguage: language,
          dateCreated: localized.year,
          genre: localized.category,
          keywords: localized.tags.join(", "),
          creator: { "@id": `${siteUrl("/")}#person` },
          ...(localized.links?.[0]?.startsWith("http") ? { sameAs: localized.links[0] } : {}),
        },
        buildBreadcrumbJsonLd(language, [home, { name: localized.title, path: routePath }]),
      ],
    };
  }

  if (path === "/impressum") {
    return {
      ...defaults,
      title: de ? `Impressum | ${SITE.fullName}` : `Legal Notice | ${SITE.fullName}`,
      description: de
        ? "Impressum und rechtliche Informationen zum Portfolio von Harpreet Nehar."
        : "Legal notice and contact information for Harpreet Nehar's portfolio.",
      path,
      jsonLd: [person],
    };
  }

  if (path === "/datenschutz") {
    return {
      ...defaults,
      title: de ? `Datenschutz | ${SITE.fullName}` : `Privacy Policy | ${SITE.fullName}`,
      description: de
        ? "Datenschutzerklärung für das Portfolio von Harpreet Nehar."
        : "Privacy policy for Harpreet Nehar's portfolio website.",
      path,
      jsonLd: [person],
    };
  }

  return {
    ...defaults,
    title: SITE.title[language],
    description: SITE.description[language],
    path: "/",
    jsonLd: [person, buildWebsiteJsonLd(language), buildProjectListJsonLd(language)],
  };
}

/* ---------- head tags: one list, used by the build and in the browser ---------- */

type HeadTag =
  | { tag: "meta"; attr: "name" | "property"; key: string; content: string }
  | { tag: "link"; rel: string; href: string; hreflang?: string };

function headTags(seo: PageSeo): HeadTag[] {
  const canonical = pageUrl(seo.path, seo.language);
  const locale = seo.language === "de" ? "de_AT" : "en_US";
  const altLocale = seo.language === "de" ? "en_US" : "de_AT";
  const meta = (attr: "name" | "property", key: string, content: string): HeadTag => ({
    tag: "meta",
    attr,
    key,
    content,
  });

  return [
    meta("name", "description", seo.description),
    meta("name", "robots", seo.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"),
    meta("name", "author", SITE.fullName),
    meta("property", "og:title", seo.title),
    meta("property", "og:description", seo.description),
    meta("property", "og:type", seo.type),
    meta("property", "og:url", canonical),
    meta("property", "og:site_name", SITE.brand),
    meta("property", "og:locale", locale),
    meta("property", "og:locale:alternate", altLocale),
    meta("property", "og:image", seo.image),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", seo.title),
    meta("name", "twitter:description", seo.description),
    meta("name", "twitter:image", seo.image),
    { tag: "link", rel: "canonical", href: canonical },
    { tag: "link", rel: "alternate", hreflang: "de", href: pageUrl(seo.path, "de") },
    { tag: "link", rel: "alternate", hreflang: "en", href: pageUrl(seo.path, "en") },
    { tag: "link", rel: "alternate", hreflang: "x-default", href: pageUrl(seo.path, "de") },
  ];
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Head markup for the pre-rendered HTML files (see scripts/prerender.mjs). */
export function renderHeadHtml(seo: PageSeo): string {
  const lines = [`<title>${escapeHtml(seo.title)}</title>`];
  for (const item of headTags(seo)) {
    if (item.tag === "meta") {
      lines.push(
        `<meta ${item.attr}="${item.key}" content="${escapeHtml(item.content)}" ${META_ATTR}="true" />`
      );
    } else {
      const hreflang = item.hreflang ? ` hreflang="${item.hreflang}"` : "";
      lines.push(`<link rel="${item.rel}"${hreflang} href="${item.href}" ${META_ATTR}="true" />`);
    }
  }
  for (const data of seo.jsonLd) {
    lines.push(
      `<script type="application/ld+json" ${META_ATTR}="true">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`
    );
  }
  return lines.join("\n    ");
}

/** Keeps the head in sync while navigating inside the app. */
export function applyPageSeo(seo: PageSeo) {
  document.title = seo.title;
  document.head.querySelectorAll(`[${META_ATTR}]`).forEach((node) => node.remove());

  for (const item of headTags(seo)) {
    const element = document.createElement(item.tag);
    if (item.tag === "meta") {
      element.setAttribute(item.attr, item.key);
      element.setAttribute("content", item.content);
    } else {
      element.setAttribute("rel", item.rel);
      if (item.hreflang) element.setAttribute("hreflang", item.hreflang);
      element.setAttribute("href", item.href);
    }
    element.setAttribute(META_ATTR, "true");
    document.head.appendChild(element);
  }

  for (const data of seo.jsonLd) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute(META_ATTR, "true");
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }
}
