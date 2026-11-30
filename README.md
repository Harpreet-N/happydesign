# Happydesign Portfolio

Portfolio of Harpreet Nehar, live at https://happydesign.at (GitHub Pages).

## Commands

- `npm install` – install dependencies
- `npm run dev` – local development
- `npm run build` – build the site into `dist/`
- `npm run deploy` – build and publish to GitHub Pages

## How the site is put together

- **Projects** live in `src/data/projects.ts` (English) and `src/data/projectTranslations.ts` (German).
  The newest project goes first. Screenshot covers use `coverFit: "cover"`, logos need nothing.
- **Languages**: German at `/`, English at `/en/`. The language switch links to the same page in the other language.
- **SEO**: titles, descriptions, canonical links and structured data for every page are decided in `src/lib/seo.ts`.
  Site-wide texts and the domain are in `src/config/site.ts`.
- **Build**: after the normal Vite build, `scripts/prerender.mjs` writes a real HTML file for every page and
  language and generates `sitemap.xml`. New projects and services are picked up automatically.
- **Link preview images** are in `public/og/<project-slug>.jpg` (1200×630). A project without one uses `public/og/home.jpg`.
- **Images**: use WebP, at most about 1800 px wide. Videos as MP4 (H.264).
