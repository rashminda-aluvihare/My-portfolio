import { useEffect, useRef } from 'react';
import { ArrowRight, BarChart2, Code2, FileText, GitFork, Landmark, RefreshCw, Send } from 'lucide-react';
import { HERO_CONFIG, getExternalLinkProps } from '../config/heroConfig';
import './glass-hero.css';

const CAPABILITY_ICONS = {
  code: Code2,
  chart: BarChart2,
  bank: Landmark,
  git: GitFork,
  file: FileText,
  refresh: RefreshCw,
};

const DESKTOP_RADIUS = 235;
const MOBILE_RADIUS = 150;
const POSITION_LERP = 0.14;
const RADIUS_LERP = 0.12;
const INITIAL_COORD = -999;

export default function GlassHero({ config = HERO_CONFIG }) {
  const sectionRef = useRef(null);
  const revealRef = useRef(null);

  // All mutable cursor & reveal tracking state stored exclusively in useRef
  const rawPosRef = useRef({ x: INITIAL_COORD, y: INITIAL_COORD });
  const smoothPosRef = useRef({ x: INITIAL_COORD, y: INITIAL_COORD });
  const currentRadiusRef = useRef(0);
  const targetRadiusRef = useRef(0);
  const isTouchingRef = useRef(false);
  const frameIdRef = useRef(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;

    const handleMotionChange = (event) => {
      reducedMotionRef.current = event.matches;
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleMotionChange);
    } else if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleMotionChange);
    }

    const animate = () => {
      const revealEl = revealRef.current;

      if (revealEl) {
        const posLerp = reducedMotionRef.current ? 1 : POSITION_LERP;
        const radiusLerp = reducedMotionRef.current ? 1 : RADIUS_LERP;

        const raw = rawPosRef.current;
        const smooth = smoothPosRef.current;

        smooth.x += (raw.x - smooth.x) * posLerp;
        smooth.y += (raw.y - smooth.y) * posLerp;

        let nextRadius =
          currentRadiusRef.current +
          (targetRadiusRef.current - currentRadiusRef.current) * radiusLerp;

        if (targetRadiusRef.current === 0 && nextRadius < 0.15) {
          nextRadius = 0;
        }

        currentRadiusRef.current = nextRadius;

        revealEl.style.setProperty('--reveal-x', `${smooth.x.toFixed(2)}px`);
        revealEl.style.setProperty('--reveal-y', `${smooth.y.toFixed(2)}px`);
        revealEl.style.setProperty('--reveal-radius', `${nextRadius.toFixed(2)}px`);
      }

      frameIdRef.current = window.requestAnimationFrame(animate);
    };

    frameIdRef.current = window.requestAnimationFrame(animate);

    return () => {
      if (frameIdRef.current !== null) {
        window.cancelAnimationFrame(frameIdRef.current);
      }
      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', handleMotionChange);
      } else if (typeof mediaQuery.removeListener === 'function') {
        mediaQuery.removeListener(handleMotionChange);
      }
    };
  }, []);

  const getLocalCoords = (event) => {
    const section = sectionRef.current;
    if (!section) return null;
    const rect = section.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const snapIfHidden = (coords) => {
    const smooth = smoothPosRef.current;
    if (
      currentRadiusRef.current < 1 ||
      smooth.x <= INITIAL_COORD + 1 ||
      smooth.y <= INITIAL_COORD + 1
    ) {
      smooth.x = coords.x;
      smooth.y = coords.y;
    }
  };

  const handlePointerEnter = (event) => {
    if (event.pointerType !== 'mouse') return;
    const coords = getLocalCoords(event);
    if (!coords) return;
    snapIfHidden(coords);
    rawPosRef.current = coords;
    targetRadiusRef.current = DESKTOP_RADIUS;
  };

  const handlePointerMove = (event) => {
    const coords = getLocalCoords(event);
    if (!coords) return;

    if (event.pointerType === 'mouse') {
      if (targetRadiusRef.current === 0) {
        snapIfHidden(coords);
        targetRadiusRef.current = DESKTOP_RADIUS;
      }
      rawPosRef.current = coords;
      return;
    }

    if (isTouchingRef.current) {
      rawPosRef.current = coords;
    }
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType !== 'mouse') return;
    targetRadiusRef.current = 0;
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse') return;
    const coords = getLocalCoords(event);
    if (!coords) return;
    isTouchingRef.current = true;
    snapIfHidden(coords);
    rawPosRef.current = coords;
    targetRadiusRef.current = MOBILE_RADIUS;
  };

  const handlePointerUpOrCancel = (event) => {
    if (event.pointerType === 'mouse') return;
    isTouchingRef.current = false;
    targetRadiusRef.current = 0;
  };

  const primaryLinkProps = getExternalLinkProps(config.primaryCta.href);
  const secondaryLinkProps = getExternalLinkProps(config.secondaryCta.href);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label={`${config.brandName} introduction`}
      className={`glass-hero${config.standalone ? ' glass-hero--standalone' : ''}`}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
    >
      {/* Masked Hero Stage (Layers 1–3) for a 100% seamless alpha dissolve into #about */}
      <div aria-hidden="true" className="glass-hero__stage">
        {/* Layer 1 (z-10) — Base portrait */}
        <div
          aria-hidden="true"
          className="glass-hero__portrait glass-hero__portrait--base"
          style={{ backgroundImage: `url("${config.images.base}")` }}
        />

        {/* Layer 2 (z-20) — Liquid-glass reveal portrait */}
        <div
          ref={revealRef}
          aria-hidden="true"
          className="glass-hero__portrait glass-hero__portrait--reveal"
          style={{ backgroundImage: `url("${config.images.reveal}")` }}
        />

        {/* Dark-mode atmospheric studio veil (0% opacity in Light Mode) */}
        <div aria-hidden="true" className="glass-hero__dark-veil" />

        {/* Mobile-only lower frost scrim for crisp small-screen readability */}
        <div aria-hidden="true" className="glass-hero__mobile-scrim" />

        {/* Layer 3 (z-30) — Technical grid & structural circle */}
        <div aria-hidden="true" className="glass-hero__technical">
          <div className="glass-hero__grid" />
          <svg
            className="glass-hero__reticle"
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Solid structural circle */}
            <circle
              cx="860"
              cy="435"
              r="345"
              stroke="rgba(11, 22, 34, 0.11)"
              strokeWidth="1"
            />
            {/* Dashed white accent ring */}
            <circle
              cx="860"
              cy="435"
              r="345"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="1"
              strokeDasharray="2 10"
            />
            {/* Four 24px cardinal calibration ticks (N, S, W, E) */}
            <line
              x1="860"
              y1="78"
              x2="860"
              y2="102"
              stroke="rgba(11, 22, 34, 0.16)"
              strokeWidth="1"
            />
            <line
              x1="860"
              y1="768"
              x2="860"
              y2="792"
              stroke="rgba(11, 22, 34, 0.16)"
              strokeWidth="1"
            />
            <line
              x1="503"
              y1="435"
              x2="527"
              y2="435"
              stroke="rgba(11, 22, 34, 0.16)"
              strokeWidth="1"
            />
            <line
              x1="1193"
              y1="435"
              x2="1217"
              y2="435"
              stroke="rgba(11, 22, 34, 0.16)"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      {/* Layer 4 (z-40) — Editorial content */}
      <div className="glass-hero__content">
        <div className="glass-hero__left-stack">
          {/* Top Status Indicator */}
          {config.status && (
            <div className="glass-hero__status">
              <span className="glass-hero__status-dot" aria-hidden="true" />
              <span>{config.status}</span>
            </div>
          )}

          {/* Main 2-Line Display Headline */}
          <h1 className="glass-hero__headline">
            {config.headlineLines.map((line, index) => {
              const isLast = index === config.headlineLines.length - 1;
              return (
                <span
                  key={line}
                  className={`glass-hero__headline-mask${isLast ? ' glass-hero__headline-mask--last' : ''}`}
                >
                  <span
                    className={`glass-hero__headline-line glass-hero__headline-line--${index + 1}${
                      index === 1 ? ' glass-hero__headline-line--accent' : ''
                    }`}
                  >
                    {line}
                  </span>
                </span>
              );
            })}
          </h1>

          {/* Narrative Description with Underlined Highlight Phrase */}
          <p className="glass-hero__bio">
            {config.bioLines.map((line) => (
              <span key={line} className="glass-hero__bio-line">
                {line}
              </span>
            ))}
            <span className="glass-hero__bio-line">
              {config.bioHighlightPrefix}
              <span className="glass-hero__highlight-phrase">
                {config.bioHighlightPhrase}
                <svg
                  className="glass-hero__phrase-curve"
                  viewBox="0 0 160 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9C45 3 115 3 158 8.5"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </p>

          {/* 4 Capability Pills */}
          {config.capabilities && config.capabilities.length > 0 && (
            <div className="glass-hero__capability-row">
              {config.capabilities.map((cap) => {
                const IconComp = CAPABILITY_ICONS[cap.icon] || Code2;
                return (
                  <div key={cap.label} className="glass-hero__capability-pill">
                    <IconComp size={15} className="glass-hero__capability-icon" aria-hidden="true" />
                    <span>{cap.label}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Primary & Secondary Action Buttons */}
          <div className="glass-hero__cta-row">
            <a
              href={config.secondaryCta.href}
              className="glass-hero__pill-cta glass-hero__pill-cta--primary"
              {...secondaryLinkProps}
            >
              <span>{config.secondaryCta.label}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href={config.primaryCta.href}
              className="glass-hero__pill-cta glass-hero__pill-cta--outline"
              {...primaryLinkProps}
            >
              <span>{config.primaryCta.label}</span>
              <Send size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Subtle Handwritten Cursive Note (Desktop) */}
        {config.handwrittenNote && config.handwrittenNote.length > 0 && (
          <div className="glass-hero__cursive-note" aria-hidden="true">
            <div className="glass-hero__cursive-text">
              {config.handwrittenNote.map((word) => (
                <span key={word} className="glass-hero__cursive-word">
                  {word}
                </span>
              ))}
            </div>
            <svg
              className="glass-hero__cursive-curve"
              width="58"
              height="38"
              viewBox="0 0 60 40"
              fill="none"
            >
              <path
                d="M5 5 C 25 35, 45 10, 55 35"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="3 3"
              />
            </svg>
          </div>
        )}

        {/* Top-Right Cursive Impact Note (Desktop) */}
        {config.impactNote && (
          <div className="glass-hero__impact-note" aria-hidden="true">
            <span>{config.impactNote}</span>
            <svg width="42" height="24" viewBox="0 0 40 24" fill="none">
              <path
                d="M5 20 C 15 5, 25 5, 35 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M28 14 L35 15 L32 22"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        {/* 4 Floating Animated Cards Around Portrait (Desktop) */}
        {config.floatingCards && config.floatingCards.length > 0 && (
          <div className="glass-hero__floating-cards" aria-hidden="true">
            {config.floatingCards.map((card) => {
              const IconComp = CAPABILITY_ICONS[card.icon] || FileText;
              return (
                <div
                  key={card.id}
                  className={`glass-hero__floating-card glass-hero__floating-card--${card.pos} glass-hero__floating-card--${card.floatClass}`}
                >
                  <div className="glass-hero__floating-card-icon">
                    <IconComp size={18} />
                  </div>
                  <div className="glass-hero__floating-card-text">
                    <strong>{card.title}</strong>
                    {card.subtitle && <span>{card.subtitle}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <p className="glass-hero__manifesto" aria-label={config.manifestoLines.join(' ')}>
          {config.manifestoLines.map((line) => (
            <span key={line} className="glass-hero__manifesto-line">
              {line}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
