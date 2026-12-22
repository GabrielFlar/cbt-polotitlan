import { MotionConfig } from 'framer-motion';
import { ChristmasLights } from './components/festive/ChristmasLights';
import { SnowFall } from './components/festive/SnowFall';
import { Navbar } from './components/layout/Navbar';
import { OrganicBackground } from './components/layout/OrganicBackground';
import { SectionDivider } from './components/layout/SectionDivider';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection, SiteFooter } from './components/sections/ContactFooter';
import { HeroSection } from './components/sections/HeroSection';
import { NewsSection } from './components/sections/NewsSection';
import { OfferingsSection } from './components/sections/OfferingsSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#B5C9E2] text-[#0F274A]">
        {/* Enlace accesible para saltar al contenido principal */}
        <a
          href="#contenido-principal"
          className="neu-btn-primary sr-only fixed top-4 left-4 z-50 rounded-xl px-4 py-2 text-sm font-bold focus:not-sr-only"
        >
          Ir al contenido principal
        </a>

        <OrganicBackground />
        <ChristmasLights />
        <SnowFall />
        <Navbar />

        <main id="contenido-principal" className="flex-1">
          <HeroSection />
          <SectionDivider variant="wave-soft" />
          <AboutSection />
          <SectionDivider variant="organic-curve" />
          <NewsSection />
          <SectionDivider variant="wave-soft" flip />
          <OfferingsSection />
          <SectionDivider variant="organic-curve" />
          <ContactSection />
        </main>

        <SiteFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
