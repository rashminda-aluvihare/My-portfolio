import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';

export default function Navbar({ theme = 'light', toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const isDark = theme === 'dark';

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Journey', href: '#journey' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Skills', href: '#skills' },
    { label: 'Activities', href: '#activities' },
    { label: 'Blogs', href: '#blogs' },
    { label: 'Contact', href: '#contact' },
  ];

  // Track active section while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'journey', 'experience', 'projects', 'education', 'certifications', 'skills', 'activities', 'blogs', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <nav
      className="portfolio-navbar"
      style={{
        position: 'fixed',
        top: '18px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'max-content',
        maxWidth: '94%',
        zIndex: isOpen ? 99996 : 1000,
        borderRadius: '9999px',
        padding: '4px 8px 4px 12px',
        background: isDark
          ? 'rgba(14, 14, 17, 0.78)'
          : 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: isDark
          ? '1px solid rgba(250, 250, 250, 0.12)'
          : '1px solid rgba(10, 10, 10, 0.08)',
        boxShadow: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        transition: 'background-color 0.25s ease, border-color 0.25s ease',
      }}
    >
      {/* Desktop Navigation Items */}
      <div
        className="nav-links-desktop"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <ul
          style={{
            display: 'flex',
            alignItems: 'center',
            listStyle: 'none',
            gap: '2px',
            margin: 0,
            padding: 0,
          }}
        >
          {navItems.map((item) => {
            const sectionName = item.href.substring(1);
            const isActive = activeSection === sectionName;

            const linkColor = isDark
              ? isActive ? '#FAFAFA' : 'rgba(250, 250, 250, 0.72)'
              : isActive ? '#0A0A0A' : 'rgba(10, 10, 10, 0.72)';

            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '38px',
                    padding: '0 11px',
                    borderRadius: '9999px',
                    color: linkColor,
                    background: isActive
                      ? isDark ? 'rgba(250, 250, 250, 0.14)' : 'rgba(10, 10, 10, 0.07)'
                      : 'transparent',
                    textDecoration: 'none',
                    fontWeight: isActive ? 500 : 400,
                    fontSize: '0.875rem',
                    letterSpacing: '-0.01em',
                    transition: 'opacity 0.2s ease, background-color 0.2s ease, color 0.2s ease',
                    position: 'relative',
                    fontFamily: "var(--font-albert-sans, 'Albert Sans', sans-serif)",
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = '0.65';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = '1';
                  }}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Theme Toggle Button (Desktop) */}
        {toggleTheme && (
          <button
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              borderRadius: '9999px',
              background: isDark ? 'rgba(250, 250, 250, 0.08)' : 'rgba(255, 255, 255, 0.58)',
              border: isDark
                ? '1px solid rgba(250, 250, 250, 0.10)'
                : '1px solid rgba(15, 23, 42, 0.06)',
              color: isDark ? '#F59E0B' : 'rgba(9, 9, 11, 0.78)',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, opacity 0.2s ease',
              boxShadow: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'rotate(18deg)';
              e.currentTarget.style.opacity = '0.75';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.opacity = '1';
            }}
          >
            {isDark ? <Sun size={16} strokeWidth={2} /> : <Moon size={15} strokeWidth={2} />}
          </button>
        )}

        {/* Right Nav Action: Get In Touch Pill Button */}
        <a
          href="#contact"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '38px',
            gap: '6px',
            background: isDark ? '#FAFAFA' : '#0A0A0A',
            border: isDark
              ? '1px solid #FAFAFA'
              : '1px solid #0A0A0A',
            color: isDark ? '#09090B' : '#FFFFFF',
            textDecoration: 'none',
            fontSize: '0.855rem',
            fontWeight: 500,
            letterSpacing: '-0.015em',
            padding: '0 16px',
            borderRadius: '9999px',
            transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease',
            boxShadow: isDark
              ? 'none'
              : '0 4px 14px rgba(9, 9, 11, 0.06)',
            fontFamily: "var(--font-albert-sans, 'Albert Sans', sans-serif)",
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'none';
          }}
        >
          <span>Get in Touch</span>
        </a>
      </div>

      {/* Mobile Bar: Theme Toggle + Hamburger Menu */}
      <div className="mobile-bar-wrapper" style={{ display: 'none', alignItems: 'center', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>

          {/* Theme Toggle Button (Mobile) */}
          {toggleTheme && (
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{
                background: isDark ? '#1C1C21' : '#F4F4F5',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                border: isDark ? '1px solid #27272A' : '1px solid rgba(9, 9, 11, 0.08)',
                cursor: 'pointer',
                color: isDark ? '#F59E0B' : '#3F3F46',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.2s ease',
              }}
            >
              {isDark ? <Sun size={17} strokeWidth={2.4} /> : <Moon size={16} strokeWidth={2.3} />}
            </button>
          )}

          {/* Hamburger Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              background: isOpen
                ? '#18181B'
                : isDark ? '#1C1C21' : 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: isOpen
                ? '1px solid #18181B'
                : isDark ? '1px solid #27272A' : '1px solid rgba(9, 9, 11, 0.08)',
              cursor: 'pointer',
              color: isOpen ? '#FFFFFF' : isDark ? '#F4F4F5' : '#09090B',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X size={19} strokeWidth={2.4} /> : <Menu size={19} strokeWidth={2.3} />}
          </button>
        </div>
      </div>

      {/* Backdrop overlay & Navigation Drawer for Mobile */}
      {isOpen && typeof document !== 'undefined' && createPortal(
        <>
          <div
            onClick={() => setIsOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: isDark ? 'rgba(6, 13, 21, 0.72)' : 'rgba(9, 9, 11, 0.42)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
              zIndex: 99990,
            }}
          />
        <div
          className="mobile-drawer-box"
          style={{
            position: 'fixed',
            top: '64px',
            right: '12px',
            left: '12px',
            maxWidth: '400px',
            margin: '0 auto',
            maxHeight: 'calc(100vh - 80px)',
            overflowY: 'auto',
            background: isDark ? '#141417' : '#FFFFFF',
            border: isDark ? '1px solid #27272A' : '1px solid rgba(9, 9, 11, 0.09)',
            borderRadius: '20px',
            padding: '16px 14px',
            boxShadow: isDark
              ? '0 20px 45px rgba(0, 0, 0, 0.75)'
              : '0 20px 45px rgba(9, 9, 11, 0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            zIndex: 99995,
            animation: 'modalFadeIn 0.22s ease',
          }}
        >
          {/* Header inside drawer with quick dismissal */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px 6px' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, letterSpacing: '0.08em', color: '#18181B', textTransform: 'uppercase', fontFamily: 'var(--font-display)' }}>
              Navigation Menu
            </span>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              style={{
                background: isDark ? 'rgba(255,255,255,0.06)' : '#F4F4F5',
                border: isDark ? '1px solid #27272A' : '1px solid rgba(9, 9, 11, 0.08)',
                cursor: 'pointer',
                color: isDark ? '#A1A1AA' : '#71717A',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.76rem',
                fontWeight: 600,
                padding: '4px 8px',
                borderRadius: '8px',
                transition: 'all 0.15s ease',
              }}
            >
              <span>Close</span>
              <X size={13} />
            </button>
          </div>

          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            {navItems.map((item) => {
              const sectionName = item.href.substring(1);
              const isActive = activeSection === sectionName;

              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      minHeight: '48px',
                      color: isActive
                        ? isDark ? '#D4D4D8' : '#18181B'
                        : isDark ? '#F4F4F5' : '#09090B',
                      fontWeight: isActive ? 700 : 600,
                      textDecoration: 'none',
                      fontSize: '0.98rem',
                      padding: '10px 16px',
                      borderRadius: '12px',
                      background: isActive
                        ? isDark ? 'rgba(161, 161, 170, 0.14)' : 'rgba(24, 24, 27, 0.09)'
                        : 'transparent',
                      border: isActive
                        ? '1px solid rgba(24, 24, 27, 0.28)'
                        : '1px solid transparent',
                      fontFamily: 'var(--font-display)',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: isDark ? '#D4D4D8' : '#18181B',
                          boxShadow: isDark ? '0 0 10px rgba(161, 161, 170, 0.7)' : '0 0 8px rgba(24, 24, 27, 0.5)',
                        }}
                      />
                    ) : (
                      <span style={{ color: isDark ? '#71717A' : '#9EB1C4', fontSize: '0.82rem' }}>→</span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div
            style={{
              height: '1px',
              background: isDark ? '#27272A' : 'rgba(9, 9, 11, 0.08)',
              margin: '2px 0',
            }}
          />

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              minHeight: '48px',
              background: isDark
                ? 'linear-gradient(135deg, #18181B, #27272A)'
                : '#09090B',
              color: '#FFFFFF',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.96rem',
              padding: '12px',
              borderRadius: '14px',
              textAlign: 'center',
              fontFamily: 'var(--font-display)',
              boxShadow: isDark
                ? '0 4px 16px rgba(24, 24, 27, 0.38)'
                : '0 6px 18px rgba(9, 9, 11, 0.18)',
            }}
          >
            <span>Get in Touch</span>
          </a>
        </div>
        </>,
        document.body
      )}

      <style>{`
        @media (min-width: 1025px) and (max-width: 1240px) {
          nav.portfolio-navbar {
            padding: 4px 8px !important;
            gap: 6px !important;
          }
          nav.portfolio-navbar .nav-links-desktop {
            gap: 5px !important;
          }
          nav.portfolio-navbar .nav-links-desktop ul a {
            padding: 0 7px !important;
            font-size: 0.81rem !important;
          }
        }
        @media (max-width: 1024px) {
          nav.portfolio-navbar {
            top: max(12px, env(safe-area-inset-top)) !important;
            right: 12px !important;
            left: auto !important;
            transform: none !important;
            width: auto !important;
            max-width: max-content !important;
            border-radius: 9999px !important;
            padding: 5px 6px !important;
            box-sizing: border-box !important;
          }
          .nav-links-desktop {
            display: none !important;
          }
          .mobile-bar-wrapper {
            display: flex !important;
            width: auto !important;
            gap: 8px !important;
          }
        }
      `}</style>
    </nav>
  );
}
