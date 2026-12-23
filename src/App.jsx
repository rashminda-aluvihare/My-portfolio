import { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import FloatingControls from './components/layout/FloatingControls';
import FullPortfolioBackground from './components/layout/FullPortfolioBackground';
import CinematicPreloader from './components/ui/CinematicPreloader';
import ScrollAtmosphere from './components/ui/ScrollAtmosphere';
import SectionTransitions from './components/ui/SectionTransitions';
import ScrollReveal from './components/ui/ScrollReveal';
import CustomCursor from './components/ui/CustomCursor';
import EditorialCutoutHero from './components/sections/EditorialCutoutHero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Education from './components/sections/Education';
import Certifications from './components/sections/Certifications';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Activities from './components/sections/Activities';
import Blogs from './components/sections/Blogs';
import Contact from './components/sections/Contact';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme-v2') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme-v2', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      {/* 1. Fullscreen Blue-Gradient GSAP Preloader (Initial Visit / Hard Reload) */}
      <CinematicPreloader />

      {/* Continuous Scroll-Interpolated Section Color Atmosphere */}
      <ScrollAtmosphere theme={theme} />

      {/* Smooth Bidirectional Scroll Transitions for Sections & Titles */}
      <SectionTransitions />

      {/* Scroll-Triggered Staggered Element Reveals (Headings, Images, Cards, Content) */}
      <ScrollReveal />

      {/* Full Portfolio Ambient Background Animation (Unchanged Blockchain Network) */}
      <FullPortfolioBackground />

      {/* Fixed top Navbar dock */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Page Sections */}
      <main style={{ position: 'relative', zIndex: 2 }}>
        {/* Monochrome Editorial Cutout Home Page */}
        <EditorialCutoutHero />

        <About />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Skills />
        <Activities />
        <Blogs />
        <Contact />
      </main>

      {/* Fixed Right-Side Social Dock & Scroll to Top */}
      <FloatingControls theme={theme} toggleTheme={toggleTheme} />

      {/* Monochrome Editorial Custom Cursor (Desktop Fine-Pointer Only) */}
      <CustomCursor />
    </>
  );
}
