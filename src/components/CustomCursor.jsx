import { useEffect, useRef } from 'react';
import './custom-cursor.css';

const DOT_LERP = 0.55;
const RING_LERP = 0.14;

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  '.editorial-hero-domain-chip',
  '.skill-logo-card',
  '.nav-pill-link',
  '.floating-social-btn',
].join(', ');

const MEDIA_SELECTOR = [
  '.project-card-banner',
  '.single-cert-showcase',
  '.about-editorial-canvas',
].join(', ');

const INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const rippleRef = useRef(null);

  useEffect(() => {
    // Only enable on desktop/laptop devices with a true fine pointer & hover support
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;

    const dotEl = dotRef.current;
    const ringEl = ringRef.current;
    const labelEl = labelRef.current;
    const rippleEl = rippleRef.current;
    if (!dotEl || !ringEl) return undefined;

    const target = { x: -100, y: -100 };
    const dotPos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };

    let visible = false;
    let rafId = null;
    let currentMode = 'default';
    let pressed = false;
    let rippleTimeout = null;

    const setCursorMode = (mode, labelText = '') => {
      if (mode === currentMode && (!labelEl || labelEl.textContent === labelText)) return;
      currentMode = mode;
      ringEl.setAttribute('data-mode', mode);
      dotEl.setAttribute('data-mode', mode);
      if (labelEl) {
        labelEl.textContent = labelText;
      }
    };

    const setVisibility = (isVisible) => {
      if (visible === isVisible) return;
      visible = isVisible;
      dotEl.classList.toggle('is-visible', isVisible);
      ringEl.classList.toggle('is-visible', isVisible);
      document.documentElement.classList.toggle('has-custom-cursor', isVisible);
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      rafId = null;

      const dotFactor = reducedMotion ? 1 : DOT_LERP;
      const ringFactor = reducedMotion ? 1 : RING_LERP;

      dotPos.x += (target.x - dotPos.x) * dotFactor;
      dotPos.y += (target.y - dotPos.y) * dotFactor;

      ringPos.x += (target.x - ringPos.x) * ringFactor;
      ringPos.y += (target.y - ringPos.y) * ringFactor;

      dotEl.style.transform = `translate3d(${dotPos.x.toFixed(2)}px, ${dotPos.y.toFixed(2)}px, 0)`;
      ringEl.style.transform = `translate3d(${ringPos.x.toFixed(2)}px, ${ringPos.y.toFixed(2)}px, 0)`;

      const dx = Math.abs(target.x - ringPos.x);
      const dy = Math.abs(target.y - ringPos.y);
      if (visible && (dx > 0.12 || dy > 0.12)) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const resolveTargetMode = (el) => {
      if (!el || !(el instanceof Element)) return { mode: 'default', label: '' };
      if (el.closest(INPUT_SELECTOR)) return { mode: 'text', label: '' };
      if (el.closest(INTERACTIVE_SELECTOR)) return { mode: 'pointer', label: '' };
      if (el.closest(MEDIA_SELECTOR)) {
        const isProject = Boolean(el.closest('.project-card-banner'));
        return { mode: 'media', label: isProject ? 'VIEW' : 'LOOK' };
      }
      return { mode: 'default', label: '' };
    };

    const handleMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (!visible) {
        // Snap immediately on first entry so cursor never flies in from off-screen
        dotPos.x = target.x;
        dotPos.y = target.y;
        ringPos.x = target.x;
        ringPos.y = target.y;
        setVisibility(true);
      }

      const { mode, label } = resolveTargetMode(e.target);
      setCursorMode(mode, label);
      startLoop();
    };

    const handleMouseDown = (e) => {
      if (e.button !== 0) return;
      pressed = true;
      ringEl.classList.add('is-pressed');
      dotEl.classList.add('is-pressed');

      if (rippleEl && !reducedMotion) {
        rippleEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        rippleEl.classList.remove('is-pulsing');
        // Force reflow to restart CSS ripple cleanly
        void rippleEl.offsetWidth;
        rippleEl.classList.add('is-pulsing');
        if (rippleTimeout) window.clearTimeout(rippleTimeout);
        rippleTimeout = window.setTimeout(() => {
          rippleEl.classList.remove('is-pulsing');
        }, 480);
      }
    };

    const handleMouseUp = () => {
      if (!pressed) return;
      pressed = false;
      ringEl.classList.remove('is-pressed');
      dotEl.classList.remove('is-pressed');
    };

    const handleMouseLeaveWindow = (e) => {
      if (!e.relatedTarget && !e.toElement) {
        setVisibility(false);
      }
    };

    const handleWindowBlur = () => {
      setVisibility(false);
    };

    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseout', handleMouseLeaveWindow, { passive: true });
    window.addEventListener('blur', handleWindowBlur, { passive: true });

    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', handleMotionChange);
    } else if (typeof reducedMotionQuery.addListener === 'function') {
      reducedMotionQuery.addListener(handleMotionChange);
    }

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseout', handleMouseLeaveWindow);
      window.removeEventListener('blur', handleWindowBlur);
      if (typeof reducedMotionQuery.removeEventListener === 'function') {
        reducedMotionQuery.removeEventListener('change', handleMotionChange);
      } else if (typeof reducedMotionQuery.removeListener === 'function') {
        reducedMotionQuery.removeListener(handleMotionChange);
      }
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (rippleTimeout) window.clearTimeout(rippleTimeout);
    };
  }, []);

  return (
    <div className="editorial-cursor-layer" aria-hidden="true">
      {/* Click Ripple Ring */}
      <div ref={rippleRef} className="editorial-cursor-ripple" />

      {/* Outer Trailing Orbital Ring */}
      <div ref={ringRef} className="editorial-cursor-ring" data-mode="default">
        <span className="editorial-cursor-ring-inner" />
        <span ref={labelRef} className="editorial-cursor-label" />
      </div>

      {/* Inner Precision Core Dot */}
      <div ref={dotRef} className="editorial-cursor-dot" data-mode="default">
        <span className="editorial-cursor-dot-inner" />
      </div>
    </div>
  );
}
