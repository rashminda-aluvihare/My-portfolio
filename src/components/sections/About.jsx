import React from 'react';
import aboutProfileImg from '../../assets/profile/about-profile.jpg';

/**
 * Journey Section (formerly About)
 * - Left Column: Original architectural editorial portrait frame (Rashminda Aluvihare).
 * - Right Column: Coded curved milestone timeline (easily extensible via `milestones` array).
 * - Responsive: Stacks cleanly on tablet/mobile; switches timeline to vertical list on mobile.
 */
const milestones = [
  {
    id: 'al',
    title: 'Advanced Level Examination',
    details: ['2022 – 2023', 'Bio Technology', 'Results: 1B, 2C'],
    x: 72,
    y: 168,
    align: 'left',
  },
  {
    id: 'banking',
    title: 'Banking Experience',
    details: ["People’s Bank"],
    x: 618,
    y: 204,
    align: 'left',
  },
  {
    id: 'higher-ed',
    title: 'Higher Education',
    details: ['HNDIT – SLIATE', 'GPA: 3.78'],
    x: 842,
    y: 414,
    align: 'right',
  },
  {
    id: 'internship',
    title: 'IT Industrial Internship',
    details: ['Next Professional Chapter'],
    highlight: 'Seeking Opportunities',
    x: 242,
    y: 522,
    align: 'left',
  },
];

export default function About() {
  return (
    <section
      id="journey"
      className="section section-light journey-section"
      style={{
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="journey-grid">
          {/* ── Left Column: Architectural Editorial Portrait Frame ── */}
          <div className="about-visual-column">
            <div className="about-editorial-stage">
              <div className="about-editorial-glow" aria-hidden="true" />
              <span className="about-corner about-corner--tl" aria-hidden="true" />
              <span className="about-corner about-corner--br" aria-hidden="true" />

              <div className="about-editorial-bezel">
                <div className="about-editorial-canvas">
                  <img
                    src={aboutProfileImg}
                    alt="Rashminda Aluvihare - Aspiring Business Analyst & IT Project Manager"
                    className="about-editorial-img"
                    loading="eager"
                  />
                  <div className="about-editorial-vignette" aria-hidden="true" />
                  <div className="about-editorial-caption">
                    <h3 className="about-editorial-name">Rashminda Aluvihare</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Column: Coded Curved Journey Timeline ── */}
          <div className="journey-content-column">
            <div className="journey-header">
              <h2 className="journey-title">Journey</h2>
              <p className="journey-subtitle">Every milestone shapes my next chapter.</p>
            </div>

            {/* Desktop & Tablet: Curved SVG Milestone Timeline */}
            <div className="journey-desktop-stage" aria-label="Career and education journey timeline">
              <svg
                className="journey-curve-svg"
                viewBox="0 0 1000 620"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="journeyPathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.65)" />
                    <stop offset="45%" stopColor="rgba(255,255,255,0.95)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.55)" />
                  </linearGradient>
                  <linearGradient id="journeyPathGradLight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(24,24,27,0.45)" />
                    <stop offset="45%" stopColor="rgba(9,9,11,0.92)" />
                    <stop offset="100%" stopColor="rgba(24,24,27,0.55)" />
                  </linearGradient>
                  <filter id="journeyGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <path
                  className="journey-path-glow"
                  d="M 55 168 C 460 168, 955 182, 955 316 C 955 446, 520 486, 58 552"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  className="journey-path-core"
                  d="M 55 168 C 460 168, 955 182, 955 316 C 955 446, 520 486, 58 552"
                  strokeWidth="5"
                  strokeLinecap="round"
                  filter="url(#journeyGlow)"
                />
              </svg>

              {milestones.map((item) => {
                const leftPct = (item.x / 1000) * 100;
                const topPct = (item.y / 620) * 100;
                const isRight = item.align === 'right';

                return (
                  <div
                    key={item.id}
                    className={`journey-pin ${isRight ? 'journey-pin--right' : 'journey-pin--left'}`}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                    }}
                  >
                    <div className="journey-label">
                      <h3 className="journey-label-title">{item.title}</h3>
                      {item.details.map((line, idx) => (
                        <p key={idx} className="journey-label-detail">
                          {line}
                        </p>
                      ))}
                      {item.highlight && (
                        <p className="journey-label-highlight">{item.highlight}</p>
                      )}
                    </div>
                    <span className="journey-stem" aria-hidden="true" />
                    <span className="journey-dot" aria-hidden="true" />
                  </div>
                );
              })}
            </div>

            {/* Mobile: Responsive Vertical Timeline */}
            <div className="journey-mobile-list">
              {milestones.map((item, idx) => (
                <div key={item.id} className="journey-mobile-item">
                  <div className="journey-mobile-rail" aria-hidden="true">
                    <span className="journey-mobile-dot" />
                    {idx < milestones.length - 1 && (
                      <span className="journey-mobile-line" />
                    )}
                  </div>
                  <div className="journey-mobile-card">
                    <h3 className="journey-label-title">{item.title}</h3>
                    {item.details.map((line, i) => (
                      <p key={i} className="journey-label-detail">
                        {line}
                      </p>
                    ))}
                    {item.highlight && (
                      <p className="journey-label-highlight">{item.highlight}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .journey-section {
          background-color: transparent;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          padding: clamp(82px, 9.5vh, 102px) 0 clamp(36px, 5vh, 56px);
        }

        .journey-grid {
          display: grid;
          grid-template-columns: minmax(280px, 0.85fr) minmax(0, 1.35fr);
          gap: clamp(32px, 4vw, 60px);
          align-items: center;
        }

        /* ── Left Side Architectural Editorial Portrait ── */
        .about-visual-column {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          width: 100%;
        }

        .about-editorial-stage {
          position: relative;
          width: 100%;
          max-width: min(420px, 60vh);
          padding: 12px;
          margin: 0 auto;
        }

        .about-editorial-glow {
          position: absolute;
          inset: 18px;
          border-radius: 32px;
          background: radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.14), rgba(161, 161, 170, 0.04) 58%, transparent 78%);
          filter: blur(28px);
          pointer-events: none;
          z-index: 0;
        }

        [data-theme="light"] .about-editorial-glow {
          background: radial-gradient(circle at 50% 48%, rgba(24, 24, 27, 0.14), rgba(113, 113, 122, 0.05) 58%, transparent 78%);
        }

        .about-corner {
          position: absolute;
          width: 24px;
          height: 24px;
          pointer-events: none;
          z-index: 3;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
        }

        .about-corner--tl {
          top: 0;
          left: 0;
          border-top: 1.5px solid rgba(250, 250, 250, 0.32);
          border-left: 1.5px solid rgba(250, 250, 250, 0.32);
          border-top-left-radius: 8px;
        }

        .about-corner--br {
          bottom: 0;
          right: 0;
          border-bottom: 1.5px solid rgba(250, 250, 250, 0.32);
          border-right: 1.5px solid rgba(250, 250, 250, 0.32);
          border-bottom-right-radius: 8px;
        }

        [data-theme="light"] .about-corner--tl,
        [data-theme="light"] .about-corner--br {
          border-color: rgba(9, 9, 11, 0.24);
        }

        .about-editorial-stage:hover .about-corner--tl {
          transform: translate(-3px, -3px);
        }

        .about-editorial-stage:hover .about-corner--br {
          transform: translate(3px, 3px);
        }

        .about-editorial-bezel {
          position: relative;
          z-index: 2;
          padding: 10px;
          border-radius: 28px;
          background: linear-gradient(155deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.025) 100%);
          border: 1px solid rgba(255, 255, 255, 0.13);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow:
            0 24px 56px rgba(0, 0, 0, 0.52),
            inset 0 1px 0 rgba(255, 255, 255, 0.14);
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease, box-shadow 0.45s ease;
        }

        .about-editorial-stage:hover .about-editorial-bezel {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.24);
          box-shadow:
            0 30px 68px rgba(0, 0, 0, 0.6),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }

        [data-theme="light"] .about-editorial-bezel {
          background: linear-gradient(155deg, rgba(255, 255, 255, 0.94) 0%, rgba(244, 244, 245, 0.86) 100%);
          border-color: rgba(9, 9, 11, 0.11);
          box-shadow:
            0 22px 50px rgba(9, 9, 11, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 1);
        }

        [data-theme="light"] .about-editorial-stage:hover .about-editorial-bezel {
          border-color: rgba(9, 9, 11, 0.22);
          box-shadow:
            0 28px 60px rgba(9, 9, 11, 0.16),
            inset 0 1px 0 rgba(255, 255, 255, 1);
        }

        .about-editorial-canvas {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 4.7;
          border-radius: 20px;
          overflow: hidden;
          background: #18181B;
        }

        .about-editorial-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 16%;
          display: block;
          filter: contrast(1.04) saturate(0.96);
          transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .about-editorial-stage:hover .about-editorial-img {
          transform: scale(1.03);
        }

        .about-editorial-vignette {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(9, 9, 11, 0.82) 0%,
            rgba(9, 9, 11, 0.28) 30%,
            rgba(9, 9, 11, 0) 56%
          );
          pointer-events: none;
          z-index: 2;
        }

        .about-editorial-caption {
          position: absolute;
          left: 14px;
          right: 14px;
          bottom: 14px;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 13px 18px;
          border-radius: 15px;
          background: rgba(12, 12, 15, 0.64);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
          text-align: center;
        }

        [data-theme="light"] .about-editorial-caption {
          background: rgba(255, 255, 255, 0.88);
          border-color: rgba(255, 255, 255, 0.72);
          box-shadow: 0 10px 26px rgba(9, 9, 11, 0.16);
        }

        .about-editorial-name {
          font-family: var(--font-display);
          font-size: 1.14rem;
          font-weight: 800;
          color: #FAFAFA;
          letter-spacing: -0.025em;
          line-height: 1.2;
          margin: 0;
        }

        [data-theme="light"] .about-editorial-name {
          color: #09090B;
        }

        /* ── Right Side Journey Column ── */
        .journey-content-column {
          display: flex;
          flex-direction: column;
          width: 100%;
          gap: 10px;
        }

        .journey-header {
          text-align: left;
          margin-bottom: 4px;
        }

        .journey-title {
          font-size: clamp(2rem, 3.2vw, 2.75rem);
          font-weight: 900;
          color: #F4F4F5;
          letter-spacing: -0.035em;
          line-height: 1.1;
          margin: 0 0 6px;
        }

        [data-theme="light"] .journey-title {
          color: #09090B !important;
        }

        .journey-subtitle {
          font-size: clamp(0.95rem, 1.25vw, 1.08rem);
          font-weight: 500;
          color: rgba(244, 244, 245, 0.74);
          letter-spacing: -0.01em;
          margin: 0;
        }

        [data-theme="light"] .journey-subtitle {
          color: rgba(24, 24, 27, 0.7);
        }

        /* ── Desktop Curved Stage ── */
        .journey-desktop-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 1000 / 620;
        }

        .journey-curve-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
        }

        .journey-path-glow {
          stroke: rgba(255, 255, 255, 0.14);
        }

        .journey-path-core {
          stroke: url(#journeyPathGrad);
        }

        [data-theme="light"] .journey-path-glow {
          stroke: rgba(9, 9, 11, 0.08);
        }

        [data-theme="light"] .journey-path-core {
          stroke: url(#journeyPathGradLight);
        }

        .journey-pin {
          position: absolute;
          transform: translate(-50%, -50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 2;
        }

        .journey-dot {
          width: 15px;
          height: 15px;
          border-radius: 50%;
          background: #FFFFFF;
          box-shadow:
            0 0 0 5px rgba(255, 255, 255, 0.2),
            0 0 16px rgba(255, 255, 255, 0.55);
          flex-shrink: 0;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        [data-theme="light"] .journey-dot {
          background: #09090B;
          box-shadow:
            0 0 0 5px rgba(9, 9, 11, 0.14),
            0 0 14px rgba(9, 9, 11, 0.25);
        }

        .journey-pin:hover .journey-dot {
          transform: scale(1.22);
        }

        .journey-stem {
          position: absolute;
          bottom: 50%;
          left: 50%;
          transform: translateX(-50%);
          width: 1.5px;
          height: clamp(22px, 2.8vw, 34px);
          background: linear-gradient(to top, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.3));
          pointer-events: none;
        }

        [data-theme="light"] .journey-stem {
          background: linear-gradient(to top, rgba(9, 9, 11, 0.75), rgba(9, 9, 11, 0.25));
        }

        .journey-label {
          position: absolute;
          bottom: calc(50% + clamp(28px, 3.4vw, 42px));
          width: max-content;
          max-width: clamp(180px, 20vw, 260px);
          transition: transform 0.25s ease;
        }

        .journey-pin--left .journey-label {
          left: -10px;
          text-align: left;
        }

        .journey-pin--right .journey-label {
          right: -10px;
          text-align: right;
        }

        .journey-pin:hover .journey-label {
          transform: translateY(-3px);
        }

        .journey-label-title {
          font-family: var(--font-display, inherit);
          font-size: clamp(0.86rem, 1.08vw, 1.06rem);
          font-weight: 800;
          color: #FFFFFF;
          letter-spacing: -0.02em;
          line-height: 1.25;
          margin: 0 0 3px;
          white-space: nowrap;
        }

        [data-theme="light"] .journey-label-title {
          color: #09090B;
        }

        .journey-label-detail {
          font-size: clamp(0.75rem, 0.88vw, 0.86rem);
          color: rgba(228, 228, 231, 0.78);
          line-height: 1.38;
          margin: 0;
        }

        [data-theme="light"] .journey-label-detail {
          color: rgba(39, 39, 42, 0.8);
        }

        .journey-label-highlight {
          font-size: clamp(0.75rem, 0.88vw, 0.85rem);
          font-weight: 600;
          color: #6EE7B7;
          line-height: 1.4;
          margin: 2px 0 0;
        }

        [data-theme="light"] .journey-label-highlight {
          color: #059669;
        }

        /* ── Mobile Vertical Timeline ── */
        .journey-mobile-list {
          display: none;
          width: 100%;
          flex-direction: column;
          margin-top: 8px;
        }

        .journey-mobile-item {
          display: flex;
          align-items: stretch;
          gap: 16px;
        }

        .journey-mobile-rail {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 20px;
          flex-shrink: 0;
        }

        .journey-mobile-dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #FFFFFF;
          box-shadow: 0 0 0 5px rgba(255, 255, 255, 0.18), 0 0 12px rgba(255, 255, 255, 0.45);
          margin-top: 8px;
          flex-shrink: 0;
        }

        [data-theme="light"] .journey-mobile-dot {
          background: #09090B;
          box-shadow: 0 0 0 5px rgba(9, 9, 11, 0.12);
        }

        .journey-mobile-line {
          width: 2px;
          flex-grow: 1;
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.18));
          margin: 6px 0 2px;
        }

        [data-theme="light"] .journey-mobile-line {
          background: linear-gradient(to bottom, rgba(9, 9, 11, 0.45), rgba(9, 9, 11, 0.12));
        }

        .journey-mobile-card {
          flex: 1;
          padding: 14px 18px;
          margin-bottom: 16px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .journey-mobile-item:last-child .journey-mobile-card {
          margin-bottom: 0;
        }

        [data-theme="light"] .journey-mobile-card {
          background: rgba(255, 255, 255, 0.85);
          border-color: rgba(9, 9, 11, 0.1);
          box-shadow: 0 8px 24px rgba(9, 9, 11, 0.06);
        }

        /* ── Responsive ── */
        @media (max-width: 960px) {
          .journey-section {
            min-height: auto;
            padding: 64px 0 64px;
          }
          .journey-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .about-editorial-stage {
            max-width: 340px;
          }
          .journey-header {
            text-align: center;
          }
        }

        @media (max-width: 768px) {
          .journey-desktop-stage {
            display: none;
          }
          .journey-mobile-list {
            display: flex;
          }
          .journey-label-title {
            white-space: normal;
            font-size: 1.02rem;
          }
          .journey-label-detail,
          .journey-label-highlight {
            font-size: 0.88rem;
          }
        }

        @media (max-width: 600px) {
          .about-editorial-stage {
            max-width: 300px;
            padding: 10px;
          }
          .about-editorial-bezel {
            padding: 8px;
            border-radius: 24px;
          }
          .about-editorial-canvas {
            border-radius: 17px;
          }
          .about-editorial-caption {
            left: 10px;
            right: 10px;
            bottom: 10px;
            padding: 11px 13px;
            border-radius: 13px;
          }
          .about-editorial-name {
            font-size: 1.02rem;
          }
        }
      `}</style>
    </section>
  );
}
