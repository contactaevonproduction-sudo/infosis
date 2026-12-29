import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AmbientLayer } from './components/AmbientLayer';
import { Navbar } from './components/Navbar';
import { HeroIntro } from './components/HeroIntro';
import { MetricsAndResults } from './components/MetricsAndResults';
import { BrandsAndExpertise } from './components/BrandsAndExpertise';
import { ExperienceAndToolkit } from './components/ExperienceAndToolkit';
import { ProcessAndCerts } from './components/ProcessAndCerts';
import { StoryFaqFooter } from './components/StoryFaqFooter';

gsap.registerPlugin(ScrollTrigger);

const SECTION_LABELS: { id: string; label: string; isLight: boolean }[] = [
  { id: 'hero', label: 'Home', isLight: false },
  { id: 'metrics', label: 'Work', isLight: false },
  { id: 'results', label: 'Work', isLight: true },
  { id: 'brands', label: 'Work', isLight: true },
  { id: 'expertise', label: 'Expertise', isLight: false },
  { id: 'experience', label: 'About', isLight: true },
  { id: 'toolkit', label: 'Expertise', isLight: true },
  { id: 'process', label: 'Expertise', isLight: false },
  { id: 'certifications', label: 'Expertise', isLight: true },
  { id: 'story', label: 'About', isLight: true },
  { id: 'faq', label: 'Contact', isLight: true },
  { id: 'contact', label: 'Contact', isLight: false },
];

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState('Home');
  const [isLightSurface, setIsLightSurface] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!prefersReduced) {
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const handleRefresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', handleRefresh);
      document.fonts?.ready.then(handleRefresh);

      const triggers: ScrollTrigger[] = [];
      SECTION_LABELS.forEach(({ id, label, isLight }) => {
        const el = document.getElementById(id);
        if (!el) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start: 'top 18%',
            end: 'bottom 18%',
            onEnter: () => {
              setActiveSection(label);
              setIsLightSurface(isLight);
            },
            onEnterBack: () => {
              setActiveSection(label);
              setIsLightSurface(isLight);
            },
          })
        );
      });

      return () => {
        window.removeEventListener('load', handleRefresh);
        triggers.forEach((t) => t.kill());
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    }

    // Still track light/dark surface for navbar when reduced motion is enabled
    const triggers: ScrollTrigger[] = [];
    SECTION_LABELS.forEach(({ id, label, isLight }) => {
      const el = document.getElementById(id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 18%',
          end: 'bottom 18%',
          onEnter: () => {
            setActiveSection(label);
            setIsLightSurface(isLight);
          },
          onEnterBack: () => {
            setActiveSection(label);
            setIsLightSurface(isLight);
          },
        })
      );
    });
    return () => triggers.forEach((t) => t.kill());
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToY = useCallback((y: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(y, { duration: 0.68, lock: true });
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080707] text-[#FBF7F2]">
      <AmbientLayer />
      <Navbar
        activeSection={activeSection}
        isLightSurface={isLightSurface}
        onNavigate={scrollToSection}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      <main>
        <HeroIntro
          onExploreWork={() => scrollToSection('results')}
          onSkipIntro={() => scrollToSection('metrics')}
          onStepToY={scrollToY}
        />
        <MetricsAndResults />
        <BrandsAndExpertise />
        <ExperienceAndToolkit />
        <ProcessAndCerts />
        <StoryFaqFooter
          onBackToTop={() => scrollToSection('hero')}
          inquiryOpen={inquiryOpen}
          onOpenInquiry={() => setInquiryOpen(true)}
          onCloseInquiry={() => setInquiryOpen(false)}
        />
      </main>
    </div>
  );
}
