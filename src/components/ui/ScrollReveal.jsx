import { useEffect } from 'react';

/**
 * ScrollReveal
 * Lightweight IntersectionObserver orchestrator that adds smooth fade-in,
 * slide-up, and subtle scale-in reveal animations with clean stagger delays
 * to headings, images, cards, and content blocks across every portfolio section.
 *
 * - Runs once per element on scroll entry (never re-hides on scroll up).
 * - Clears reveal transform/will-change after settling so native hover lifts
 *   and marquee animations remain 100% unobstructed.
 * - Fully respects prefers-reduced-motion.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return undefined;

    const cleanupTimers = [];
    const trackedNodes = [];
    const vh = window.innerHeight || 900;

    const register = (el, { delay = 0, y = 24, scale = 0.975, triggerEl = null } = {}) => {
      if (!el || el.dataset.srBound === '1') return;
      el.dataset.srBound = '1';
      el.classList.add('sr-item');
      el.style.setProperty('--sr-delay', `${delay}ms`);
      el.style.setProperty('--sr-y', `${y}px`);
      el.style.setProperty('--sr-scale', String(scale));
      trackedNodes.push({ el, delay, triggerEl: triggerEl || el });
    };

    const registerList = (selector, { baseDelay = 0, step = 90, mod = 4, y = 24, scale = 0.975, triggerSelector = null } = {}) => {
      const nodes = Array.from(document.querySelectorAll(selector));
      const triggerEl = triggerSelector ? document.querySelector(triggerSelector) : null;
      nodes.forEach((node, idx) => {
        const slot = mod > 0 ? idx % mod : idx;
        register(node, {
          delay: baseDelay + slot * step,
          y,
          scale,
          triggerEl: triggerEl || node,
        });
      });
    };

    // 1. About Me (#about) — Portrait bezel, text blocks & timeline points
    register(document.querySelector('#about .about-editorial-stage'), {
      delay: 40,
      y: 28,
      scale: 0.96,
    });
    registerList('#about .about-content-block', {
      baseDelay: 70,
      step: 85,
      mod: 0,
      y: 22,
      scale: 0.985,
    });
    registerList('#about .about-timeline-item', {
      baseDelay: 120,
      step: 55,
      mod: 3,
      y: 16,
      scale: 0.99,
    });

    // 2. Professional Experience (#experience)
    registerList('#experience .card-flat', {
      baseDelay: 60,
      step: 100,
      mod: 3,
      y: 26,
      scale: 0.975,
    });
    registerList('#experience .experience-logo-box', {
      baseDelay: 140,
      step: 80,
      mod: 3,
      y: 14,
      scale: 0.94,
    });

    // 3. Projects (#projects) — Header controls + marquee container
    register(document.querySelector('#projects .view-all-projects-btn')?.parentElement, {
      delay: 80,
      y: 16,
      scale: 0.98,
    });
    register(document.querySelector('#projects .projects-scroll-container'), {
      delay: 110,
      y: 28,
      scale: 0.98,
    });

    // 4. Education & Qualifications (#education) — 3-column single-row cards
    registerList('#education .education-card-item', {
      baseDelay: 40,
      step: 105,
      mod: 3,
      y: 28,
      scale: 0.97,
    });

    // 5. Certifications (#certifications) — Header CTA + showcase stage
    register(document.querySelector('#certifications .view-all-cert-header-btn'), {
      delay: 80,
      y: 16,
      scale: 0.98,
    });
    register(document.querySelector('#certifications .cert-showcase-outer-container'), {
      delay: 110,
      y: 28,
      scale: 0.975,
    });

    // 6. Skills (#skills) — Both interactive marquee rows staggered
    registerList('#skills .skills-interactive-scroll-row', {
      baseDelay: 60,
      step: 115,
      mod: 2,
      y: 22,
      scale: 0.985,
    });

    // 7. Extracurricular Activities (#activities) — Cards & photo galleries
    registerList('#activities .card-flat-light', {
      baseDelay: 40,
      step: 95,
      mod: 3,
      y: 28,
      scale: 0.97,
    });
    registerList('#activities .photo-hover-container', {
      baseDelay: 120,
      step: 60,
      mod: 3,
      y: 16,
      scale: 0.96,
    });

    // 8. Blogs (#blogs) — Header actions + 3 blog cards (triggered together so mobile horizontal swipe stays visible)
    register(document.querySelector('#blogs .blog-header-actions'), {
      delay: 80,
      y: 16,
      scale: 0.98,
    });
    registerList('#blogs .blog-card-slot', {
      baseDelay: 60,
      step: 105,
      mod: 3,
      y: 28,
      scale: 0.97,
      triggerSelector: '#blogs .blog-cards-grid',
    });

    // 9. Contact (#contact) — Form card + 3D Globe column
    register(document.querySelector('#contact .contact-card-white'), {
      delay: 60,
      y: 28,
      scale: 0.975,
    });
    register(document.querySelector('#contact .contact-globe-column'), {
      delay: 170,
      y: 28,
      scale: 0.965,
    });

    const settleElement = (el, delay) => {
      if (el.dataset.srDone === '1') return;
      el.dataset.srDone = '1';
      el.classList.add('sr-in');
      const timer = window.setTimeout(() => {
        el.classList.add('sr-done');
        el.style.removeProperty('--sr-delay');
        el.style.removeProperty('--sr-y');
        el.style.removeProperty('--sr-scale');
      }, delay + 780);
      cleanupTimers.push(timer);
    };

    // Map each trigger element to all target elements it reveals
    const triggerMap = new Map();
    trackedNodes.forEach(({ el, delay, triggerEl }) => {
      const rect = triggerEl.getBoundingClientRect();
      // Immediately reveal anything already visible or scrolled past
      if (rect.top < vh * 0.94) {
        if (rect.bottom < 0) {
          el.classList.add('sr-in', 'sr-done');
          el.dataset.srDone = '1';
        } else {
          settleElement(el, delay);
        }
        return;
      }

      if (!triggerMap.has(triggerEl)) {
        triggerMap.set(triggerEl, []);
      }
      triggerMap.get(triggerEl).push({ el, delay });
    });

    let observer = null;
    if (triggerMap.size > 0 && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) return;
            const targets = triggerMap.get(entry.target);
            if (targets) {
              targets.forEach(({ el, delay }) => settleElement(el, delay));
              triggerMap.delete(entry.target);
            }
            observer.unobserve(entry.target);
          });
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -6% 0px',
        }
      );

      triggerMap.forEach((_, triggerEl) => {
        observer.observe(triggerEl);
      });
    } else {
      // Fallback if IntersectionObserver unavailable
      trackedNodes.forEach(({ el, delay }) => settleElement(el, delay));
    }

    return () => {
      if (observer) observer.disconnect();
      cleanupTimers.forEach((t) => window.clearTimeout(t));
      trackedNodes.forEach(({ el }) => {
        el.classList.remove('sr-item', 'sr-in', 'sr-done');
        el.style.removeProperty('--sr-delay');
        el.style.removeProperty('--sr-y');
        el.style.removeProperty('--sr-scale');
        delete el.dataset.srBound;
        delete el.dataset.srDone;
      });
    };
  }, []);

  return null;
}
