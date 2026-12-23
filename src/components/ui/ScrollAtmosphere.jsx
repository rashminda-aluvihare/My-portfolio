import { useEffect, useRef } from 'react';

/**
 * Curated monochrome-editorial per-section atmospheres for Light & Dark Mode.
 * Smoothly blends subtle neutral alabaster, warm stone, cool graphite, and
 * matte obsidian tones across sections to match the Monochrome Home Page.
 */
const SECTION_ATMOSPHERES = [
  {
    id: 'home',
    light: { bg: [255, 255, 255], glow1: [24, 24, 27, 0.035], glow2: [113, 113, 122, 0.035] },
    dark: { bg: [9, 9, 11], glow1: [255, 255, 255, 0.05], glow2: [161, 161, 170, 0.04] },
  },
  {
    id: 'about',
    light: { bg: [250, 250, 251], glow1: [24, 24, 27, 0.045], glow2: [113, 113, 122, 0.05] },
    dark: { bg: [11, 11, 14], glow1: [255, 255, 255, 0.055], glow2: [161, 161, 170, 0.045] },
  },
  {
    id: 'experience',
    light: { bg: [244, 244, 247], glow1: [39, 39, 42, 0.055], glow2: [113, 113, 122, 0.05] },
    dark: { bg: [15, 15, 19], glow1: [228, 228, 231, 0.06], glow2: [113, 113, 122, 0.06] },
  },
  {
    id: 'projects',
    light: { bg: [246, 246, 246], glow1: [24, 24, 27, 0.05], glow2: [82, 82, 91, 0.055] },
    dark: { bg: [11, 12, 14], glow1: [250, 250, 250, 0.065], glow2: [161, 161, 170, 0.05] },
  },
  {
    id: 'education',
    light: { bg: [244, 245, 247], glow1: [63, 63, 70, 0.055], glow2: [113, 113, 122, 0.05] },
    dark: { bg: [14, 14, 18], glow1: [228, 228, 231, 0.06], glow2: [113, 113, 122, 0.055] },
  },
  {
    id: 'certifications',
    light: { bg: [247, 246, 243], glow1: [82, 82, 91, 0.05], glow2: [161, 161, 170, 0.06] },
    dark: { bg: [16, 15, 15], glow1: [244, 244, 245, 0.06], glow2: [161, 161, 170, 0.05] },
  },
  {
    id: 'skills',
    light: { bg: [243, 244, 246], glow1: [24, 24, 27, 0.055], glow2: [113, 113, 122, 0.05] },
    dark: { bg: [11, 11, 14], glow1: [250, 250, 250, 0.06], glow2: [161, 161, 170, 0.05] },
  },
  {
    id: 'activities',
    light: { bg: [246, 247, 246], glow1: [39, 39, 42, 0.05], glow2: [113, 113, 122, 0.055] },
    dark: { bg: [13, 14, 14], glow1: [228, 228, 231, 0.06], glow2: [113, 113, 122, 0.05] },
  },
  {
    id: 'blogs',
    light: { bg: [245, 245, 248], glow1: [63, 63, 70, 0.05], glow2: [113, 113, 122, 0.05] },
    dark: { bg: [14, 14, 17], glow1: [244, 244, 245, 0.06], glow2: [161, 161, 170, 0.05] },
  },
  {
    id: 'contact',
    light: { bg: [248, 248, 249], glow1: [24, 24, 27, 0.055], glow2: [82, 82, 91, 0.055] },
    dark: { bg: [10, 10, 12], glow1: [255, 255, 255, 0.065], glow2: [161, 161, 170, 0.05] },
  },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function mixRgb(a, b, t) {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

function mixRgba(a, b, t) {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
    Number(lerp(a[3], b[3], t).toFixed(3)),
  ];
}

export default function ScrollAtmosphere({ theme = 'light' }) {
  const layerRef = useRef(null);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;

    const modeKey = theme === 'dark' ? 'dark' : 'light';
    let rafId = null;

    const computeAndApply = () => {
      rafId = null;
      const scrollMid = window.scrollY + window.innerHeight * 0.48;

      const stops = [];
      for (const spec of SECTION_ATMOSPHERES) {
        const node = document.getElementById(spec.id);
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const center = spec.id === 'home' ? top + rect.height * 0.48 : top + Math.min(rect.height * 0.35, 280);
        stops.push({ center, palette: spec[modeKey] });
      }

      if (stops.length === 0) return;

      let from = stops[0].palette;
      let to = stops[0].palette;
      let t = 0;

      if (scrollMid <= stops[0].center) {
        from = stops[0].palette;
        to = stops[0].palette;
        t = 0;
      } else if (scrollMid >= stops[stops.length - 1].center) {
        from = stops[stops.length - 1].palette;
        to = stops[stops.length - 1].palette;
        t = 1;
      } else {
        for (let i = 0; i < stops.length - 1; i++) {
          const cur = stops[i];
          const next = stops[i + 1];
          if (scrollMid >= cur.center && scrollMid <= next.center) {
            const span = Math.max(1, next.center - cur.center);
            t = smoothstep((scrollMid - cur.center) / span);
            from = cur.palette;
            to = next.palette;
            break;
          }
        }
      }

      const bg = mixRgb(from.bg, to.bg, t);
      const glow1 = mixRgba(from.glow1, to.glow1, t);
      const glow2 = mixRgba(from.glow2, to.glow2, t);

      el.style.setProperty('--atm-bg', `rgb(${bg[0]}, ${bg[1]}, ${bg[2]})`);
      el.style.setProperty('--atm-glow-1', `rgba(${glow1[0]}, ${glow1[1]}, ${glow1[2]}, ${glow1[3]})`);
      el.style.setProperty('--atm-glow-2', `rgba(${glow2[0]}, ${glow2[1]}, ${glow2[2]}, ${glow2[3]})`);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(computeAndApply);
      }
    };

    computeAndApply();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [theme]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="scroll-atmosphere-layer"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        backgroundColor: 'var(--atm-bg, var(--color-bg))',
        backgroundImage: `
          radial-gradient(ellipse 75% 60% at 14% 22%, var(--atm-glow-1, transparent) 0%, transparent 72%),
          radial-gradient(ellipse 70% 58% at 86% 78%, var(--atm-glow-2, transparent) 0%, transparent 72%)
        `,
        transition: 'background-color 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    />
  );
}
