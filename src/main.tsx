import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/space-grotesk/wght.css'
import App from './App.tsx'
import { EN_PREFIX, languageFromPath } from './lib/routes'
import "./styles/globals.css";

// German lives at the root, English under /en. The router gets the prefix as
// its base, so every route and link inside the app stays language-neutral.
const language = languageFromPath(window.location.pathname)
const container = document.getElementById('root')!

const app = (
  <StrictMode>
    <BrowserRouter basename={language === 'en' ? EN_PREFIX : undefined}>
      <App language={language} />
    </BrowserRouter>
  </StrictMode>
)

// Pages are pre-rendered at build time (scripts/prerender.mjs). If the HTML is
// already there, attach to it; otherwise (404 fallback, dev server) render fresh.
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
