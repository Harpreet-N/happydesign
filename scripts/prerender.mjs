/**
 * Writes a real HTML file for every page and language after `vite build`.
 *
 * Why: GitHub Pages only knows files. Without this, every address except "/"
 * is answered with the 404 fallback (HTTP status 404), which search engines
 * do not index. With it, each case study and service page has its own file
 * with its own title, description, canonical URL and content.
 *
 * It also writes sitemap.xml from the same list of pages, so new projects
 * are added to the sitemap automatically.
 */
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const server = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);
const { routes, languages, renderPage, localizedPath, siteUrl, SITE } = server;

const template = await readFile(path.join(dist, "index.html"), "utf8");
const HEAD = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) {
  throw new Error("index.html is missing the <!--seo:start--> block or the #root element");
}

const exists = (file) => access(file).then(() => true, () => false);
const fallbackImage = siteUrl(SITE.defaultOgImage);

// The untouched shell is the fallback for unknown addresses.
await writeFile(
  path.join(dist, "404.html"),
  template.replace(HEAD, '<title>Seite nicht gefunden | Happydesign</title>\n    <meta name="robots" content="noindex" />')
);

let count = 0;
for (const route of routes) {
  for (const language of languages) {
    const { html, seo, head: renderedHead } = renderPage(route, language);
    let head = renderedHead;

    // Link previews need an image that exists. Fall back to the general one.
    const imagePath = new URL(seo.image).pathname;
    if (!(await exists(path.join(dist, imagePath)))) {
      head = head.split(seo.image).join(fallbackImage);
    }

    const page = template
      .replace(/<html lang="[^"]*"/, `<html lang="${language}"`)
      .replace(HEAD, head)
      .replace(ROOT, `<div id="root">${html}</div>`);

    const file = path.join(dist, localizedPath(route, language), "index.html");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, page);
    count += 1;
  }
}

const today = new Date().toISOString().slice(0, 10);
const priority = (route) =>
  route === "/" ? "1.0" : route.startsWith("/project/") ? "0.8" : /impressum|datenschutz/.test(route) ? "0.2" : "0.7";

const urls = routes.flatMap((route) =>
  languages.map((language) => {
    const alternates = [...languages.map((l) => [l, l]), ["x-default", "de"]]
      .map(([hreflang, l]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${siteUrl(localizedPath(route, l))}" />`)
      .join("\n");
    return `  <url>\n    <loc>${siteUrl(localizedPath(route, language))}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n    <priority>${priority(route)}</priority>\n  </url>`;
  })
);

await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`
);

console.log(`Pre-rendered ${count} pages and wrote sitemap.xml with ${urls.length} URLs.`);
