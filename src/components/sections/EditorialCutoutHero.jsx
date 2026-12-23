import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BarChart3, Code2, GitFork, Landmark, Send } from 'lucide-react';
import './editorial-cutout-hero.css';

const LERP_FACTOR = 0.085;

const HOME_EDITORIAL_CONFIG = {
  row1Items: [
    'RASHMINDA ALUVIHARE',
    'RASHMINDA ALUVIHARE',
    'RASHMINDA ALUVIHARE',
  ],
  row2Items: [
    'SOFTWARE ENGINEERING',
    'BUSINESS ANALYSIS',
    'BANKING TECHNOLOGY',
    'PROJECT MANAGEMENT',
    'SOFTWARE ENGINEERING',
    'BUSINESS ANALYSIS',
  ],
  bioPrefix: 'Turning business requirements into practical digital solutions for a ',
  bioHighlight: 'better tomorrow.',
  domains: [
    { label: 'Software Engineering', Icon: Code2 },
    { label: 'Business Analysis', Icon: BarChart3 },
    { label: 'Banking Technology', Icon: Landmark },
    { label: 'Project Management', Icon: GitFork },
  ],
  primaryCta: { label: 'View My Projects', href: '#projects' },
  secondaryCta: { label: "Let's Connect", href: '#contact' },
  cutoutSrc: '/images/hero/hero-cutout.png',
  cutoutAlt: 'Rashminda Aluvihare monochrome editorial portrait',
};

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

export default function EditorialCutoutHero() {
  const sectionRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const frameIdRef = useRef(null);
  const reducedMotionRef = useRef(false);

  // Synchronize Home entrance (photo slide-up + headline reveal) with preloader curtain lift
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setRevealed(true);
      return undefined;
    }

    let fallbackTimer = null;
    let rafHandle = null;

    const triggerReveal = () => {
      setRevealed(true);
    };

    window.addEventListener('portfolio:home-reveal', triggerReveal);

    // If preloader is NOT active (e.g. direct navigation without reload), reveal on next frame
    rafHandle = window.requestAnimationFrame(() => {
      if (document.documentElement.getAttribute('data-preloader-active') !== '1') {
        setRevealed(true);
      }
    });

    // Safety fallback so Home is always visible even if preloader event never fires
    fallbackTimer = window.setTimeout(triggerReveal, 5500);

    return () => {
      window.removeEventListener('portfolio:home-reveal', triggerReveal);
      if (rafHandle !== null) window.cancelAnimationFrame(rafHandle);
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;

    const handleMotionChange = (event) => {
      reducedMotionRef.current = event.matches;
      if (event.matches) {
        if (row1Ref.current) row1Ref.current.style.transform = 'none';
        if (row2Ref.current) row2Ref.current.style.transform = 'none';
      }
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleMotionChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleMotionChange);
    }

    const updateTargetProgress = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight * 0.95);
      targetProgressRef.current = clamp01(-rect.top / travel);

      // Keep floating side dock and scroll-to-top FAB clear while Home occupies most of the viewport
      const inHome = rect.bottom > window.innerHeight * 0.45;
      document.body.classList.toggle('editorial-intro-in-view', inHome);
    };

    const tick = () => {
      if (!reducedMotionRef.current) {
        const target = targetProgressRef.current;
        const current = smoothProgressRef.current;
        const next = current + (target - current) * LERP_FACTOR;
        smoothProgressRef.current = Math.abs(target - next) < 0.0001 ? target : next;

        const p = smoothProgressRef.current;

        if (row1Ref.current) {
          row1Ref.current.style.transform = `translate3d(${(-p * 52).toFixed(3)}vw, 0, 0)`;
        }
        if (row2Ref.current) {
          row2Ref.current.style.transform = `translate3d(${(p * 38).toFixed(3)}vw, 0, 0)`;
        }
      }

      frameIdRef.current = window.requestAnimationFrame(tick);
    };

    updateTargetProgress();
    frameIdRef.current = window.requestAnimationFrame(tick);
    window.addEventListener('scroll', updateTargetProgress, { passive: true });
    window.addEventListener('resize', updateTargetProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateTargetProgress);
      window.removeEventListener('resize', updateTargetProgress);
      if (frameIdRef.current !== null) {
        window.cancelAnimationFrame(frameIdRef.current);
      }
      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', handleMotionChange);
      } else if (typeof mediaQuery.removeListener === 'function') {
        mediaQuery.removeListener(handleMotionChange);
      }
      document.body.classList.remove('editorial-intro-in-view');
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`editorial-hero${revealed ? ' editorial-hero--revealed' : ''}`}
      aria-label="Rashminda Aluvihare portfolio home"
    >
      {/* Accessible H1 for SEO & screen readers */}
      <h1 className="editorial-hero-sr-only">
        Rashminda Aluvihare — Business Analyst, Software Engineer &amp; Banking Technology Specialist
      </h1>

      {/* Background Kinetic Typography Layer (z-index: 2, passes behind foreground cutout) */}
      <div className="editorial-hero-typo-layer" aria-hidden="true">
        <div className="editorial-hero-row-reveal editorial-hero-row-reveal--1">
          <div ref={row1Ref} className="editorial-hero-row editorial-hero-row--1">
            {HOME_EDITORIAL_CONFIG.row1Items.map((text, idx) => (
              <span key={`r1-${idx}`} className="editorial-hero-chunk">
                {text}
                {idx < HOME_EDITORIAL_CONFIG.row1Items.length - 1 && (
                  <span className="editorial-hero-sep">—</span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="editorial-hero-row-reveal editorial-hero-row-reveal--2">
          <div ref={row2Ref} className="editorial-hero-row editorial-hero-row--2">
            {HOME_EDITORIAL_CONFIG.row2Items.map((text, idx) => (
              <span key={`r2-${idx}`} className="editorial-hero-chunk">
                {text}
                {idx < HOME_EDITORIAL_CONFIG.row2Items.length - 1 && (
                  <span className="editorial-hero-sep">/</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Foreground Transparent Cutout Subject (z-index: 10, smoothly slides up from bottom on load) */}
      <div className="editorial-hero-cutout-wrap">
        <div className="editorial-hero-cutout-enter">
          <img
            src={HOME_EDITORIAL_CONFIG.cutoutSrc}
            alt={HOME_EDITORIAL_CONFIG.cutoutAlt}
            className="editorial-hero-cutout-img"
            loading="eager"
            decoding="sync"
          />
        </div>
      </div>

      {/* Organized Personal Details Layout (z-index: 14, centered & balanced beside portrait) */}
      <div className="editorial-hero-info-stage">
        <div className="editorial-hero-info">
          <p className="editorial-hero-bio">
            {HOME_EDITORIAL_CONFIG.bioPrefix}
            <span className="editorial-hero-highlight-wrap">
              <strong className="editorial-hero-bio-strong">
                {HOME_EDITORIAL_CONFIG.bioHighlight}
              </strong>
              <svg
                className="editorial-hero-underline"
                viewBox="0 0 180 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C46 2.5 128 2.2 178 7.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </p>

          {/* Balanced 2x2 Domain Pills Grid */}
          <ul className="editorial-hero-domains" aria-label="Core areas of expertise">
            {HOME_EDITORIAL_CONFIG.domains.map(({ label, Icon }) => (
              <li key={label} className="editorial-hero-domain-chip">
                <Icon size={14} strokeWidth={1.9} className="editorial-hero-domain-icon" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <div className="editorial-hero-actions">
            <a
              href={HOME_EDITORIAL_CONFIG.primaryCta.href}
              className="editorial-hero-btn editorial-hero-btn--primary"
            >
              <span>{HOME_EDITORIAL_CONFIG.primaryCta.label}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a
              href={HOME_EDITORIAL_CONFIG.secondaryCta.href}
              className="editorial-hero-btn editorial-hero-btn--outline"
            >
              <span>{HOME_EDITORIAL_CONFIG.secondaryCta.label}</span>
              <Send size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
