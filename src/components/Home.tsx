import { BentoGrid } from './BentoGrid';
import { ParallaxHero } from './ParallaxHero';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';

export function Home() {
  return (
    <main id="main-content">
      <ParallaxHero />
      <BentoGrid />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
