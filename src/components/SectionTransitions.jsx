import { useEffect } from 'react';

const LERP_FACTOR = 0.16;
const SETTLE_EPSILON = 0.0008;

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(t) {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeOutQuart(t) {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 4);
}

function smoothstep(t) {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

/**
 * Computes an element's untransformed vertical offset relative to an ancestor
 * section using offsetTop/offsetParent so transforms never cause feedback loops.
 */
function getLayoutOffsetTop(el, ancestor) {
  let offset = 0;
  let current = el;
  while (current && current !== ancestor) {
    offset += current.offsetTop || 0;
    current = current.offsetParent;
  }
  return offset;
}

/**
 * SectionTransitions
 * Drives a continuous, rAF-smoothed downward scroll flow across the entire
 * portfolio: Home -> About -> Experience -> Projects -> Education ->
 * Certifications -> Skills -> Activities -> Blogs -> Contact.
 *
 * As the user scrolls down:
 * - The current section gradually fades out and glides upward.
 * - Simultaneously, the incoming section's title emerges with an elegant lift
 *   & subtle scale while its content flows naturally into place.
 *
 * Uses pure GPU transform/opacity CSS variables with zero React re-renders,
 * automatic idle sleep when settled, and full prefers-reduced-motion support.
 */
export default function SectionTransitions() {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let rafId = null;

    const collectElements = () => {
      const homeSection = document.getElementById('home');
      const homeInfo = homeSection?.querySelector('.editorial-hero-info-stage') || null;
      const homeCutoutImg = homeSection?.querySelector('.editorial-hero-cutout-img') || null;
      const homeTypo = homeSection?.querySelector('.editorial-hero-typo-layer') || null;

      const sections = Array.from(
        document.querySelectorAll('main > section:not(#home):not(#editorial-intro)')
      );

      const entries = sections.map((section, idx) => {
        const bodies = Array.from(
          section.querySelectorAll(':scope > .container, :scope > .skills-marquee-wrapper-light')
        );
        const title = section.querySelector('h2');
        return {
          section,
          bodies,
          title,
          isLast: idx === sections.length - 1,
          titleOffset: title ? getLayoutOffsetTop(title, section) : 0,
          // Smoothed live state for silky physical inertia
          state: {
            titleOpacity: 1,
            titleY: 0,
            titleScale: 1,
            bodyOpacity: 1,
            bodyY: 0,
            initialized: false,
          },
        };
      });

      return {
        home: {
          section: homeSection,
          info: homeInfo,
          cutoutImg: homeCutoutImg,
          typo: homeTypo,
          state: {
            exit: 0,
            initialized: false,
          },
        },
        entries,
      };
    };

    let cached = collectElements();

    const resetAll = () => {
      const { home, entries } = cached;
      if (home.info) {
        home.info.classList.remove('st-home-ready');
        home.info.style.removeProperty('opacity');
        home.info.style.removeProperty('transform');
        home.info.style.removeProperty('--st-home-opacity');
        home.info.style.removeProperty('--st-home-y');
      }
      if (home.cutoutImg) {
        home.cutoutImg.classList.remove('st-home-ready');
        home.cutoutImg.style.removeProperty('opacity');
        home.cutoutImg.style.removeProperty('transform');
        home.cutoutImg.style.removeProperty('--st-home-opacity');
        home.cutoutImg.style.removeProperty('--st-home-y');
      }
      if (home.typo) {
        home.typo.classList.remove('st-home-ready');
        home.typo.style.removeProperty('opacity');
        home.typo.style.removeProperty('transform');
        home.typo.style.removeProperty('--st-home-opacity');
        home.typo.style.removeProperty('--st-home-y');
      }
      entries.forEach(({ section, bodies, title }) => {
        section.classList.remove('st-section-ready');
        if (title) {
          title.classList.remove('st-title-ready');
          title.style.removeProperty('--st-title-opacity');
          title.style.removeProperty('--st-title-y');
          title.style.removeProperty('--st-title-scale');
        }
        bodies.forEach((bodyEl) => {
          bodyEl.classList.remove('st-body-ready');
          bodyEl.style.removeProperty('--st-body-opacity');
          bodyEl.style.removeProperty('--st-body-y');
        });
      });
    };

    const tick = () => {
      rafId = null;

      if (reducedMotion) {
        resetAll();
        return;
      }

      const vh = window.innerHeight || 900;
      const { home, entries } = cached;
      let needsAnotherFrame = false;

      // 1. Home (#home) gradual fade-out & gentle upward drift as user scrolls into About Me
      if (home.section) {
        const homeRect = home.section.getBoundingClientRect();
        const scrolledPast = -homeRect.top;
        const homeHeight = Math.max(home.section.offsetHeight, vh);
        const exitStart = homeHeight * 0.03;
        const exitEnd = homeHeight * 0.7;
        const targetExit = smoothstep((scrolledPast - exitStart) / Math.max(1, exitEnd - exitStart));

        if (!home.state.initialized) {
          home.state.exit = targetExit;
          home.state.initialized = true;
        } else {
          const delta = targetExit - home.state.exit;
          if (Math.abs(delta) > SETTLE_EPSILON) {
            home.state.exit += delta * LERP_FACTOR;
            needsAnotherFrame = true;
          } else {
            home.state.exit = targetExit;
          }
        }

        const p = home.state.exit;

        if (home.info) {
          const op = (1 - p).toFixed(3);
          const y = `${(-p * 56).toFixed(2)}px`;
          home.info.classList.add('st-home-ready');
          home.info.style.setProperty('--st-home-opacity', op);
          home.info.style.setProperty('--st-home-y', y);
          home.info.style.opacity = op;
          home.info.style.transform = `translate3d(0, ${y}, 0)`;
        }
        if (home.cutoutImg) {
          const op = (1 - p * 0.92).toFixed(3);
          const y = `${(-p * 38).toFixed(2)}px`;
          home.cutoutImg.classList.add('st-home-ready');
          home.cutoutImg.style.setProperty('--st-home-opacity', op);
          home.cutoutImg.style.setProperty('--st-home-y', y);
          home.cutoutImg.style.opacity = op;
          home.cutoutImg.style.transform = `translate3d(0, ${y}, 0)`;
        }
        if (home.typo) {
          const op = (1 - p * 0.88).toFixed(3);
          const y = `${(-p * 26).toFixed(2)}px`;
          home.typo.classList.add('st-home-ready');
          home.typo.style.setProperty('--st-home-opacity', op);
          home.typo.style.setProperty('--st-home-y', y);
          home.typo.style.opacity = op;
          home.typo.style.transform = `translate3d(0, ${y}, 0)`;
        }
      }

      // 2. All content sections & section titles:
      //    Continuous overlapping cross-flow where the departing section glides upward & fades
      //    at the same moment the incoming section's title & content emerge seamlessly below.
      entries.forEach(({ section, bodies, title, isLast, titleOffset, state }) => {
        section.classList.add('st-section-ready');
        const secRect = section.getBoundingClientRect();

        // Target values for section title
        let targetTitleOpacity = 1;
        let targetTitleY = 0;
        let targetTitleScale = 1;

        if (title) {
          const titleTop = secRect.top + titleOffset;

          // Smooth elegant entrance as title enters lower viewport
          const enterStart = vh * 1.04;
          const enterEnd = vh * 0.6;

          // Gentle upward fade-out once title reaches the top edge band
          // (keeps all anchor-landed titles including #about locked at exact opacity: 1.000)
          const exitStart = Math.min(36, vh * 0.04);
          const exitEnd = -88;

          if (titleTop > enterEnd) {
            const p = easeOutQuart((enterStart - titleTop) / Math.max(1, enterStart - enterEnd));
            targetTitleOpacity = p;
            targetTitleY = (1 - p) * 38;
            targetTitleScale = 0.965 + p * 0.035;
          } else if (titleTop < exitStart) {
            const p = smoothstep((exitStart - titleTop) / Math.max(1, exitStart - exitEnd));
            targetTitleOpacity = 1 - p;
            targetTitleY = -p * 34;
            targetTitleScale = 1 - p * 0.025;
          }
        }

        // Target values for section body content
        let targetBodyOpacity = 1;
        let targetBodyY = 0;

        const bodyEnterStart = vh * 1.06;
        const bodyEnterEnd = vh * 0.56;

        // Overlapping exit: starts smoothly as the section's bottom reaches the upper half,
        // right while the next section's title is emerging below
        const bodyExitStart = vh * 0.5;
        const bodyExitEnd = -vh * 0.06;

        if (secRect.top > bodyEnterEnd) {
          const p = easeOutCubic((bodyEnterStart - secRect.top) / Math.max(1, bodyEnterStart - bodyEnterEnd));
          targetBodyOpacity = 0.2 + p * 0.8;
          targetBodyY = (1 - p) * 32;
        } else if (!isLast && secRect.bottom < bodyExitStart) {
          const p = smoothstep((bodyExitStart - secRect.bottom) / Math.max(1, bodyExitStart - bodyExitEnd));
          targetBodyOpacity = 1 - p * 0.92;
          targetBodyY = -p * 44;
        }

        if (!state.initialized) {
          state.titleOpacity = targetTitleOpacity;
          state.titleY = targetTitleY;
          state.titleScale = targetTitleScale;
          state.bodyOpacity = targetBodyOpacity;
          state.bodyY = targetBodyY;
          state.initialized = true;
        } else {
          const dTO = targetTitleOpacity - state.titleOpacity;
          const dTY = targetTitleY - state.titleY;
          const dTS = targetTitleScale - state.titleScale;
          const dBO = targetBodyOpacity - state.bodyOpacity;
          const dBY = targetBodyY - state.bodyY;

          if (
            Math.abs(dTO) > SETTLE_EPSILON ||
            Math.abs(dTY) > 0.05 ||
            Math.abs(dTS) > SETTLE_EPSILON ||
            Math.abs(dBO) > SETTLE_EPSILON ||
            Math.abs(dBY) > 0.05
          ) {
            state.titleOpacity += dTO * LERP_FACTOR;
            state.titleY += dTY * LERP_FACTOR;
            state.titleScale += dTS * LERP_FACTOR;
            state.bodyOpacity += dBO * LERP_FACTOR;
            state.bodyY += dBY * LERP_FACTOR;
            needsAnotherFrame = true;
          } else {
            state.titleOpacity = targetTitleOpacity;
            state.titleY = targetTitleY;
            state.titleScale = targetTitleScale;
            state.bodyOpacity = targetBodyOpacity;
            state.bodyY = targetBodyY;
          }
        }

        if (title) {
          title.classList.add('st-title-ready');
          title.style.setProperty('--st-title-opacity', state.titleOpacity.toFixed(3));
          title.style.setProperty('--st-title-y', `${state.titleY.toFixed(2)}px`);
          title.style.setProperty('--st-title-scale', state.titleScale.toFixed(4));
        }

        bodies.forEach((bodyEl) => {
          bodyEl.classList.add('st-body-ready');
          bodyEl.style.setProperty('--st-body-opacity', state.bodyOpacity.toFixed(3));
          bodyEl.style.setProperty('--st-body-y', `${state.bodyY.toFixed(2)}px`);
        });
      });

      if (needsAnotherFrame) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      cached = collectElements();
      scheduleUpdate();
    };

    const handleMotionChange = (event) => {
      reducedMotion = event.matches;
      scheduleUpdate();
    };

    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', handleMotionChange);
    } else if (typeof motionQuery.addListener === 'function') {
      motionQuery.addListener(handleMotionChange);
    }

    tick();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      if (typeof motionQuery.removeEventListener === 'function') {
        motionQuery.removeEventListener('change', handleMotionChange);
      } else if (typeof motionQuery.removeListener === 'function') {
        motionQuery.removeListener(handleMotionChange);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      resetAll();
    };
  }, []);

  return null;
}
