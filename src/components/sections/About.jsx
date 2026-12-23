import React from 'react';
import aboutProfileImg from '../../assets/profile/about-profile.jpg';

/**
 * About Component
 * Re-designed to precisely match the user's reference design:
 * Left side: Geometric portrait composition with concentric arches, dot matrix, striped circle, and bottom podium card.
 * Right side: Editorial "About Me" with Personal Profile, Objective timeline nodes, and Values.
 */
export default function About() {
  const objectives = [
    'Translate complex business requirements and banking workflows into practical, high-impact digital solutions.',
    'Bridge the communication gap between business stakeholders, operational teams, and software developers.',
    'Deliver rigorous SRS, BRD, and BPMN 2.0 process models for reliable enterprise and FinTech platforms.',
  ];

  const values = [
    'Analytical Rigour & Process Precision in all financial models and requirement specifications.',
    'Stakeholder-Centric Collaboration with an adaptive Agile and Scrum mindset.',
    'Continuous Professional Growth across modern digital banking systems and project governance.',
  ];

  return (
    <section
      id="about"
      className="section section-light about-custom-section"
      style={{
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="about-custom-grid">
          {/* ── Left Column: Architectural Editorial Portrait Frame ── */}
          <div className="about-visual-column">
            <div className="about-editorial-stage">
              {/* Soft Ambient Halo Behind Frame */}
              <div className="about-editorial-glow" aria-hidden="true" />

              {/* Precision Corner Calibration Brackets */}
              <span className="about-corner about-corner--tl" aria-hidden="true" />
              <span className="about-corner about-corner--br" aria-hidden="true" />

              {/* Outer Double-Bezel Gallery Mat */}
              <div className="about-editorial-bezel">
                {/* Inner Clipped Portrait Container */}
                <div className="about-editorial-canvas">
                  <img
                    src={aboutProfileImg}
                    alt="Rashminda Aluvihare - Aspiring Business Analyst & IT Project Manager"
                    className="about-editorial-img"
                    loading="eager"
                  />

                  {/* Subtle Cinema Bottom Vignette for Caption Legibility */}
                  <div className="about-editorial-vignette" aria-hidden="true" />

                  {/* Integrated Frosted Monochrome Name Plate */}
                  <div className="about-editorial-caption">
                    <h3 className="about-editorial-name">Rashminda Aluvihare</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Column: Editorial Structured Information ── */}
          <div className="about-content-column">
            {/* Section Main Title */}
            <div className="about-title-wrap">
              <h2 className="about-main-title">About Me</h2>
            </div>

            {/* 1. Personal Profile */}
            <div className="about-content-block">
              <h3 className="about-block-heading">Personal Profile</h3>
              <p className="about-profile-text">
                Final-year HNDIT undergraduate at <strong style={{ color: 'var(--color-text-primary)' }}>SLIATE – ATI Dehiwala</strong> and{' '}
                <strong style={{ color: 'var(--color-text-primary)' }}>IBSL DBF</strong> diploma holder with practical experience in commercial banking operations at People's Bank. Specializing in Requirements Engineering, BPMN/UML workflow modeling, SRS/BRD documentation, and Agile project coordination to bridge business vision with software delivery.
              </p>
            </div>

            {/* 2. Objective */}
            <div className="about-content-block">
              <h3 className="about-block-heading">Objective</h3>
              <div className="about-timeline-list">
                {objectives.map((obj, i) => (
                  <div key={i} className="about-timeline-item">
                    <div className="about-timeline-marker">
                      <span className="timeline-node node-blue" />
                      {i < objectives.length - 1 && <span className="timeline-connector" />}
                    </div>
                    <div className="about-timeline-content">
                      <p>{obj}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Values */}
            <div className="about-content-block">
              <h3 className="about-block-heading">Values</h3>
              <div className="about-timeline-list">
                {values.map((val, i) => (
                  <div key={i} className="about-timeline-item">
                    <div className="about-timeline-marker">
                      <span className="timeline-node node-indigo" />
                      {i < values.length - 1 && <span className="timeline-connector" />}
                    </div>
                    <div className="about-timeline-content">
                      <p>{val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-custom-section {
          background-color: transparent;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          padding: clamp(78px, 9.5vh, 96px) 0 clamp(28px, 4.5vh, 48px);
        }

        .about-custom-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(36px, 4.5vw, 64px);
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
          max-width: min(465px, 65vh);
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

        /* Minimal 1px Corner Calibration Brackets */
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

        /* Outer Frosted Double-Bezel Frame */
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

        /* Inner Clipped Portrait Frame */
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

        /* Integrated Frosted Glass Name Plate */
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

        /* ── Right Side Content Column (balanced to fit cleanly in 1 viewport) ── */
        .about-content-column {
          display: flex;
          flex-direction: column;
          gap: clamp(14px, 2vh, 20px);
          max-width: 560px;
        }

        .about-title-wrap {
          margin-bottom: 0;
        }

        .about-main-title {
          font-size: clamp(2rem, 3.4vw, 2.85rem);
          font-weight: 900;
          color: #F4F4F5;
          letter-spacing: -0.035em;
          line-height: 1.1;
          margin: 0;
        }

        [data-theme="light"] .about-main-title {
          color: #09090B !important;
        }

        .about-content-block {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .about-block-heading {
          font-size: clamp(1.02rem, 1.3vw, 1.14rem);
          font-weight: 800;
          color: #F4F4F5;
          letter-spacing: -0.02em;
          margin: 0;
        }

        [data-theme="light"] .about-block-heading {
          color: #09090B !important;
        }

        .about-profile-text {
          font-size: clamp(0.88rem, 1.02vw, 0.94rem);
          color: #A1A1AA;
          line-height: 1.58;
          margin: 0;
        }

        [data-theme="light"] .about-profile-text {
          color: #3F3F46 !important;
        }

        /* Timeline / Connected Nodes */
        .about-timeline-list {
          display: flex;
          flex-direction: column;
          margin-top: 2px;
        }

        .about-timeline-item {
          display: flex;
          align-items: stretch;
          gap: 13px;
        }

        .about-timeline-marker {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 14px;
          flex-shrink: 0;
        }

        .timeline-node {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          margin-top: 5px;
          flex-shrink: 0;
        }

        .node-blue {
          background: #18181B;
          box-shadow: 0 0 0 3.5px rgba(24, 24, 27, 0.2);
        }

        .node-indigo {
          background: #27272A;
          box-shadow: 0 0 0 3.5px rgba(39, 39, 42, 0.2);
        }

        .timeline-connector {
          width: 2px;
          background: #27272A;
          flex-grow: 1;
          margin: 3px 0;
        }

        .about-timeline-content {
          padding-bottom: clamp(7px, 1vh, 10px);
        }

        .about-timeline-item:last-child .about-timeline-content {
          padding-bottom: 0;
        }

        .about-timeline-content p {
          font-size: clamp(0.85rem, 0.98vw, 0.91rem);
          color: #E4E4E7;
          line-height: 1.5;
          margin: 0;
          font-weight: 500;
        }

        [data-theme="light"] .about-timeline-content p {
          color: #27272A;
        }

        /* Responsive */
        @media (max-width: 960px) {
          .about-custom-section {
            min-height: auto;
            display: block;
            padding: 56px 0 72px;
          }
          .about-custom-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .about-editorial-stage {
            max-width: 360px;
          }
          .about-content-column {
            max-width: none;
          }
        }

        @media (max-width: 600px) {
          .about-editorial-stage {
            max-width: 320px;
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
