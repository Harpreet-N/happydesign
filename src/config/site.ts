export const SITE = {
  /** Short name used in copy and UI. */
  name: "Harpreet",
  /** Full name, used where people search for it: titles, structured data. */
  fullName: "Harpreet Nehar",
  brand: "Happydesign",
  title: {
    de: "Harpreet Nehar | UX/UI- & Webdesigner in Wien – Happydesign",
    en: "Harpreet Nehar | UX/UI & Web Designer in Vienna – Happydesign",
  },
  description: {
    de: "UX/UI-, Web- und Brand-Designer aus Wien. Ich gestalte und entwickle Websites, Apps und Marken. Case Studies ansehen und Projekt anfragen.",
    en: "UX/UI, web and brand designer based in Vienna. I design and build websites, apps and brand identities. Browse the case studies and get in touch.",
  },
  jobTitle: {
    de: "UX/UI- & Webdesigner",
    en: "UX/UI & Web Designer",
  },
  /** The domain the site is served from. Canonicals, sitemap and social tags are built from it. */
  url: "https://happydesign.at",
  email: "harpreetneharyt@gmail.com",
  location: "Vienna, Austria",
  portrait: "/img/harpreet-nehar.jpg",
  defaultOgImage: "/og/home.jpg",
  sameAs: [
    "https://www.linkedin.com/in/harpreet-nehar-05575118a/",
    "https://www.instagram.com/happysspace/",
  ],
  whatsapp: "https://wa.me/4369918211764",
} as const;

export function siteUrl(path = ""): string {
  const base = SITE.url.replace(/\/$/, "");
  if (!path) return `${base}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function absoluteAssetUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return siteUrl(normalized);
}
