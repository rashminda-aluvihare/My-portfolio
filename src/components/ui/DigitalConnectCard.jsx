import React from 'react';

const WHATSAPP_NUMBER = '94779743901';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Rashminda,%20I%20saw%20your%20portfolio!`;
const QR_CODE_URL = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=8&color=111114&bgcolor=f4f4f5&data=${encodeURIComponent(
  WHATSAPP_URL
)}`;

export default function DigitalConnectCard() {
  return (
    <div className="digital-card-wrapper">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="digital-visa-card"
        aria-label="Scan QR code or click to chat with Rashminda Aluvihare on WhatsApp"
      >
        {/* Subtle Circuit Accent Lines */}
        <svg
          className="digital-card-circuit"
          viewBox="0 0 600 370"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M285 0 V56 L320 90 H600"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2"
          />
          <path
            d="M320 0 V40 L345 65 H600"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.5"
          />
          <path
            d="M420 370 L490 300 H600"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Top Row: EMV Chip + Contactless Wave Icon + Label */}
        <div className="digital-card-top">
          <div className="digital-card-chip-group">
            <svg
              className="digital-card-chip"
              viewBox="0 0 64 46"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="emvChipGrad" x1="0" y1="0" x2="64" y2="46" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#E4E4E7" />
                  <stop offset="50%" stopColor="#A1A1AA" />
                  <stop offset="100%" stopColor="#D4D4D8" />
                </linearGradient>
              </defs>
              <rect x="1" y="1" width="62" height="44" rx="8" fill="url(#emvChipGrad)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
              <path d="M1 16H21M1 30H21M43 16H63M43 30H63M21 1V45M43 1V45" stroke="#27272A" strokeWidth="1.5" strokeOpacity="0.6" />
              <rect x="21" y="14" width="22" height="18" rx="4" fill="none" stroke="#27272A" strokeWidth="1.5" strokeOpacity="0.6" />
            </svg>

            {/* Contactless Payment / NFC Wave Icon */}
            <svg
              className="digital-card-nfc"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M8.5 14.5C9.7 13.3 9.7 10.7 8.5 9.5" stroke="rgba(244,244,245,0.7)" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M11.5 17C14 14.5 14 9.5 11.5 7" stroke="rgba(244,244,245,0.7)" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M14.5 19.5C18.3 15.7 18.3 8.3 14.5 4.5" stroke="rgba(244,244,245,0.7)" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </div>

          <span className="digital-card-connect-label">LET&apos;S CONNECT</span>
        </div>

        {/* Middle Row: Name + Tagline | Scannable WhatsApp QR */}
        <div className="digital-card-middle">
          <div className="digital-card-identity">
            <h3 className="digital-card-name">Rashminda Aluvihare</h3>
            <p className="digital-card-tagline">
              TECHNOLOGY &middot; BUSINESS &middot; INNOVATION
            </p>
          </div>

          <div className="digital-card-qr-col">
            <div className="digital-card-qr-box">
              <img
                src={QR_CODE_URL}
                alt="WhatsApp QR Code for +94 77 974 3901"
                className="digital-card-qr-img"
                width="140"
                height="140"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="digital-card-scan-row">
              <span className="digital-card-scan-text">SCAN FOR WHATSAPP</span>
            </div>
          </div>
        </div>

        {/* Bottom Divider & Footer */}
        <div className="digital-card-bottom">
          <span className="digital-card-footer-text">SRI LANKA / EST. 2026</span>
        </div>

        {/* Hover Sheen */}
        <div className="digital-card-sheen" aria-hidden="true" />
      </a>

      <style>{`
        .digital-card-wrapper {
          width: 100%;
          max-width: 440px;
          perspective: 1200px;
          margin: 0 auto;
        }

        .digital-visa-card {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          width: 100%;
          aspect-ratio: 1.62 / 1;
          padding: clamp(16px, 2.6vw, 24px);
          border-radius: clamp(16px, 2.2vw, 22px);
          background:
            radial-gradient(circle at 18% 20%, rgba(255, 255, 255, 0.08) 0%, transparent 45%),
            linear-gradient(140deg, #1F2329 0%, #121519 52%, #0C0E11 100%);
          border: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow:
            0 28px 64px rgba(0, 0, 0, 0.45),
            inset 0 1px 0 rgba(255, 255, 255, 0.16);
          overflow: hidden;
          text-decoration: none;
          color: #FFFFFF;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s ease, border-color 0.35s ease;
          box-sizing: border-box;
        }

        [data-theme="light"] .digital-visa-card {
          background:
            radial-gradient(circle at 18% 20%, rgba(255, 255, 255, 0.09) 0%, transparent 45%),
            linear-gradient(140deg, #1F2329 0%, #121519 52%, #0C0E11 100%) !important;
          border-color: rgba(9, 9, 11, 0.28) !important;
          color: #FFFFFF !important;
          box-shadow:
            0 24px 52px rgba(9, 9, 11, 0.26),
            inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
        }

        [data-theme="light"] .digital-card-name {
          color: #FFFFFF !important;
        }

        [data-theme="light"] .digital-card-tagline,
        [data-theme="light"] .digital-card-footer-text,
        [data-theme="light"] .digital-card-connect-label,
        [data-theme="light"] .digital-card-scan-text {
          color: rgba(244, 244, 245, 0.82) !important;
        }

        .digital-visa-card:hover {
          transform: translateY(-6px) rotateX(2deg) rotateY(-2deg);
          border-color: rgba(255, 255, 255, 0.28);
          box-shadow:
            0 36px 76px rgba(0, 0, 0, 0.56),
            inset 0 1px 0 rgba(255, 255, 255, 0.24);
        }

        .digital-card-circuit {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }

        .digital-card-top,
        .digital-card-middle,
        .digital-card-bottom {
          position: relative;
          z-index: 2;
        }

        .digital-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .digital-card-chip-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .digital-card-chip {
          width: clamp(36px, 5vw, 46px);
          height: auto;
          filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.35));
        }

        .digital-card-nfc {
          width: clamp(18px, 2.4vw, 22px);
          height: clamp(18px, 2.4vw, 22px);
          flex-shrink: 0;
        }

        .digital-card-connect-label {
          font-family: var(--font-display, inherit);
          font-size: clamp(0.68rem, 1.15vw, 0.88rem);
          font-weight: 600;
          letter-spacing: 0.14em;
          color: rgba(244, 244, 245, 0.78);
          text-transform: uppercase;
        }

        .digital-card-middle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: clamp(12px, 2.5vw, 24px);
          margin: auto 0;
          padding: clamp(8px, 1.5vw, 14px) 0;
        }

        .digital-card-identity {
          min-width: 0;
        }

        .digital-card-name {
          font-family: var(--font-display, inherit);
          font-size: clamp(1.02rem, 1.9vw, 1.38rem);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.025em;
          color: #FFFFFF;
          margin: 0 0 8px;
          white-space: nowrap;
        }

        .digital-card-tagline {
          font-size: clamp(0.46rem, 0.66vw, 0.56rem);
          font-weight: 500;
          letter-spacing: 0.08em;
          line-height: 1.4;
          color: rgba(212, 212, 216, 0.74);
          margin: 0;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .digital-card-qr-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .digital-card-qr-box {
          background: #F4F4F5;
          padding: clamp(5px, 0.9vw, 8px);
          border-radius: clamp(10px, 1.5vw, 14px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
          line-height: 0;
        }

        .digital-card-qr-img {
          width: clamp(72px, 10vw, 102px);
          height: clamp(72px, 10vw, 102px);
          display: block;
          border-radius: 6px;
        }

        .digital-card-scan-row {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .digital-card-green-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ADE80;
          box-shadow: 0 0 10px rgba(74, 222, 128, 0.85);
          flex-shrink: 0;
        }

        .digital-card-scan-text {
          font-size: clamp(0.5rem, 0.78vw, 0.66rem);
          font-weight: 600;
          letter-spacing: 0.1em;
          color: rgba(244, 244, 245, 0.78);
          white-space: nowrap;
        }

        .digital-card-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: clamp(8px, 1.4vw, 12px);
          border-top: 1px solid rgba(255, 255, 255, 0.16);
        }

        .digital-card-footer-text,
        .digital-card-number {
          font-size: clamp(0.56rem, 0.86vw, 0.72rem);
          font-weight: 500;
          letter-spacing: 0.13em;
          color: rgba(212, 212, 216, 0.72);
          text-transform: uppercase;
        }

        .digital-card-sheen {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            125deg,
            rgba(255, 255, 255, 0.08) 0%,
            rgba(255, 255, 255, 0) 38%,
            rgba(255, 255, 255, 0.03) 100%
          );
          pointer-events: none;
          z-index: 1;
        }

        @media (max-width: 768px) {
          .digital-card-wrapper {
            max-width: 420px;
          }
        }

        @media (max-width: 480px) {
          .digital-card-wrapper {
            max-width: 100%;
          }
          .digital-visa-card {
            aspect-ratio: 1.62 / 1;
            padding: 4.5vw 5vw;
            border-radius: 16px;
          }
          .digital-card-chip {
            width: 10vw;
            max-width: 40px;
          }
          .digital-card-nfc {
            width: 4.8vw;
            max-width: 18px;
            height: 4.8vw;
            max-height: 18px;
          }
          .digital-card-connect-label {
            font-size: clamp(0.5rem, 2.5vw, 0.72rem);
            letter-spacing: 0.1em;
          }
          .digital-card-middle {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 3vw;
            padding: 0;
          }
          .digital-card-name {
            font-size: clamp(0.82rem, 4vw, 1.15rem);
            white-space: nowrap;
            margin-bottom: 4px;
          }
          .digital-card-tagline {
            font-size: clamp(0.36rem, 1.75vw, 0.5rem);
            letter-spacing: 0.05em;
            white-space: nowrap;
            line-height: 1.3;
          }
          .digital-card-qr-col {
            gap: 4px;
          }
          .digital-card-qr-box {
            padding: 4px;
            border-radius: 8px;
          }
          .digital-card-qr-img {
            width: clamp(58px, 19vw, 84px);
            height: clamp(58px, 19vw, 84px);
          }
          .digital-card-scan-text {
            font-size: clamp(0.34rem, 1.6vw, 0.48rem);
            letter-spacing: 0.05em;
          }
          .digital-card-bottom {
            padding-top: 6px;
          }
          .digital-card-footer-text {
            font-size: clamp(0.42rem, 2vw, 0.58rem);
            letter-spacing: 0.1em;
          }
        }
      `}</style>
    </div>
  );
}
