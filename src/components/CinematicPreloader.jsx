import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './cinematic-preloader.css';

const PRELOADER_LETTERS = ['R', 'A', 'S', 'H', 'M', 'I', 'N', 'D', 'A'];
const SESSION_KEY = 'rash_cinematic_preloader_seen';

function shouldPlayPreloader() {
  if (typeof window === 'undefined') return false;
  try {
    const navEntries = window.performance?.getEntriesByType?.('navigation');
    const isReload = navEntries && navEntries[0]?.type === 'reload';
    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    return !alreadySeen || isReload;
  } catch {
    return true;
  }
}

export default function CinematicPreloader({ onComplete }) {
  const [visible, setVisible] = useState(() => shouldPlayPreloader());
  const overlayRef = useRef(null);
  const canvasRef = useRef(null);
  const ghostRefs = useRef([]);
  const letterRefs = useRef([]);
  const orbRefs = useRef([]);

  // Synchronously mark preloader active before paint so Home holds its entrance with zero race condition
  useLayoutEffect(() => {
    if (!visible) {
      document.documentElement.removeAttribute('data-preloader-active');
      return;
    }

    document.documentElement.setAttribute('data-preloader-active', '1');
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }

    return () => {
      document.documentElement.removeAttribute('data-preloader-active');
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [visible]);

  // Moving black-and-white blockchain constellation background canvas
  useEffect(() => {
    if (!visible) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = Math.min(Math.floor((width * height) / 17000), 82);
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.52,
        vy: (Math.random() - 0.5) * 0.52,
        radius: Math.random() * 2 + 1.2,
        alpha: Math.random() * 0.48 + 0.28,
        sparkle: Math.random() > 0.78,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let clock = 0;

    const drawFrame = () => {
      clock += 0.018;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        // Blockchain connecting filaments
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 130) {
            const lineAlpha = (1 - dist / 130) * 0.28;
            ctx.strokeStyle = `rgba(244, 244, 245, ${lineAlpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Node dot
        const pulse = Math.sin(clock + p.phase) * 0.25 + 0.75;
        ctx.fillStyle = `rgba(250, 250, 250, ${p.alpha * pulse * 0.92})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle 4-point star glint
        if (p.sparkle && pulse > 0.8) {
          const starLen = p.radius * 3.4;
          ctx.strokeStyle = `rgba(255, 255, 255, ${(pulse - 0.8) * 1.45})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(p.x - starLen, p.y);
          ctx.lineTo(p.x + starLen, p.y);
          ctx.moveTo(p.x, p.y - starLen);
          ctx.lineTo(p.x, p.y + starLen);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId !== null) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, [visible]);

  useLayoutEffect(() => {
    if (!visible) return;

    const overlay = overlayRef.current;
    if (!overlay) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx = null;

    const startTimeline = () => {
      const containerRect = overlay.getBoundingClientRect();
      const vw = containerRect.width || window.innerWidth;
      const slots = ghostRefs.current.map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left - containerRect.left,
          y: rect.top - containerRect.top,
          width: rect.width,
          height: rect.height,
        };
      });

      const pad = slots[0].x;
      const letters = letterRefs.current;
      const orbs = orbRefs.current.filter(Boolean);

      ctx = gsap.context(() => {
        // Subtle ambient sine float on the 3 monochrome glow orbs
        if (!reducedMotion && orbs.length > 0) {
          orbs.forEach((orb, idx) => {
            gsap.to(orb, {
              x: idx % 2 === 0 ? 34 : -30,
              y: idx === 1 ? -28 : 26,
              scale: idx === 2 ? 1.07 : 1.05,
              duration: 4.2 + idx * 0.9,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          });
        }

        const triggerHomeReveal = () => {
          document.documentElement.removeAttribute('data-preloader-active');
          window.dispatchEvent(new CustomEvent('portfolio:home-reveal'));
        };

        const finish = () => {
          document.documentElement.removeAttribute('data-preloader-active');
          document.documentElement.style.overflow = '';
          document.body.style.overflow = '';
          setVisible(false);
          if (typeof onComplete === 'function') {
            onComplete();
          }
        };

        if (reducedMotion) {
          letters.forEach((el, i) => {
            gsap.set(el, { x: slots[i].x, y: slots[i].y, opacity: 1 });
          });
          triggerHomeReveal();
          gsap.to(overlay, {
            yPercent: -100,
            duration: 0.5,
            delay: 0.35,
            ease: 'power3.inOut',
            onComplete: finish,
          });
          return;
        }

        // Measure exact typographic group widths for clean 4-corner clockwork assembly:
        // Corner 1 (bottom-left):  R   (index 0)
        // Corner 2 (bottom-right): ASH (indices 1..3)
        // Corner 3 (top-right):    MI  (indices 4..5)
        // Corner 4 (top-left):     NDA (indices 6..8)
        const baseY = slots[0].y;
        const topY = pad;

        const wAsh = slots[3].x + slots[3].width - slots[1].x;
        const wMi = slots[5].x + slots[5].width - slots[4].x;
        const wNda = slots[8].x + slots[8].width - slots[6].x;

        const ashGroup = [1, 2, 3];
        const miGroup = [4, 5];
        const ndaGroup = [6, 7, 8];

        // Initial perimeter positions with exact kerning inside each corner group
        gsap.set(letters[0], { x: slots[0].x, y: baseY, opacity: 1 });
        ashGroup.forEach((i) => {
          gsap.set(letters[i], {
            x: vw - pad - wAsh + (slots[i].x - slots[1].x),
            y: baseY,
            opacity: 1,
          });
        });
        miGroup.forEach((i) => {
          gsap.set(letters[i], {
            x: vw - pad - wMi + (slots[i].x - slots[4].x),
            y: topY,
            opacity: 1,
          });
        });
        ndaGroup.forEach((i) => {
          gsap.set(letters[i], {
            x: pad + (slots[i].x - slots[6].x),
            y: topY,
            opacity: 1,
          });
        });

        const tl = gsap.timeline({ onComplete: finish });

        // Step 1 (0.00s–0.85s):
        // ASH slides left into Slots 1..3 (R -> RASH);
        // MI drops down right edge to baseline;
        // NDA slides right along top edge to top-right
        ashGroup.forEach((i) => {
          tl.to(
            letters[i],
            { x: slots[i].x, duration: 0.85, ease: 'power2.inOut' },
            0
          );
        });
        miGroup.forEach((i) => {
          tl.to(
            letters[i],
            { y: baseY, duration: 0.85, ease: 'power2.inOut' },
            0
          );
        });
        ndaGroup.forEach((i) => {
          tl.to(
            letters[i],
            {
              x: vw - pad - wNda + (slots[i].x - slots[6].x),
              duration: 0.85,
              ease: 'power2.inOut',
            },
            0
          );
        });

        // Step 2 (1.05s–1.85s):
        // MI slides left into Slots 4..5 (RASH -> RASHMI);
        // NDA drops down right edge to baseline
        miGroup.forEach((i) => {
          tl.to(
            letters[i],
            { x: slots[i].x, duration: 0.8, ease: 'power2.inOut' },
            1.05
          );
        });
        ndaGroup.forEach((i) => {
          tl.to(
            letters[i],
            { y: baseY, duration: 0.8, ease: 'power2.inOut' },
            1.05
          );
        });

        // Step 3 (2.05s–2.75s):
        // NDA slides left into Slots 6..8 (RASHMI -> RASHMINDA)
        ndaGroup.forEach((i) => {
          tl.to(
            letters[i],
            { x: slots[i].x, duration: 0.72, ease: 'power2.inOut' },
            2.05
          );
        });

        // Exit (3.20s–4.25s):
        // Fire synchronized Home reveal at 3.58s as the rising curtain uncovers the Home canvas,
        // so the full bottom-to-top photo slide-up & headline entrance play visibly in lockstep.
        tl.to(
          overlay,
          { yPercent: -100, duration: 1.05, ease: 'power3.inOut' },
          3.2
        ).call(triggerHomeReveal, null, 3.58);
      }, overlay);
    };

    let cancelled = false;
    const readyPromise = document.fonts?.ready || Promise.resolve();
    readyPromise.then(() => {
      if (!cancelled) {
        startTimeline();
      }
    });

    return () => {
      cancelled = true;
      if (ctx) ctx.revert();
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="cinematic-preloader"
      role="status"
      aria-label="Loading Rashminda Aluvihare portfolio"
    >
      {/* Subtle Monochrome Micro-Dot Grid */}
      <div className="cinematic-preloader__grid" aria-hidden="true" />

      {/* 3 Large Softly Blurred Floating Monochrome Glow Orbs */}
      <div
        ref={(el) => {
          orbRefs.current[0] = el;
        }}
        className="cinematic-preloader__orb cinematic-preloader__orb--1"
        aria-hidden="true"
      />
      <div
        ref={(el) => {
          orbRefs.current[1] = el;
        }}
        className="cinematic-preloader__orb cinematic-preloader__orb--2"
        aria-hidden="true"
      />
      <div
        ref={(el) => {
          orbRefs.current[2] = el;
        }}
        className="cinematic-preloader__orb cinematic-preloader__orb--3"
        aria-hidden="true"
      />

      {/* Moving Black-and-White Blockchain Network Canvas */}
      <canvas
        ref={canvasRef}
        className="cinematic-preloader__canvas"
        aria-hidden="true"
      />

      {/* Subtle 4% SVG Film-Grain Overlay */}
      <svg className="cinematic-preloader__grain" aria-hidden="true">
        <filter id="cinematic-preloader-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#cinematic-preloader-noise)" />
      </svg>

      {/* Hidden Ghost Flex Row Anchored Bottom-Left for Exact Slot Measurement */}
      <div className="cinematic-preloader__ghost" aria-hidden="true">
        {PRELOADER_LETTERS.map((char, idx) => (
          <span
            key={`ghost-${char}-${idx}`}
            ref={(el) => {
              ghostRefs.current[idx] = el;
            }}
            className="cinematic-preloader__ghost-char"
          >
            {char}
          </span>
        ))}
      </div>

      {/* Kinetic Perimeter Letters */}
      <div className="cinematic-preloader__stage" aria-hidden="true">
        {PRELOADER_LETTERS.map((char, idx) => (
          <span
            key={`letter-${char}-${idx}`}
            ref={(el) => {
              letterRefs.current[idx] = el;
            }}
            className="cinematic-preloader__letter"
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}
