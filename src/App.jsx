import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Preloader } from './components/Preloader.jsx';
import { Navbar } from './components/Navbar.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { AboutSection } from './components/AboutSection.jsx';
import { HeartbeatBand } from './components/HeartbeatBand.jsx';
import { CardiologySection } from './components/CardiologySection.jsx';
import { TreatmentsSection } from './components/TreatmentsSection.jsx';
import { SpecialistsSection } from './components/SpecialistsSection.jsx';
import { FacilitiesSection } from './components/FacilitiesSection.jsx';
import { PatientCareSection } from './components/PatientCareSection.jsx';
import { AppointmentSection } from './components/AppointmentSection.jsx';
import { ContactSection } from './components/ContactSection.jsx';
import { Footer } from './components/Footer.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const handleLoad = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (preloaderDone) {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }
  }, [preloaderDone]);

  const handleNavigate = useCallback((href) => {
    if (href === '#hero' || href === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const rawTarget = document.querySelector(href);
    if (!rawTarget) return;

    const isPinned = rawTarget.parentElement?.classList.contains('pin-spacer');
    const target = isPinned ? rawTarget.parentElement : rawTarget;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: isPinned ? 0 : -64, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <>
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <div className="app-shell">
        <Navbar onNavigate={handleNavigate} />

        <main>
          <HeroSection ready={preloaderDone} onNavigate={handleNavigate} />
          <AboutSection />
          <HeartbeatBand />
          <CardiologySection onNavigate={handleNavigate} />
          <TreatmentsSection />
          <SpecialistsSection />
          <FacilitiesSection />
          <PatientCareSection />
          <AppointmentSection />
          <ContactSection />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </>
  );
}
