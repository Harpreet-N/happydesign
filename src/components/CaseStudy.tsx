import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { projectPath } from "../lib/routes";
import { localizeProject, type Project, projects } from "../data/projects";
import { Button } from "./ui/button";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../context/LanguageContext";

interface CaseStudyProps {}

export function CaseStudy({}: CaseStudyProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project: Project | null = projects.find((p) => p.slug === slug) ?? null;
  const [isLoaded, setIsLoaded] = useState(true);
  const isFirstRender = useRef(true);
  const [scrollY, setScrollY] = useState(0);
  const { language } = useLanguage();

  // Single source of truth for vertical start offset
  const BASE_Y = 40; // keep consistent with other sections

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!slug) return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    // Short fade when switching between case studies
    setIsLoaded(false);
    const timer = setTimeout(() => setIsLoaded(true), 100);
    window.scrollTo({ top: 0, behavior: "auto" });
    return () => clearTimeout(timer);
  }, [slug]);

  // additive translateY helper honoring BASE_Y + optional parallax multiplier
  const ty = (mult = 0, extra = 0) =>
    `translateY(${BASE_Y + scrollY * mult + extra}px)`;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-yellow">
        <div className="text-center">
          <div className="bg-white border-2 border-black p-8 brutal-shadow-lg">
            <h1 className="font-grotesk text-black mb-4">
              {language === "de" ? "Projekt nicht gefunden" : "Project Not Found"}
            </h1>
            <Button
              onClick={() => navigate('/')}
              className="bg-black text-white border-2 border-black font-grotesk font-bold uppercase tracking-wide hover:bg-yellow hover:text-black transition-all duration-300 brutal-shadow-sm"
            >
              <ArrowLeft className="mr-2 size-4" />
              {language === "de" ? "Zurück zu Arbeiten" : "Back to Work"}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const currentIndex = projects.findIndex(
    (p) => p.slug === slug,
  );
  const prevProjectRaw =
    currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProjectRaw =
    currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null;
  const localizedProject = localizeProject(project, language);
  const prevProject = prevProjectRaw ? localizeProject(prevProjectRaw, language) : null;
  const nextProject = nextProjectRaw ? localizeProject(nextProjectRaw, language) : null;
  const liveUrl = localizedProject.links?.find(
    (link) => link.startsWith("http") && !/instagram|\.pdf$/i.test(link)
  );
  const coverIsPhoto = project.coverFit === "cover";

  return (
    <main id="main-content">
    <article
      className={`min-h-screen bg-white relative overflow-hidden transition-all duration-700 ${
        isLoaded
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4"
      }`}
    >
      {/* Floating geometric elements wrapper (shifted by BASE_Y) */}
      <div
        className="absolute left-0 right-0 bottom-0 pointer-events-none z-0"
        style={{ top: BASE_Y }}
      >
        <div
          className="absolute top-32 left-16 w-20 h-48 bg-yellow border-2 border-black -rotate-12"
          style={{ transform: `rotate(-12deg) ${ty(0.05)}` }}
        />
        <div
          className="absolute bottom-40 right-20 w-32 h-32 bg-stone-dark border-2 border-black"
          style={{ transform: ty(-0.04) }}
        />

        {/* Dotted circles */}
        <div
          className="absolute top-1/4 right-1/4 w-36 h-36 dotted-circle-yellow"
          style={{
            transform: `${ty(0.03)} rotate(${scrollY * 0.01}deg)`,
          }}
        />
        <div
          className="absolute bottom-1/3 left-1/4 w-28 h-28 halftone-circle-stone"
          style={{ transform: ty(-0.06) }}
        />
      </div>

      {/* Header (shifted by BASE_Y) */}
      <header
        className="pt-24 pb-12 px-5 md:px-16 max-w-7xl mx-auto relative z-20"
        style={{ marginTop: BASE_Y }}
      >
        <Link
          to="/#work"
          className="mb-8 inline-flex items-center px-4 py-2 bg-black text-white border-2 border-black font-grotesk font-bold text-sm uppercase tracking-wide hover:bg-yellow hover:text-black transition-all duration-300 brutal-shadow-sm"
        >
          <ArrowLeft className="mr-2 size-4" aria-hidden="true" />
          {language === "de" ? "Zurück zu Arbeiten" : "Back to Work"}
        </Link>

        <div className="space-y-8">
          {/* Tags */}
          <ul className="flex flex-wrap gap-2 md:gap-3" aria-label={language === "de" ? "Themen" : "Topics"}>
            {localizedProject.tags.map((tag) => (
              <li
                key={tag}
                className="bg-stone-light border-2 border-black px-3 py-1.5 md:px-4 md:py-2 brutal-shadow-sm"
              >
                <span className="font-inter font-medium text-black text-xs md:text-sm uppercase tracking-wider">
                  {tag}
                </span>
              </li>
            ))}
          </ul>

          {/* Title Block */}
          <div className="bg-yellow border-2 border-black p-6 md:p-8 brutal-shadow-lg marble-texture max-w-4xl">
            <h1 className="font-grotesk font-black text-black uppercase text-3xl sm:text-4xl lg:text-5xl leading-[1] tracking-tight mb-5 break-words hyphens-auto">
              {localizedProject.title}
            </h1>

            <p className="font-inter text-lg text-black leading-relaxed mb-6">
              {localizedProject.summary}
            </p>

            <div className="flex flex-wrap items-stretch gap-4">
              <div className="bg-black text-white px-4 py-2">
                <span className="font-inter text-xs uppercase tracking-wider">
                  {language === "de" ? "Kategorie" : "Category"}
                </span>
                <div className="font-grotesk font-bold text-yellow">
                  {localizedProject.category}
                </div>
              </div>
              <div className="bg-black text-white px-4 py-2">
                <span className="font-inter text-xs uppercase tracking-wider">
                  {language === "de" ? "Jahr" : "Year"}
                </span>
                <div className="font-grotesk font-bold text-yellow">
                  {project.year}
                </div>
              </div>
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-black border-2 border-black px-5 py-2 font-grotesk font-bold uppercase tracking-wide hover:bg-black hover:text-yellow transition-colors duration-300 brutal-shadow-sm"
                >
                  {language === "de" ? "Live-Website ansehen" : "Visit live site"}
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="mb-16 px-5 md:px-16 max-w-7xl mx-auto relative z-20">
        <div className="relative">
          <div className="absolute inset-0 bg-stone rotate-1 brutal-shadow-lg" />
          <div className="relative overflow-hidden border-2 border-black bg-white">
            <ImageWithFallback
              src={localizedProject.heroImage ?? localizedProject.cover}
              alt={localizedProject.title}
              loading="eager"
              fetchPriority="high"
              className={
                coverIsPhoto
                  ? "block w-full h-auto"
                  : "block w-full h-[41vh] object-contain p-6 md:p-10"
              }
            />
            {!coverIsPhoto && (
              <div className="absolute bottom-0 right-0 w-24 h-32 bg-yellow border-l-2 border-t-2 border-black" />
            )}
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="px-5 md:px-16 max-w-6xl mx-auto space-y-16 relative z-20">
        {/* Overview */}
        <section>
          <div className="bg-white border-2 border-black p-8 brutal-shadow-lg">
            <h2 className="font-grotesk font-bold text-black mb-6">
              {language === "de" ? "ÜBERBLICK" : "OVERVIEW"}
            </h2>
            <p className="font-inter text-base text-stone-dark leading-relaxed whitespace-pre-wrap">
              {localizedProject.overview}
            </p>
          </div>
        </section>

        {/* Problem */}
        <section>
          <div className="bg-yellow border-2 border-black p-8 brutal-shadow-lg marble-texture">
            <h2 className="font-grotesk font-bold text-black mb-6">
              {language === "de" ? "DAS PROBLEM" : "THE PROBLEM"}
            </h2>
            <p className="font-inter text-base text-black leading-relaxed whitespace-pre-wrap">
              {localizedProject.problem}
            </p>
          </div>
        </section>

        {/* Gallery PROBLEM */}
        {localizedProject.problemGallery && localizedProject.problemGallery.length > 1 && (
            <section>
              <div className="bg-white border-2 border-black p-6 mb-8 brutal-shadow">
                <h2 className="font-grotesk font-bold text-black mb-6">
                  {language === "de" ? "GALERIE ALTES DESIGN" : "OLD DESIGN GALLERY"}
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {localizedProject.problemGallery.map((image, index) => (
                    <div key={index} className="relative">
                      <div className="bg-yellow-dark brutal-shadow-lg">
                        <div className="overflow-hidden border-2 border-black">
                          <ImageWithFallback
                              src={image}
                              alt={`${localizedProject.title} – ${language === "de" ? "Ansicht" : "view"} ${index + 1}`}
                              className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      </div>
                    </div>
                ))}
              </div>
            </section>
        )}



        {/* Process */}
        <section>
          <div className="bg-stone-light border-2 border-black p-8 brutal-shadow-lg">
            <h2 className="font-grotesk font-bold text-black mb-6">
              {language === "de" ? "PROZESS" : "PROCESS"}
            </h2>
            <p className="font-inter text-base text-stone-dark leading-relaxed whitespace-pre-wrap">
              {localizedProject.process}
            </p>
          </div>
        </section>

        {/* Gallery */}
        {localizedProject.gallery.length > 0 && (
          <section>
            <div className="bg-white border-2 border-black p-6 mb-8 brutal-shadow">
              <h2 className="font-grotesk font-bold text-black mb-6">
                {language === "de" ? "PROJEKTGALERIE" : "PROJECT GALLERY"}
              </h2>
              <p className="font-inter text-base text-black leading-relaxed">
                {language === "de"
                  ? "Ausgewählte Ansichten aus dem Projekt."
                  : "Selected views from the project."}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {localizedProject.gallery.map((image, index) => (
                  <div key={index} className="relative">
                  <div className="bg-yellow-dark brutal-shadow-lg">
                    <div className="overflow-hidden border-2 border-black">
                      <ImageWithFallback
                        src={image}
                        alt={`${localizedProject.title} – ${language === "de" ? "Ansicht" : "view"} ${index + 1}`}
                        className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Solution */}
        <section>
          <div className="bg-white border-2 border-black p-8 brutal-shadow-lg">
            <h2 className="font-grotesk font-bold text-black mb-6">
              {language === "de" ? "LÖSUNG" : "SOLUTION"}
            </h2>
            <p className="font-inter text-base text-stone-dark leading-relaxed whitespace-pre-wrap">
              {localizedProject.solution}
            </p>
          </div>
        </section>

        {/* Results */}
        <section>
          <div className="bg-black text-white p-8 brutal-shadow-lg">
            <h2 className="font-grotesk font-bold text-yellow mb-6">
              {language === "de" ? "ERGEBNISSE" : "RESULTS"}
            </h2>
            <p className="font-inter text-base text-stone leading-relaxed whitespace-pre-wrap">
              {localizedProject.results}
            </p>
          </div>
        </section>

        {/* Links & Files */}
        {((localizedProject.links && localizedProject.links.length > 0) || (localizedProject.files && localizedProject.files.length > 0)) && (
          <section>
            <div className="bg-stone-light border-2 border-black p-8 brutal-shadow-lg">
              <h2 className="font-grotesk font-bold text-black mb-6">
                {language === "de" ? "LINKS & DATEIEN" : "LINKS & FILES"}
              </h2>
              <div className="flex flex-wrap gap-4">
                {/* Links */}
                {localizedProject.links && localizedProject.links.map((link, index) => {
                  const isLikelyFile = /\.(pdf|zip|rar|doc|docx|png|jpe?g)$/i.test(link) || link.startsWith('/') || link.startsWith('..');
                  if (isLikelyFile) {
                    const fileName = link.split('/').pop() || `file-${index + 1}`;
                    return (
                      <a
                        key={`link-file-${index}`}
                        href={link}
                        download={fileName}
                        className="bg-black text-white border-2 border-black px-6 py-3 font-grotesk font-bold uppercase tracking-wide hover:bg-stone-dark transition-all duration-300 brutal-shadow-sm inline-flex items-center gap-2"
                      >
                        <ExternalLink className="size-4" />
                        {language === "de" ? "Datei herunterladen" : "Download File"}
                      </a>
                    );
                  }
                  return (
                    <a
                      key={`link-${index}`}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-yellow text-black border-2 border-black px-6 py-3 font-grotesk font-bold uppercase tracking-wide hover:bg-yellow-dark transition-all duration-300 brutal-shadow-sm inline-flex items-center gap-2"
                    >
                      <ExternalLink className="size-4" />
                      {link.includes('instagram') ? 'Instagram' : 
                       link.includes('behance') ? 'Behance' :
                       link.includes('dribbble') ? 'Dribbble' :
                       link.includes('github') ? 'GitHub' :
                       (language === "de" ? 'Website besuchen' : 'Visit Site')}
                    </a>
                  );
                })}
                
                {/* Files */}
                {localizedProject.files && localizedProject.files.map((file, index) => {
                  const fileName = file.split('/').pop() || `file-${index + 1}`;
                  
                  return (
                    <a
                      key={`file-${index}`}
                      href={file}
                      download={fileName}
                      className="bg-black text-white border-2 border-black px-6 py-3 font-grotesk font-bold uppercase tracking-wide hover:bg-stone-dark transition-all duration-300 brutal-shadow-sm inline-flex items-center gap-2"
                    >
                      <ExternalLink className="size-4" />
                      {language === "de" ? "Datei herunterladen" : "Download File"}
                    </a>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Video Section */}
        {localizedProject.video && (
          <section>
            <div className="bg-white border-2 border-black p-8 brutal-shadow-lg mb-8">
              <h2 className="font-grotesk font-bold text-black mb-6">
                {language === "de" ? "VIDEO" : "VIDEO"}
              </h2>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-stone rotate-1 brutal-shadow-lg" />
              <div className="relative overflow-hidden border-2 border-black">
                <video
                  src={localizedProject.video}
                  controls
                  preload="metadata"
                  playsInline
                  className="w-full h-auto"
                  style={{ maxHeight: '80vh' }}
                >
                  {language === "de" ? "Dein Browser unterstützt das Video-Tag nicht." : "Your browser does not support the video tag."}
                </video>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Navigation */}
      <nav aria-label={language === "de" ? "Weitere Projekte" : "More projects"} className="py-16 px-5 md:px-16 max-w-7xl mx-auto border-t-4 border-black mt-16 bg-stone-light relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Back to Work */}
          <div className="bg-white border-2 border-black p-6 brutal-shadow">
            <h3 className="font-grotesk font-bold text-black mb-4">
              {language === "de" ? "ALLE ARBEITEN ANSEHEN" : "VIEW ALL WORK"}
            </h3>
            <Link
              to="/#work"
              className="inline-flex items-center px-4 py-2 bg-yellow text-black border-2 border-black font-grotesk font-bold text-sm uppercase tracking-wide hover:bg-yellow-dark transition-all duration-300 brutal-shadow-sm"
            >
              <ArrowLeft className="mr-2 size-4" aria-hidden="true" />
              {language === "de" ? "Alle Projekte" : "All Projects"}
            </Link>
          </div>

          {/* Project Navigation */}
          <div className="flex flex-col sm:flex-row gap-4">
            {prevProject && (
              <Link
                to={projectPath(prevProject.slug)}
                rel="prev"
                className="group/nav block bg-black text-white p-4 brutal-shadow max-w-xs hover:bg-yellow hover:text-black transition-colors duration-300"
              >
                <span className="font-inter text-xs uppercase tracking-wider opacity-70 mb-2 block">
                  {language === "de" ? "Vorheriges Projekt" : "Previous project"}
                </span>
                <span className="font-grotesk font-bold inline-flex items-start gap-2">
                  <ArrowLeft className="size-4 mt-1 shrink-0" aria-hidden="true" />
                  {prevProject.title}
                </span>
              </Link>
            )}

            {nextProject && (
              <Link
                to={projectPath(nextProject.slug)}
                rel="next"
                className="group/nav block bg-black text-white p-4 brutal-shadow max-w-xs hover:bg-yellow hover:text-black transition-colors duration-300"
              >
                <span className="font-inter text-xs uppercase tracking-wider opacity-70 mb-2 block">
                  {language === "de" ? "Nächstes Projekt" : "Next project"}
                </span>
                <span className="font-grotesk font-bold inline-flex items-start gap-2">
                  {nextProject.title}
                  <ArrowRight className="size-4 mt-1 shrink-0" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Abstract Typography Element */}
      <div aria-hidden="true" className="absolute bottom-20 right-16 text-stone text-9xl font-grotesk font-black opacity-15 select-none pointer-events-none z-0 hidden md:block">
        CASE
      </div>
    </article>
    </main>
  );
}

export default CaseStudy;