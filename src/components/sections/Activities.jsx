import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
  Images,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { activitiesData } from '../../data/activitiesData';

export default function Activities() {
  const [activities] = useState(activitiesData);
  const [expandedCards, setExpandedCards] = useState({});
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  // Lightbox Modal state
  const [activeGallery, setActiveGallery] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const toggleDetails = (id) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.offsetWidth * 0.8;
      const index = Math.round(container.scrollLeft / (cardWidth || 1));
      setActiveIndex(Math.min(Math.max(index, 0), activities.length - 1));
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
      const cards = scrollContainerRef.current.querySelectorAll('.activity-card-slot');
      if (cards[idx]) {
        cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      }
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'auto';
      document.body.classList.remove('lightbox-open');
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!activeGallery) return;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        prevImage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGallery]);

  const openLightbox = (title, images, startIndex = 0) => {
    if (!images || images.length === 0) return;
    setActiveGallery({ title, images, currentIndex: startIndex });
    setZoomLevel(1);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('lightbox-open');
  };

  const closeLightbox = () => {
    setActiveGallery(null);
    setZoomLevel(1);
    document.body.style.overflow = 'auto';
    document.body.classList.remove('lightbox-open');
  };

  const nextImage = () => {
    if (!activeGallery) return;
    setActiveGallery((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length,
    }));
    setZoomLevel(1);
  };

  const prevImage = () => {
    if (!activeGallery) return;
    setActiveGallery((prev) => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length,
    }));
    setZoomLevel(1);
  };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.5, 3));
  const handleZoomOut = () => {
    if (zoomLevel <= 1) {
      closeLightbox();
    } else {
      setZoomLevel((prev) => Math.max(prev - 0.5, 1));
    }
  };

  const getItemImages = (item) => {
    if (item.images && Array.isArray(item.images) && item.images.length > 0) {
      return item.images.filter(Boolean);
    }
    if (item.image) {
      return [item.image];
    }
    return [];
  };

  return (
    <section
      id="activities"
      className="section section-light"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(60px, 8vw, 95px) 0',
      }}
    >
      <div className="container">
        <div className="activity-inner-container">
          {/* Section Header Row (matches Blogs header) */}
          <div className="activity-header-row">
            <h2 className="activity-header-title">Extracurricular Activities</h2>

            <div className="activity-mobile-nav-buttons">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous activity"
                className="activity-nav-arrow-btn"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next activity"
                className="activity-nav-arrow-btn"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Activities Grid - Desktop Clean Cards / Mobile Smooth Horizontal Scroll */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="activity-cards-grid"
          >
            {activities.map((item) => {
              const images = getItemImages(item);
              const coverImg = images[0];
              const isExpanded = !!expandedCards[item.id];

              return (
                <article key={item.id} className="activity-card-slot">
                  {/* Top Thumbnail Banner */}
                  <button
                    type="button"
                    onClick={() => openLightbox(item.title, images, 0)}
                    className="activity-slot-banner"
                    aria-label={`View photos for ${item.title}`}
                  >
                    {coverImg && (
                      <img
                        src={coverImg}
                        alt={item.title}
                        className="activity-slot-img"
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    {images.length > 1 && (
                      <span className="activity-photo-badge">
                        <Images size={13} />
                        <span>{images.length}</span>
                      </span>
                    )}
                  </button>

                  {/* Card Slot Content Body */}
                  <div className="activity-slot-body">
                    <div>
                      <p className="activity-slot-meta">
                        {item.date} · {item.location}
                      </p>
                      <h3 className="activity-slot-title">{item.title}</h3>
                      {item.organization && (
                        <p className="activity-slot-org">{item.organization}</p>
                      )}

                      {/* Expandable Details */}
                      {isExpanded && (
                        <div className="activity-slot-details">
                          {item.role && (
                            <p className="activity-detail-line">
                              <strong>Role:</strong> {item.role}
                            </p>
                          )}
                          {item.contribution && (
                            <p className="activity-detail-line">
                              <strong>Contribution:</strong> {item.contribution}
                            </p>
                          )}
                          {item.outcome && (
                            <p className="activity-detail-line">
                              <strong>Outcome:</strong> {item.outcome}
                            </p>
                          )}
                          {item.tags && item.tags.length > 0 && (
                            <div className="activity-slot-tags">
                              {item.tags.map((tag, tIdx) => (
                                <span key={tIdx} className="activity-tag">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Card Footer Actions (matches Blogs footer) */}
                    <div className="activity-slot-footer">
                      <button
                        type="button"
                        onClick={() => openLightbox(item.title, images, 0)}
                        className="activity-slot-action-btn"
                      >
                        <span>View Photos</span>
                        <ArrowRight size={14} className="activity-slot-arrow" />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleDetails(item.id)}
                        className="activity-details-toggle"
                        aria-expanded={isExpanded}
                      >
                        <span>{isExpanded ? 'Hide Details' : 'Details'}</span>
                        {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Mobile Swipe Dot Indicators */}
          <div className="activity-mobile-indicators">
            {activities.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToCard(i)}
                aria-label={`Go to activity ${i + 1}`}
                className={`activity-dot ${activeIndex === i ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal (Portal) */}
      {activeGallery &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="activity-lightbox-backdrop"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeGallery.title}
          >
            <div className="activity-lightbox-topbar" onClick={(e) => e.stopPropagation()}>
              <div className="activity-lightbox-info">
                <span className="activity-lightbox-title">{activeGallery.title}</span>
                <span className="activity-lightbox-counter">
                  {activeGallery.currentIndex + 1} / {activeGallery.images.length}
                </span>
              </div>
              <div className="activity-lightbox-controls">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="activity-lb-btn"
                  aria-label="Zoom out"
                >
                  <ZoomOut size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="activity-lb-btn"
                  aria-label="Zoom in"
                >
                  <ZoomIn size={18} />
                </button>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="activity-lb-btn"
                  aria-label="Close gallery"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="activity-lightbox-stage" onClick={(e) => e.stopPropagation()}>
              {activeGallery.images.length > 1 && (
                <button
                  type="button"
                  onClick={prevImage}
                  className="activity-lb-nav activity-lb-nav--prev"
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={24} />
                </button>
              )}

              <img
                src={activeGallery.images[activeGallery.currentIndex]}
                alt={`${activeGallery.title} - photo ${activeGallery.currentIndex + 1}`}
                className="activity-lightbox-img"
                style={{ transform: `scale(${zoomLevel})` }}
              />

              {activeGallery.images.length > 1 && (
                <button
                  type="button"
                  onClick={nextImage}
                  className="activity-lb-nav activity-lb-nav--next"
                  aria-label="Next photo"
                >
                  <ChevronRight size={24} />
                </button>
              )}
            </div>
          </div>,
          document.body
        )}

      <style>{`
        .activity-inner-container {
          width: 100%;
          margin: 0 auto;
        }

        /* Header Row (matches Blogs) */
        .activity-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 32px;
        }

        .activity-header-title {
          font-size: clamp(2.1rem, 4vw, 3.2rem);
          font-weight: 900;
          color: var(--color-text-primary);
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin: 0;
          font-family: var(--font-display);
        }

        .activity-mobile-nav-buttons {
          display: none;
          align-items: center;
          gap: 8px;
        }

        .activity-nav-arrow-btn {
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

        [data-theme="dark"] .activity-nav-arrow-btn {
          background: #141417;
          border-color: #27272A;
          color: #F4F4F5;
        }

        /* Card Grid (matches Blogs 20px radius card format) */
        .activity-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
          width: 100%;
        }

        .activity-card-slot {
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

        .activity-card-slot:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 36px rgba(24, 24, 27, 0.14);
          border-color: rgba(24, 24, 27, 0.45);
        }

        /* Top Thumbnail Banner (matches Blogs 16/9.5) */
        .activity-slot-banner {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9.5;
          background: #111114;
          overflow: hidden;
          display: block;
          border: none;
          padding: 0;
          cursor: pointer;
        }

        .activity-slot-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .activity-card-slot:hover .activity-slot-img {
          transform: scale(1.06);
        }

        .activity-photo-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 10px;
          border-radius: 9999px;
          background: rgba(9, 9, 11, 0.68);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #FFFFFF;
          font-size: 0.78rem;
          font-weight: 700;
        }

        /* Content Body */
        .activity-slot-body {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 22px 24px 24px;
          flex: 1;
          gap: 18px;
        }

        .activity-slot-meta {
          font-size: 0.8rem;
          font-weight: 600;
          color: #71717A;
          margin: 0 0 8px;
          letter-spacing: 0.01em;
        }

        .activity-slot-title {
          font-size: 1.16rem;
          font-weight: 800;
          line-height: 1.4;
          color: #09090B;
          margin: 0;
          letter-spacing: -0.02em;
          font-family: var(--font-display);
        }

        .activity-slot-org {
          font-size: 0.88rem;
          color: #52525B;
          margin: 6px 0 0;
          line-height: 1.45;
        }

        .activity-slot-details {
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid rgba(228, 228, 231, 0.9);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .activity-detail-line {
          font-size: 0.86rem;
          line-height: 1.5;
          color: #3F3F46;
          margin: 0;
        }

        .activity-slot-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 4px;
        }

        .activity-tag {
          font-size: 0.74rem;
          font-weight: 600;
          padding: 3px 9px;
          border-radius: 9999px;
          background: #F4F4F5;
          color: #27272A;
        }

        /* Footer Row (matches Blogs) */
        .activity-slot-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: auto;
        }

        .activity-slot-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #18181B;
          font-size: 0.92rem;
          font-weight: 700;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: gap 0.2s ease, color 0.2s ease;
          font-family: var(--font-display);
        }

        .activity-slot-action-btn:hover {
          gap: 10px;
        }

        .activity-slot-arrow {
          transition: transform 0.2s ease;
        }

        .activity-slot-action-btn:hover .activity-slot-arrow {
          transform: translateX(3px);
        }

        .activity-details-toggle {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: none;
          border: 1px solid #E4E4E7;
          color: #52525B;
          font-size: 0.82rem;
          font-weight: 600;
          padding: 5px 11px;
          border-radius: 9999px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .activity-details-toggle:hover {
          color: #09090B;
          border-color: #A1A1AA;
        }

        /* Dark Mode Overrides */
        [data-theme="dark"] .activity-header-title {
          color: #F4F4F5 !important;
        }

        [data-theme="dark"] .activity-card-slot {
          background: #141417 !important;
          border-color: #27272A !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4) !important;
        }

        [data-theme="dark"] .activity-card-slot:hover {
          border-color: #3F3F46 !important;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55) !important;
        }

        [data-theme="dark"] .activity-slot-title {
          color: #FAFAFA;
        }

        [data-theme="dark"] .activity-slot-meta {
          color: #A1A1AA;
        }

        [data-theme="dark"] .activity-slot-org,
        [data-theme="dark"] .activity-detail-line {
          color: #D4D4D8;
        }

        [data-theme="dark"] .activity-slot-details {
          border-top-color: #27272A;
        }

        [data-theme="dark"] .activity-tag {
          background: rgba(255, 255, 255, 0.08);
          color: #E4E4E7;
        }

        [data-theme="dark"] .activity-slot-action-btn {
          color: #FAFAFA;
        }

        [data-theme="dark"] .activity-details-toggle {
          border-color: #27272A;
          color: #A1A1AA;
        }

        [data-theme="dark"] .activity-details-toggle:hover {
          color: #FAFAFA;
          border-color: #52525B;
        }

        /* Mobile Indicators */
        .activity-mobile-indicators {
          display: none;
          justify-content: center;
          gap: 8px;
          margin-top: 20px;
        }

        .activity-dot {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          border: none;
          padding: 0;
          background: rgba(113, 113, 122, 0.35);
          cursor: pointer;
          transition: width 0.25s ease, background-color 0.25s ease;
        }

        .activity-dot.active {
          width: 24px;
          background: #18181B;
        }

        [data-theme="dark"] .activity-dot.active {
          background: #FAFAFA;
        }

        /* Lightbox */
        .activity-lightbox-backdrop {
          position: fixed;
          inset: 0;
          z-index: 100000;
          background: rgba(9, 9, 11, 0.94);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          flex-direction: column;
        }

        .activity-lightbox-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 24px;
          color: #FAFAFA;
        }

        .activity-lightbox-info {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .activity-lightbox-title {
          font-weight: 700;
          font-size: 0.98rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .activity-lightbox-counter {
          font-size: 0.85rem;
          color: #A1A1AA;
          flex-shrink: 0;
        }

        .activity-lightbox-controls {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .activity-lb-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.08);
          color: #FFFFFF;
          cursor: pointer;
        }

        .activity-lightbox-stage {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 16px 56px 32px;
        }

        .activity-lightbox-img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          border-radius: 12px;
          transition: transform 0.25s ease;
        }

        .activity-lb-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(9, 9, 11, 0.65);
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 2;
        }

        .activity-lb-nav--prev {
          left: 16px;
        }

        .activity-lb-nav--next {
          right: 16px;
        }

        /* Mobile Horizontal Scroll Carousel (matches Blogs) */
        @media (max-width: 768px) {
          .activity-mobile-nav-buttons {
            display: flex;
          }
          .activity-cards-grid {
            display: flex;
            align-items: stretch;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 16px;
            padding: 4px 2px 8px;
            scrollbar-width: none;
          }
          .activity-cards-grid::-webkit-scrollbar {
            display: none;
          }
          .activity-card-slot {
            flex: 0 0 100%;
            width: 100%;
            min-width: 100%;
            scroll-snap-align: center;
            height: auto;
          }
          .activity-mobile-indicators {
            display: flex;
          }
          .activity-lightbox-stage {
            padding: 12px 16px 24px;
          }
        }
      `}</style>
    </section>
  );
}
