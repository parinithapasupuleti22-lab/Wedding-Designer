import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, ZoomIn, ZoomOut, MapPin, Tag } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { GALLERY_ITEMS } from '../data/weddingData';

export const LightboxModal = () => {
  const { lightboxData, closeLightbox, favorites, toggleFavorite } = useWedding();
  const [zoomLevel, setZoomLevel] = useState(1);

  // Reset zoom on item change
  useEffect(() => {
    setZoomLevel(1);
  }, [lightboxData]);

  // Keyboard navigation
  useEffect(() => {
    if (!lightboxData) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxData]);

  if (!lightboxData) return null;

  // Find index in GALLERY_ITEMS
  const currentIndex = GALLERY_ITEMS.findIndex(item => item.id === lightboxData.id || item.image === lightboxData.image);
  
  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    const prevIndex = (currentIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    useWedding().openLightbox(GALLERY_ITEMS[prevIndex]);
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    const nextIndex = (currentIndex + 1) % GALLERY_ITEMS.length;
    useWedding().openLightbox(GALLERY_ITEMS[nextIndex]);
  };

  const isFavorited = favorites.includes(lightboxData.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image Lightbox Showcase"
      onClick={closeLightbox}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(24, 18, 12, 0.92)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        animation: 'fadeIn 0.25s ease-out'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          maxWidth: '1000px',
          width: '100%',
          maxHeight: '90vh',
          backgroundColor: 'var(--color-chalkboard)',
          border: '3px solid var(--color-bright-orange)',
          borderRadius: 'var(--border-radius-md)',
          boxShadow: 'var(--shadow-glow)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Top Control Bar */}
        <div style={{
          padding: '0.85rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
          color: 'var(--color-chalk-white)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{
              backgroundColor: 'var(--color-bright-orange)',
              color: '#FFFFFF',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.2rem 0.6rem',
              borderRadius: 'var(--border-radius-pill)',
              textTransform: 'uppercase'
            }}>
              {lightboxData.category || 'Wedding Design'}
            </span>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 600 }}>
              {lightboxData.title}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            {/* Zoom Button */}
            <button
              onClick={() => setZoomLevel(prev => prev === 1 ? 1.6 : 1)}
              style={{
                padding: '0.4rem',
                color: 'var(--color-chalk-white)',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: 'var(--border-radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title={zoomLevel === 1 ? 'Zoom In' : 'Zoom Out'}
            >
              {zoomLevel === 1 ? <ZoomIn size={18} /> : <ZoomOut size={18} />}
            </button>

            {/* Favorite Button */}
            <button
              onClick={() => toggleFavorite(lightboxData.id, lightboxData.title)}
              style={{
                padding: '0.4rem',
                color: isFavorited ? 'var(--color-bright-orange)' : 'var(--color-chalk-white)',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: 'var(--border-radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="Save to Moodboard"
            >
              <Heart size={18} fill={isFavorited ? 'var(--color-bright-orange)' : 'none'} />
            </button>

            {/* Close Button */}
            <button
              onClick={closeLightbox}
              style={{
                padding: '0.4rem',
                color: 'var(--color-chalk-white)',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderRadius: 'var(--border-radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="Close (Esc)"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Image Container with Prev/Next Controls */}
        <div style={{
          position: 'relative',
          flex: 1,
          overflow: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0F0B08',
          minHeight: '380px',
          maxHeight: '68vh'
        }}>
          {currentIndex !== -1 && (
            <>
              <button
                onClick={handlePrev}
                aria-label="Previous Image"
                style={{
                  position: 'absolute',
                  left: '1rem',
                  zIndex: 10,
                  backgroundColor: 'rgba(30, 27, 24, 0.75)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <ChevronLeft size={24} />
              </button>

              <button
                onClick={handleNext}
                aria-label="Next Image"
                style={{
                  position: 'absolute',
                  right: '1rem',
                  zIndex: 10,
                  backgroundColor: 'rgba(30, 27, 24, 0.75)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <img
            src={lightboxData.image}
            alt={lightboxData.title}
            style={{
              maxHeight: '100%',
              maxWidth: '100%',
              objectFit: 'contain',
              transform: `scale(${zoomLevel})`,
              transition: 'transform 0.25s ease',
              cursor: zoomLevel === 1 ? 'zoom-in' : 'zoom-out'
            }}
            onClick={() => setZoomLevel(prev => prev === 1 ? 1.6 : 1)}
          />
        </div>

        {/* Bottom Details Bar */}
        <div style={{
          padding: '0.85rem 1.25rem',
          backgroundColor: 'var(--color-chalkboard-card)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          color: 'var(--color-chalk-white)',
          fontSize: '0.85rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            {lightboxData.couple && (
              <span className="chalk-script" style={{ fontSize: '1.15rem', color: 'var(--color-chalk-peach)' }}>
                Couples: {lightboxData.couple}
              </span>
            )}
            {lightboxData.location && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-chalk-white)' }}>
                <MapPin size={14} color="var(--color-bright-orange)" />
                {lightboxData.location}
              </span>
            )}
          </div>

          <div style={{ color: 'var(--color-peach)', fontSize: '0.8rem' }}>
            {currentIndex !== -1 ? `${currentIndex + 1} of ${GALLERY_ITEMS.length}` : 'New Decor Showcase'}
          </div>
        </div>
      </div>
    </div>
  );
};
