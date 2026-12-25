import React from 'react';
import DigitalConnectCard from '../ui/DigitalConnectCard';

export default function Contact() {
  return (
    <section
      id="contact"
      className="section section-white contact-section"
      style={{
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        className="contact-ambient-glow"
        aria-hidden="true"
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="contact-centered-wrap">
          <div className="contact-header">
            <h2 className="contact-title">Let&apos;s Connect</h2>
          </div>

          <DigitalConnectCard />
        </div>
      </div>

      <style>{`
        .contact-section {
          padding: 40px 0 clamp(72px, 10vh, 100px) !important;
        }

        .contact-ambient-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: min(640px, 90vw);
          height: min(420px, 70vw);
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.06) 0%,
            rgba(9, 9, 11, 0) 70%
          );
          pointer-events: none;
          z-index: 0;
        }

        [data-theme="light"] .contact-ambient-glow {
          background: radial-gradient(
            circle,
            rgba(24, 24, 27, 0.07) 0%,
            rgba(255, 255, 255, 0) 70%
          );
        }

        .contact-centered-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: clamp(24px, 4vh, 36px);
          max-width: 600px;
          margin: 0 auto;
        }

        .contact-header {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .contact-title {
          font-size: clamp(2.1rem, 4vw, 3.2rem);
          font-weight: 900;
          color: var(--color-text-primary);
          letter-spacing: -0.03em;
          line-height: 1.12;
          margin: 0;
          font-family: var(--font-display);
        }

        .contact-subtitle {
          font-size: clamp(0.95rem, 1.4vw, 1.08rem);
          color: var(--color-text-secondary);
          margin: 0;
          line-height: 1.55;
        }
      `}</style>
    </section>
  );
}
