import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { SITE } from '../config/site';
import { getServiceContent, services } from '../data/services';

interface BottomNavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function BottomNavigation({ currentPage, onNavigate }: BottomNavigationProps) {
  const [isVisible, setIsVisible] = useState(false);
  const { language } = useLanguage();
  const de = language === 'de';

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const navItems = [
    { id: 'home', label: de ? 'ARBEITEN' : 'WORK' },
    { id: 'about', label: de ? 'ÜBER MICH' : 'ABOUT' },
    { id: 'contact', label: de ? 'KONTAKT' : 'CONTACT' }
  ];

  const footerLink = 'text-stone hover:text-yellow font-inter text-sm transition-colors duration-300';

  return (
    <>
      {/* Main Navigation */}
      <div className={`fixed bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}>
        <nav aria-label={de ? 'Hauptnavigation' : 'Main navigation'} className="bg-black border-2 border-black brutal-shadow-lg">
          <div className="flex items-center">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                aria-current={currentPage === item.id ? 'true' : undefined}
                className={`
                  px-4 py-3 sm:px-6 sm:py-4 font-grotesk font-bold text-xs sm:text-sm uppercase tracking-wide whitespace-nowrap transition-colors duration-300
                  ${currentPage === item.id 
                    ? 'bg-yellow text-black' 
                    : 'bg-black text-white hover:bg-yellow hover:text-black'
                  }
                  ${index === 0 ? '' : 'border-l-2 border-black'}
                `}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Footer: services, contact and legal links */}
      <footer className="bg-black border-t-2 border-black pb-24">
        <div className="container mx-auto px-8 md:px-16 pt-12 pb-6">
          <div className="grid gap-10 md:grid-cols-3 mb-10">
            <div>
              <p className="font-grotesk font-bold text-yellow text-lg uppercase mb-3">{SITE.brand}</p>
              <p className="text-stone font-inter text-sm leading-relaxed max-w-xs">
                {de
                  ? 'Harpreet Nehar, UX/UI- und Webdesigner aus Wien. Websites, Apps und Marken für Unternehmen in Österreich und darüber hinaus.'
                  : 'Harpreet Nehar, UX/UI and web designer based in Vienna. Websites, apps and brands for businesses in Austria and beyond.'}
              </p>
            </div>

            <nav aria-label={de ? 'Leistungen' : 'Services'}>
              <p className="font-grotesk font-bold text-white text-sm uppercase tracking-wide mb-3">
                {de ? 'Leistungen' : 'Services'}
              </p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/${service.slug}/`} className={footerLink}>
                      {getServiceContent(service, language).title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="font-grotesk font-bold text-white text-sm uppercase tracking-wide mb-3">
                {de ? 'Kontakt' : 'Contact'}
              </p>
              <ul className="space-y-2">
                <li>
                  <a href={`mailto:${SITE.email}`} className={footerLink}>{SITE.email}</a>
                </li>
                <li>
                  <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={footerLink}>
                    {de ? 'Auf WhatsApp schreiben' : 'Chat on WhatsApp'}
                  </a>
                </li>
                {SITE.sameAs.map((url) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer me" className={footerLink}>
                      {url.includes('linkedin') ? 'LinkedIn' : 'Instagram'}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-white/20 pt-6">
            <div className="text-white font-inter text-sm">
              © {new Date().getFullYear()} Harpreet Nehar. {de ? 'Alle Rechte vorbehalten.' : 'All rights reserved.'}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Link to="/impressum/" className={footerLink}>
                {de ? 'Impressum' : 'Legal notice'}
              </Link>
              <Link to="/datenschutz/" className={footerLink}>
                {de ? 'Datenschutz' : 'Privacy'}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
