import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function FloatingControls() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide floating dock & scroll-to-top button on mobile while viewing the #contact form section
  useEffect(() => {
    const contactEl = document.getElementById('contact');
    let isContactInView = false;

    const updateVisibility = () => {
      const isMobile = window.innerWidth <= 767;
      if (isMobile && isContactInView) {
        document.body.classList.add('keyboard-open');
      } else {
        document.body.classList.remove('keyboard-open');
      }
    };

    let observer;
    if (contactEl && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          isContactInView = entries[0]?.isIntersecting ?? false;
          updateVisibility();
        },
        {
          threshold: 0.15,
        }
      );
      observer.observe(contactEl);
    }

    window.addEventListener('resize', updateVisibility);

    return () => {
      document.body.classList.remove('keyboard-open');
      if (observer) observer.disconnect();
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Fixed Right-Side Vertical Floating Social Dock */}
      <aside aria-label="Social Channels" className="floating-social-dock">
        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/rashmindaaluvihare"
          target="_blank"
          rel="noreferrer"
          className="floating-social-btn floating-social-btn-1 floating-social-btn--brand"
          aria-label="LinkedIn"
        >
          <svg viewBox="0 0 24 24" width="25" height="25" role="img" aria-hidden="true">
            <rect width="24" height="24" rx="4" fill="#0A66C2" />
            <path
              d="M7.5 18.5H4.9V9.8h2.6v8.7zM6.2 8.6a1.52 1.52 0 1 1 0-3.04 1.52 1.52 0 0 1 0 3.04zm12.8 9.9h-2.6v-4.23c0-1.01-.02-2.31-1.4-2.31-1.41 0-1.62 1.1-1.62 2.23v4.31H10.8V9.8h2.49v1.19h.04c.35-.66 1.2-1.35 2.46-1.35 2.63 0 3.12 1.73 3.12 3.98v4.88z"
              fill="#FFFFFF"
            />
          </svg>
          <span className="floating-social-tooltip">LinkedIn</span>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/rashminda-aluvihare"
          target="_blank"
          rel="noreferrer"
          className="floating-social-btn floating-social-btn-2 floating-social-btn--brand floating-social-btn--github"
          aria-label="GitHub"
        >
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" role="img" aria-hidden="true">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
          <span className="floating-social-tooltip">GitHub</span>
        </a>

        {/* Gmail */}
        <a
          href="mailto:rashmindaluvihare@gmail.com"
          className="floating-social-btn floating-social-btn-3 floating-social-btn--brand"
          aria-label="Gmail"
        >
          <svg viewBox="0 0 24 24" width="25" height="25" role="img" aria-hidden="true">
            <path d="M2 6.8V18c0 .83.67 1.5 1.5 1.5H5.5V10.6L12 15.5l6.5-4.9v8.9h2c.83 0 1.5-.67 1.5-1.5V6.8c0-1.3-.98-2.3-2.25-2.3-.54 0-1.06.18-1.49.51L12 9.75 5.74 5.01A2.4 2.4 0 0 0 4.25 4.5C2.98 4.5 2 5.5 2 6.8z" fill="#EA4335" />
            <path d="M2 6.8V18c0 .83.67 1.5 1.5 1.5H5.5V10.6L2 7.95V6.8z" fill="#4285F4" />
            <path d="M22 6.8V18c0 .83-.67 1.5-1.5 1.5h-2v-8.9L22 7.95V6.8z" fill="#34A853" />
            <path d="M18.5 10.6L22 7.95V6.8c0-1.3-.98-2.3-2.25-2.3-.54 0-1.06.18-1.49.51L18.5 5.2v5.4z" fill="#FBBC05" />
            <path d="M5.5 10.6V5.2l.24-.19A2.4 2.4 0 0 0 4.25 4.5C2.98 4.5 2 5.5 2 6.8v1.15L5.5 10.6z" fill="#C5221F" />
          </svg>
          <span className="floating-social-tooltip">Gmail</span>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/94779743901?text=Hi%20Rashminda,%20I%20saw%20your%20portfolio!"
          target="_blank"
          rel="noreferrer"
          className="floating-social-btn floating-social-btn-4 floating-social-btn--brand"
          aria-label="WhatsApp"
        >
          <svg viewBox="0 0 24 24" width="26" height="26" role="img" aria-hidden="true">
            <path
              fill="#25D366"
              d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2z"
            />
            <path
              fill="#FFFFFF"
              d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347"
            />
          </svg>
          <span className="floating-social-tooltip">WhatsApp</span>
        </a>
      </aside>

      {/* Floating Scroll to Top Pill */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="floating-scroll-top-btn"
          aria-label="Scroll to top"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '20px',
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #27272A, #09090B)',
            color: '#FFFFFF',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 6px 20px rgba(0, 0, 0, 0.28)',
            zIndex: 99998,
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px) scale(1.08)';
            e.currentTarget.style.boxShadow = '0 10px 24px rgba(0, 0, 0, 0.42)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'none';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.28)';
          }}
        >
          <ArrowUp size={18} strokeWidth={2.5} />
        </button>
      )}
    </>
  );
}
