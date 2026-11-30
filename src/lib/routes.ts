import type { Language } from "../context/LanguageContext";

/** English pages live under this prefix; German is the default at the root. */
export const EN_PREFIX = "/en";

/** "/project/x/" -> "/project/x", "/" stays "/". */
export function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.replace(/\/+$/, "") || "/";
  }
  return pathname;
}

/** Every page is served from a folder, so links and canonicals end with a slash. */
export function withTrailingSlash(pathname: string): string {
  if (pathname === "/" || pathname.endsWith("/")) return pathname;
  return `${pathname}/`;
}

/** Language of a full browser path (including the /en prefix). */
export function languageFromPath(fullPath: string): Language {
  return fullPath === EN_PREFIX || fullPath.startsWith(`${EN_PREFIX}/`) ? "en" : "de";
}

/** Full path for a route in a language: ("/project/x", "en") -> "/en/project/x/". */
export function localizedPath(routePath: string, language: Language): string {
  const clean = withTrailingSlash(stripTrailingSlash(routePath || "/"));
  if (language === "en") {
    return clean === "/" ? `${EN_PREFIX}/` : `${EN_PREFIX}${clean}`;
  }
  return clean;
}

export function projectPath(slug: string): string {
  return `/project/${slug}/`;
}
