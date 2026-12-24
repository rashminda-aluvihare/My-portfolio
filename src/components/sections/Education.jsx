import { useState, useRef } from 'react';
import { GraduationCap, ChevronLeft, ChevronRight, Award, Layers } from 'lucide-react';
import ibslLogo from '../../assets/logos/ibsl.png';
import sliateLogo from '../../assets/logos/SLIATE_LOGO2.png';
import stcLogo from '../../assets/logos/stc.png';

export default function Education() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const educations = [
    {
      degree: 'Higher National Diploma in Information Technology (HNDIT)',
      institution: 'Advanced Technological Institute (ATI), Dehiwala - SLIATE',
      location: 'Dehiwala / Colombo, Sri Lanka',
      duration: '2024 - 2026',
      status: 'Completed',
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

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.offsetWidth * 0.8;
      const index = Math.round(container.scrollLeft / (cardWidth || 1));
      setActiveIndex(Math.min(Math.max(index, 0), educations.length - 1));
    }
  };

  const scrollPrev = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -290, behavior: 'smooth' });
    }
  };

  const scrollNext = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 290, behavior: 'smooth' });
    }
  };

  const scrollToCard = (idx) => {
    if (scrollContainerRef.current) {
      const cards = scrollContainerRef.current.querySelectorAll('.edu-card-slot');
      if (cards[idx]) {
        cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      }
    }
  };

  return (
    <section
      id="education"
      className="section section-white"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(60px, 8vw, 95px) 0',
      }}
    >
      <div className="container">
        <div className="edu-inner-container">
          {/* Section Header Row (matches Blogs & Activities) */}
          <div className="edu-header-row">
            <h2 className="edu-header-title">Education &amp; Qualifications</h2>

            <div className="edu-mobile-nav-buttons">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous qualification"
                className="edu-nav-arrow-btn"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next qualification"
                className="edu-nav-arrow-btn"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Education Cards Grid - Desktop 3 Columns / Mobile Horizontal Carousel */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="edu-cards-grid"
          >
            {educations.map((edu, idx) => (
              <article key={idx} className="edu-card-slot">
                {/* Top Banner with Institution Logo (matches Blogs 16/9.5) */}
                <div className="edu-slot-banner">
                  {edu.logo ? (
                    <img
                      src={edu.logo}
                      alt={edu.institution}
                      className="edu-slot-logo"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <GraduationCap size={48} color="#18181B" />
                  )}

                  {edu.status && (
                    <span className="edu-status-badge">{edu.status}</span>
                  )}
                </div>

                {/* Card Content Body */}
                <div className="edu-slot-body">
                  <div>
                    <p className="edu-slot-meta">
                      {edu.duration} · {edu.location}
                    </p>
                    <h3 className="edu-slot-title">{edu.degree}</h3>
                    <p className="edu-slot-institution">{edu.institution}</p>
                  </div>

                  {/* Card Footer */}
                  <div className="edu-slot-footer">
                    {edu.qualificationLevel && (
                      <div className="edu-qual-line">
                        <Layers size={14} className="edu-qual-icon" />
                        <span>{edu.qualificationLevel}</span>
                      </div>
                    )}

                    <div className="edu-badges-row">
                      {edu.gpa && (
                        <span className="edu-highlight-badge">GPA: {edu.gpa}</span>
                      )}
                      {edu.result && (
                        <span className="edu-result-badge">
                          <Award size={13} />
                          <span>Results: {edu.result}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Swipe Dot Indicators */}
          <div className="edu-mobile-indicators">
            {educations.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToCard(i)}
                aria-label={`Go to qualification ${i + 1}`}
                className={`edu-dot ${activeIndex === i ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .edu-inner-container {
          width: 100%;
          margin: 0 auto;
        }

        /* Header Row */
        .edu-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 32px;
        }

        .edu-header-title {
          font-size: clamp(2.1rem, 4vw, 3.2rem);
          font-weight: 900;
          color: var(--color-text-primary);
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin: 0;
          font-family: var(--font-display);
        }

        .edu-mobile-nav-buttons {
          display: none;
          align-items: center;
          gap: 8px;
        }

        .edu-nav-arrow-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid #E4E4E7;
          color: #18181B;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        [data-theme="dark"] .edu-nav-arrow-btn {
          background: #141417;
          border-color: #27272A;
          color: #F4F4F5;
        }

        /* Grid (matches Blogs 3 Columns) */
        .edu-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          width: 100%;
        }

        .edu-card-slot {
          display: flex;
          flex-direction: column;
          background: #FFFFFF;
          border: 1px solid rgba(228, 228, 231, 0.95);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(9, 9, 11, 0.04);
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          height: 100%;
        }

        .edu-card-slot:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 36px rgba(24, 24, 27, 0.14);
          border-color: rgba(24, 24, 27, 0.45);
        }

        /* Top Logo Banner (matches Blogs 16/9.5 ratio) */
        .edu-slot-banner {
          position: relative;
          width: 100%;
          height: 180px;
          box-sizing: border-box;
          background: linear-gradient(145deg, #F8F8FA 0%, #FFFFFF 100%);
          border-bottom: 1px solid rgba(228, 228, 231, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px 28px;
          overflow: hidden;
        }

        .edu-slot-logo {
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          object-fit: contain;
          display: block;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .edu-card-slot:hover .edu-slot-logo {
          transform: scale(1.06);
        }

        .edu-status-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          font-size: 0.74rem;
          font-weight: 700;
          padding: 5px 11px;
          border-radius: 9999px;
          background: rgba(9, 9, 11, 0.78);
          color: #FFFFFF;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          font-family: var(--font-display);
          white-space: nowrap;
        }

        /* Card Content Body */
        .edu-slot-body {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 22px 24px 24px;
          flex: 1;
          gap: 18px;
        }

        .edu-slot-meta {
          font-size: 0.8rem;
          font-weight: 600;
          color: #71717A;
          margin: 0 0 8px;
        }

        .edu-slot-title {
          font-size: 1.14rem;
          font-weight: 800;
          line-height: 1.38;
          color: #09090B;
          margin: 0;
          letter-spacing: -0.02em;
          font-family: var(--font-display);
        }

        .edu-slot-institution {
          font-size: 0.88rem;
          color: #52525B;
          margin: 6px 0 0;
          line-height: 1.45;
          font-weight: 500;
        }

        /* Footer */
        .edu-slot-footer {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid rgba(228, 228, 231, 0.8);
        }

        .edu-qual-line {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          font-size: 0.82rem;
          color: #3F3F46;
          font-weight: 600;
          line-height: 1.4;
        }

        .edu-qual-icon {
          flex-shrink: 0;
          margin-top: 2px;
          color: #71717A;
        }

        .edu-badges-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .edu-highlight-badge {
          display: inline-flex;
          align-items: center;
          padding: 5px 12px;
          border-radius: 9999px;
          background: #18181B;
          color: #FFFFFF;
          font-size: 0.8rem;
          font-weight: 700;
          font-family: var(--font-display);
        }

        .edu-result-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 11px;
          border-radius: 9999px;
          background: #F4F4F5;
          color: #18181B;
          font-size: 0.78rem;
          font-weight: 700;
          font-family: var(--font-display);
        }

        /* Dark Mode Overrides */
        [data-theme="dark"] .edu-header-title {
          color: #F4F4F5 !important;
        }

        [data-theme="dark"] .edu-card-slot {
          background: #141417 !important;
          border-color: #27272A !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4) !important;
        }

        [data-theme="dark"] .edu-card-slot:hover {
          border-color: #3F3F46 !important;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55) !important;
        }

        [data-theme="dark"] .edu-slot-banner {
          background: linear-gradient(145deg, #F4F4F5 0%, #FFFFFF 100%);
          border-bottom-color: #27272A;
        }

        [data-theme="dark"] .edu-slot-title {
          color: #FAFAFA;
        }

        [data-theme="dark"] .edu-slot-meta {
          color: #A1A1AA;
        }

        [data-theme="dark"] .edu-slot-institution,
        [data-theme="dark"] .edu-qual-line {
          color: #D4D4D8;
        }

        [data-theme="dark"] .edu-slot-footer {
          border-top-color: #27272A;
        }

        [data-theme="dark"] .edu-highlight-badge {
          background: rgba(255, 255, 255, 0.14);
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.22);
        }

        [data-theme="dark"] .edu-result-badge {
          background: rgba(255, 255, 255, 0.08);
          color: #E4E4E7;
        }

        /* Mobile Indicators */
        .edu-mobile-indicators {
          display: none;
          justify-content: center;
          gap: 8px;
          margin-top: 20px;
        }

        .edu-dot {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          border: none;
          padding: 0;
          background: rgba(113, 113, 122, 0.35);
          cursor: pointer;
          transition: width 0.25s ease, background-color 0.25s ease;
        }

        .edu-dot.active {
          width: 24px;
          background: #18181B;
        }

        [data-theme="dark"] .edu-dot.active {
          background: #FAFAFA;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .edu-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .edu-mobile-nav-buttons {
            display: flex;
          }
          .edu-cards-grid {
            display: flex;
            align-items: stretch;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 16px;
            padding: 4px 2px 8px;
            scrollbar-width: none;
          }
          .edu-cards-grid::-webkit-scrollbar {
            display: none;
          }
          .edu-card-slot {
            flex: 0 0 100%;
            width: 100%;
            min-width: 100%;
            scroll-snap-align: center;
            height: auto;
          }
          .edu-slot-banner {
            height: 155px;
            padding: 18px 24px;
          }
          .edu-slot-body {
            padding: 18px 20px 20px;
          }
          .edu-mobile-indicators {
            display: flex;
          }
        }
      `}</style>
    </section>
  );
}
