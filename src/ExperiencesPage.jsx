import React, { useState } from 'react';
import { 
  Camera, 
  UtensilsCrossed, 
  Cake, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Heart, 
  Eye, 
  Video, 
  Coffee 
} from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { PHOTOGRAPHY_STYLES, CATERING_OFFERINGS } from '../data/weddingData';

export const ExperiencesPage = () => {
  const { openLightbox, toggleFavorite, favorites, navigateTo, updateBookingCart } = useWedding();
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'photo' | 'catering'

  const handleBookExperience = (title) => {
    updateBookingCart('specialNotes', `Requesting information for: ${title}`);
    navigateTo('booking');
  };

  return (
    <div className="experiences-page">
      {/* Header */}
      <section className="alternating-section section-compact">
        <div className="section-header">
          <span className="section-tag">Cinematography & Culinary</span>
          <h2>Photography, Catering & Cakes</h2>
          <p>
            Preserve authentic emotions with medium-format cameras and indulge guests with farm-to-table banquets.
          </p>
        </div>

        {/* Tab Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', marginBottom: '2.5rem' }}>
          <button
            onClick={() => setActiveTab('all')}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: activeTab === 'all' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: activeTab === 'all' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: '1px solid var(--border-strong)'
            }}
          >
            All Experiences
          </button>
          <button
            onClick={() => setActiveTab('photo')}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: activeTab === 'photo' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: activeTab === 'photo' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: '1px solid var(--border-strong)'
            }}
          >
            <Camera size={15} style={{ display: 'inline', marginRight: '0.3rem' }} />
            Photography & Video
          </button>
          <button
            onClick={() => setActiveTab('catering')}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: activeTab === 'catering' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: activeTab === 'catering' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: '1px solid var(--border-strong)'
            }}
          >
            <UtensilsCrossed size={15} style={{ display: 'inline', marginRight: '0.3rem' }} />
            Catering & Artisan Cakes
          </button>
        </div>

        {/* 1. PHOTOGRAPHY STYLES & ALBUMS (Alternating Left-Right Layout) */}
        {(activeTab === 'all' || activeTab === 'photo') && (
          <div style={{ marginBottom: '3.5rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              marginBottom: '1.5rem',
              borderBottom: '2px solid var(--border-rustic)',
              paddingBottom: '0.5rem'
            }}>
              <Camera size={22} color="var(--color-bright-orange)" />
              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-heading)' }}>
                Wedding Photography & Cinematography
              </h3>
            </div>

            {PHOTOGRAPHY_STYLES.map((style, idx) => {
              const isReverse = idx % 2 !== 0;
              const isSaved = favorites.includes(style.id);

              return (
                <div key={style.id} className={`alternate-row ${isReverse ? 'reverse' : ''}`}>
                  {/* Image Block */}
                  <div className="rustic-frame interactive-card" style={{ padding: '0.65rem' }}>
                    <div style={{ position: 'relative', height: '280px', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden' }}>
                      <img src={style.image} alt={style.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <button
                        onClick={() => toggleFavorite(style.id, style.title)}
                        aria-label="Save photography style"
                        style={{
                          position: 'absolute',
                          top: '0.6rem',
                          right: '0.6rem',
                          backgroundColor: 'rgba(255, 253, 241, 0.9)',
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: isSaved ? 'var(--color-bright-orange)' : 'var(--color-deep-brown)'
                        }}
                      >
                        <Heart size={18} fill={isSaved ? 'var(--color-bright-orange)' : 'none'} />
                      </button>
                      <button
                        onClick={() => openLightbox(style)}
                        style={{
                          position: 'absolute',
                          bottom: '0.6rem',
                          right: '0.6rem',
                          backgroundColor: 'rgba(30, 27, 24, 0.85)',
                          color: '#FFF',
                          padding: '0.3rem 0.7rem',
                          borderRadius: 'var(--border-radius-pill)',
                          fontSize: '0.75rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <Eye size={13} /> Zoom
                      </button>
                    </div>
                  </div>

                  {/* Details Block */}
                  <div style={{ padding: '0.5rem' }}>
                    <div className="rustic-badge" style={{ marginBottom: '0.5rem' }}>
                      {style.focus}
                    </div>
                    <h4 style={{ fontSize: '1.6rem', color: 'var(--text-heading)', marginBottom: '0.4rem' }}>
                      {style.title}
                    </h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '0.85rem' }}>
                      {style.description}
                    </p>

                    <div style={{
                      padding: '0.85rem',
                      backgroundColor: 'var(--bg-card-subtle)',
                      borderRadius: 'var(--border-radius-sm)',
                      border: '1px solid var(--border-rustic)',
                      marginBottom: '1.25rem'
                    }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-burnt-sienna)', marginBottom: '0.2rem' }}>
                        Production Equipment & Deliverables:
                      </div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-main)' }}>
                        Kit: <strong>{style.cameraKit}</strong>
                      </div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '0.2rem' }}>
                        Deliverables: {style.deliverables}
                      </div>
                    </div>

                    <button
                      onClick={() => handleBookExperience(style.title)}
                      className="btn-primary"
                      style={{ padding: '0.6rem 1.3rem', fontSize: '0.875rem' }}
                    >
                      <span>Inquire Photographer Availability</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 2. CATERING & WEDDING CAKES */}
        {(activeTab === 'all' || activeTab === 'catering') && (
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              marginBottom: '1.5rem',
              borderBottom: '2px solid var(--border-rustic)',
              paddingBottom: '0.5rem'
            }}>
              <UtensilsCrossed size={22} color="var(--color-burnt-sienna)" />
              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-heading)' }}>
                Catering & Artisan Cakes
              </h3>
            </div>

            {CATERING_OFFERINGS.map((cater, idx) => {
              const isReverse = idx % 2 !== 0;
              const isSaved = favorites.includes(cater.id);

              return (
                <div key={cater.id} className={`alternate-row ${isReverse ? 'reverse' : ''}`}>
                  {/* Image Block */}
                  <div className="rustic-frame interactive-card" style={{ padding: '0.65rem' }}>
                    <div style={{ position: 'relative', height: '280px', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden' }}>
                      <img src={cater.image} alt={cater.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <button
                        onClick={() => toggleFavorite(cater.id, cater.title)}
                        aria-label="Save catering menu"
                        style={{
                          position: 'absolute',
                          top: '0.6rem',
                          right: '0.6rem',
                          backgroundColor: 'rgba(255, 253, 241, 0.9)',
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: isSaved ? 'var(--color-bright-orange)' : 'var(--color-deep-brown)'
                        }}
                      >
                        <Heart size={18} fill={isSaved ? 'var(--color-bright-orange)' : 'none'} />
                      </button>
                    </div>
                  </div>

                  {/* Details Block */}
                  <div style={{ padding: '0.5rem' }}>
                    <div className="rustic-badge" style={{ marginBottom: '0.5rem' }}>
                      {cater.cuisine}
                    </div>
                    <h4 style={{ fontSize: '1.6rem', color: 'var(--text-heading)', marginBottom: '0.4rem' }}>
                      {cater.title}
                    </h4>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-burnt-sienna)', fontWeight: 700, marginBottom: '0.75rem' }}>
                      Price Range: {cater.pricePerGuest}
                    </div>

                    <div style={{ marginBottom: '1.25rem' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                        Curated Tasting Menu Highlights:
                      </div>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {cater.menuHighlights.map((dish, i) => (
                          <span
                            key={i}
                            style={{
                              fontSize: '0.75rem',
                              backgroundColor: 'var(--bg-card-subtle)',
                              border: '1px solid var(--border-strong)',
                              padding: '0.2rem 0.6rem',
                              borderRadius: 'var(--border-radius-pill)'
                            }}
                          >
                            🍽 {dish}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleBookExperience(cater.title)}
                      className="btn-secondary"
                      style={{ padding: '0.6rem 1.3rem', fontSize: '0.875rem' }}
                    >
                      <span>Book Private Tasting Session</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
