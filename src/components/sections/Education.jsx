import React from 'react';
import { GraduationCap, Calendar, Globe, Layers, Award } from 'lucide-react';
import ibslLogo from '../../assets/logos/ibsl.png';
import sliateLogo from '../../assets/logos/SLIATE_LOGO2.png';
import stcLogo from '../../assets/logos/stc.png';

export default function Education() {
  const educations = [
    {
      degree: 'Higher National Diploma in Information Technology (HNDIT)',
      institution: 'Advanced Technological Institute (ATI), Dehiwala - SLIATE',
      location: 'Dehiwala / Colombo, Sri Lanka',
      duration: '2024 - 2026',
      qualificationLevel: 'NVQ Level 6 Equivalent',
      gpa: '3.78',
      logo: sliateLogo,
    },
    {
      degree: 'Diploma in Banking & Finance (DBF)',
      institution: 'Institute of Bankers of Sri Lanka - IBSL',
      location: 'Colombo, Sri Lanka',
      duration: '2025 - Present',
      status: 'Ongoing Studies',
      qualificationLevel: 'Passed: IT, Digital Banking and Settlements',
      logo: ibslLogo,
    },
    {
      degree: 'G.C.E Advanced Level – Bio System Technology Stream',
      institution: "St. Thomas' College, Matale",
      location: 'Matale, Sri Lanka',
      duration: '2022 - 2023',
      status: 'Completed',
      result: 'B1 C2',
      qualificationLevel: 'Bio System Technology • Science for Technology • ICT',
      logo: stcLogo,
    },
  ];

  return (
    <section id="education" className="section section-white" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ marginBottom: '44px' }}>
          <h2
            style={{
              fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
              fontWeight: 900,
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            Education &amp; Qualifications
          </h2>
        </div>

        {/* Single-Row 3-Column Education Cards Grid */}
        <div className="education-cards-row">
          {educations.map((edu, idx) => (
            <div key={idx} className="card-flat education-card-item">
              {/* Top Row: Institution Logo + Optional Status Pill */}
              <div className="education-card-top">
                <div className="education-logo-box education-card-logo">
                  {edu.logo ? (
                    <img
                      src={edu.logo}
                      alt={edu.institution}
                      loading="lazy"
                      decoding="async"
                      width="46"
                      height="46"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        borderRadius: '8px',
                      }}
                    />
                  ) : (
                    <GraduationCap size={26} color="#18181B" />
                  )}
                </div>

                {edu.status && (
                  <span className="education-status-pill">{edu.status}</span>
                )}
              </div>

              {/* Title & Institution */}
              <div className="education-card-heading">
                <h3 className="education-card-degree">{edu.degree}</h3>
                <h4 className="education-card-institution">{edu.institution}</h4>
              </div>

              {/* Bottom Meta Information Box (pinned cleanly to bottom for uniform height) */}
              <div className="education-meta-row education-card-meta">
                <div className="education-meta-top">
                  <div className="education-meta-item">
                    <Calendar size={14} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                    <span>{edu.duration}</span>
                  </div>
                  {edu.location && (
                    <div className="education-meta-item">
                      <Globe size={14} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                      <span>{edu.location}</span>
                    </div>
                  )}
                </div>

                {edu.result && (
                  <div className="education-result-badge">
                    <Award size={13} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                    <span>Results: {edu.result}</span>
                  </div>
                )}

                {edu.qualificationLevel && (
                  <div className="education-qual-line">
                    <Layers size={14} style={{ color: 'var(--color-accent)', flexShrink: 0, marginTop: '2px' }} />
                    <span>{edu.qualificationLevel}</span>
                  </div>
                )}

                {edu.gpa && (
                  <div className="education-gpa-badge">GPA: {edu.gpa}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .education-cards-row {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          align-items: stretch;
        }

        .education-card-item {
          padding: 26px 26px 24px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          border-radius: 20px;
          height: 100%;
        }

        .education-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .education-card-logo {
          background: #FFFFFF;
          border: 1px solid var(--color-border);
          border-radius: 14px;
          padding: 5px;
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
        }

        .education-status-pill {
          font-size: 0.74rem;
          font-weight: 700;
          color: var(--color-accent);
          background: var(--color-accent-subtle);
          border: 1px solid var(--color-border);
          padding: 5px 12px;
          border-radius: 999px;
          font-family: var(--font-display);
          white-space: nowrap;
        }

        .education-card-heading {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .education-card-degree {
          font-size: clamp(1.06rem, 1.35vw, 1.2rem);
          font-weight: 800;
          color: var(--color-text-primary);
          letter-spacing: -0.02em;
          margin: 0;
          line-height: 1.3;
        }

        .education-card-institution {
          font-size: 0.9rem;
          color: var(--color-text-secondary);
          font-weight: 600;
          margin: 0;
          line-height: 1.45;
        }

        .education-card-meta {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 9px;
          padding: 13px 15px;
          background: var(--color-bg-alt);
          border-radius: 12px;
          border: 1px solid var(--color-border);
        }

        .education-meta-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px 14px;
        }

        .education-meta-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          color: var(--color-text-secondary);
        }

        .education-result-badge {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--color-accent);
          background: var(--color-accent-subtle);
          border: 1px solid var(--color-border);
          padding: 3px 10px;
          border-radius: 6px;
          font-family: var(--font-display);
        }

        .education-qual-line {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          font-size: 0.83rem;
          color: var(--color-text-primary);
          font-weight: 600;
          line-height: 1.45;
        }

        .education-gpa-badge {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          margin-top: 2px;
          padding: 5px 12px;
          border-radius: 8px;
          background: #18181B !important;
          color: #FFFFFF !important;
          border: 1px solid rgba(255, 255, 255, 0.22);
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 0.01em;
          font-family: var(--font-display);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
        }

        [data-theme="dark"] .education-gpa-badge {
          background: rgba(255, 255, 255, 0.12) !important;
          color: #FFFFFF !important;
          border-color: rgba(255, 255, 255, 0.28);
        }

        @media (max-width: 1024px) {
          .education-cards-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .education-cards-row {
            grid-template-columns: 1fr;
            gap: 18px;
          }
          .education-card-item {
            padding: 22px 20px;
          }
        }
      `}</style>
    </section>
  );
}
