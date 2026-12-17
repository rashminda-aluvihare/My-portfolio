import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CinematicPreloader from './components/CinematicPreloader';
import EditorialCutoutHero from './components/EditorialCutoutHero';
import ScrollAtmosphere from './components/ScrollAtmosphere';
import SectionTransitions from './components/SectionTransitions';
import ScrollReveal from './components/ScrollReveal';
import FullPortfolioBackground from './components/FullPortfolioBackground';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Activities from './components/Activities';
import Blogs from './components/Blogs';
import Contact from './components/Contact';
import FloatingControls from './components/FloatingControls';
import CustomCursor from './components/CustomCursor';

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
