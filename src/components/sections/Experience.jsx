import { Briefcase, Layers, Award } from 'lucide-react';
import peoplesBankLogo from '../../assets/logos/peoplesbank.jpg';

export default function Experience() {
  const experiences = [
    {
      role: 'Internship Trainee',
      company: "People's Bank Sri Lanka",
      logo: peoplesBankLogo,
      location: 'Ukuwela Branch, Sri Lanka',
      duration: 'Jan 2024 - Jul 2024',
      type: 'Bank Internship',
      skills: 'Branch Banking Operations, Financial Workflows & Staff Coordination',
      certificate: 'Service Letter',
    },
  ];

  return (
    <section
      id="experience"
      className="section section-white"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(60px, 8vw, 95px) 0',
      }}
    >
      <div className="container">
        <div className="exp-inner-container">
          {/* Section Header Row (matches Blogs, Education & Activities) */}
          <div className="exp-header-row">
            <h2 className="exp-header-title">Professional Experience</h2>
          </div>

          {/* Experience Cards Grid */}
          <div className="exp-cards-grid">
            {experiences.map((exp, idx) => (
              <article key={idx} className="exp-card-slot">
                {/* Top Logo Banner (matches Blogs 16/9.5 ratio) */}
                <div className="exp-slot-banner">
                  {exp.logo ? (
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="exp-slot-logo"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <Briefcase size={48} color="#18181B" />
                  )}

                  {exp.type && (
                    <span className="exp-type-badge">{exp.type}</span>
                  )}
                </div>

                {/* Card Content Body */}
                <div className="exp-slot-body">
                  <div>
                    <p className="exp-slot-meta">
                      {exp.duration} · {exp.location}
                    </p>
                    <h3 className="exp-slot-title">{exp.role}</h3>
                    <p className="exp-slot-company">{exp.company}</p>
                  </div>

                  {/* Card Footer */}
                  <div className="exp-slot-footer">
                    {exp.skills && (
                      <div className="exp-skills-line">
                        <Layers size={14} className="exp-skills-icon" />
                        <span>{exp.skills}</span>
                      </div>
                    )}

                    {exp.certificate && (
                      <div className="exp-badges-row">
                        <span className="exp-cert-badge">
                          <Award size={13} />
                          <span>{exp.certificate}</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .exp-inner-container {
          width: 100%;
          margin: 0 auto;
        }

        /* Header Row */
        .exp-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 32px;
        }

        .exp-header-title {
          font-size: clamp(2.1rem, 4vw, 3.2rem);
          font-weight: 900;
          color: var(--color-text-primary);
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin: 0;
          font-family: var(--font-display);
        }

        /* Grid (matches Blogs / Education / Activities card format) */
        .exp-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 420px));
          gap: 24px;
          width: 100%;
        }

        .exp-card-slot {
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

        .exp-card-slot:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 36px rgba(24, 24, 27, 0.14);
          border-color: rgba(24, 24, 27, 0.45);
        }

        /* Top Logo Banner (matches Blogs 16/9.5 ratio) */
        .exp-slot-banner {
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

        .exp-slot-logo {
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          object-fit: contain;
          display: block;
          border-radius: 10px;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .exp-card-slot:hover .exp-slot-logo {
          transform: scale(1.06);
        }

        .exp-type-badge {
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
        .exp-slot-body {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 22px 24px 24px;
          flex: 1;
          gap: 18px;
        }

        .exp-slot-meta {
          font-size: 0.8rem;
          font-weight: 600;
          color: #71717A;
          margin: 0 0 8px;
        }

        .exp-slot-title {
          font-size: 1.18rem;
          font-weight: 800;
          line-height: 1.38;
          color: #09090B;
          margin: 0;
          letter-spacing: -0.02em;
          font-family: var(--font-display);
        }

        .exp-slot-company {
          font-size: 0.9rem;
          color: #52525B;
          margin: 6px 0 0;
          line-height: 1.45;
          font-weight: 500;
        }

        /* Footer */
        .exp-slot-footer {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid rgba(228, 228, 231, 0.8);
        }

        .exp-skills-line {
          display: flex;
          align-items: flex-start;
          gap: 7px;
          font-size: 0.83rem;
          color: #3F3F46;
          font-weight: 600;
          line-height: 1.45;
        }

        .exp-skills-icon {
          flex-shrink: 0;
          margin-top: 2px;
          color: #71717A;
        }

        .exp-badges-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .exp-cert-badge {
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
        [data-theme="dark"] .exp-header-title {
          color: #F4F4F5 !important;
        }

        [data-theme="dark"] .exp-card-slot {
          background: #141417 !important;
          border-color: #27272A !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4) !important;
        }

        [data-theme="dark"] .exp-card-slot:hover {
          border-color: #3F3F46 !important;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55) !important;
        }

        [data-theme="dark"] .exp-slot-banner {
          background: linear-gradient(145deg, #F4F4F5 0%, #FFFFFF 100%);
          border-bottom-color: #27272A;
        }

        [data-theme="dark"] .exp-slot-title {
          color: #FAFAFA;
        }

        [data-theme="dark"] .exp-slot-meta {
          color: #A1A1AA;
        }

        [data-theme="dark"] .exp-slot-company,
        [data-theme="dark"] .exp-skills-line {
          color: #D4D4D8;
        }

        [data-theme="dark"] .exp-slot-footer {
          border-top-color: #27272A;
        }

        [data-theme="dark"] .exp-cert-badge {
          background: rgba(255, 255, 255, 0.08);
          color: #E4E4E7;
        }

        @media (max-width: 600px) {
          .exp-cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
