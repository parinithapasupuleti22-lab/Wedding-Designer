import React, { useState } from 'react';
import { 
  Sparkles, 
  Heart, 
  MapPin, 
  DollarSign, 
  Users, 
  CheckCircle, 
  ArrowRight, 
  Eye, 
  Flower2, 
  Building2, 
  Flame 
} from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { STAGE_DESIGNS, VENUE_SETUPS, FLORAL_DESIGNS } from '../data/weddingData';

export const DecorPage = () => {
  const { openLightbox, toggleFavorite, favorites, navigateTo, updateBookingCart } = useWedding();
  const [decorSubTab, setDecorSubTab] = useState('all'); // 'all' | 'stage' | 'venue' | 'floral'

  const handleSelectForBooking = (itemTitle) => {
    updateBookingCart('specialNotes', `Interested in adding "${itemTitle}" to our celebration.`);
    navigateTo('booking');
  };

  return (
    <div className="decor-page">
      {/* Page Header */}
      <section className="alternating-section section-compact">
        <div className="section-header">
          <span className="section-tag">Bespoke Production</span>
          <h2>Stage, Venue & Floral Decor</h2>
          <p>
            Imaginative spaces crafted with natural timbers, aromatic botanicals, and warm atmospheric lighting.
          </p>
        </div>

        {/* Sub-Category Filter Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.65rem',
          flexWrap: 'wrap',
          marginBottom: '2.5rem'
        }}>
          <button
            onClick={() => setDecorSubTab('all')}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: decorSubTab === 'all' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: decorSubTab === 'all' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Sparkles size={16} /> All Decor Artistry
          </button>
          <button
            onClick={() => setDecorSubTab('stage')}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: decorSubTab === 'stage' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: decorSubTab === 'stage' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Flame size={16} /> Stage & Mandaps
          </button>
          <button
            onClick={() => setDecorSubTab('venue')}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: decorSubTab === 'venue' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: decorSubTab === 'venue' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Building2 size={16} /> Venue Transformations
          </button>
          <button
            onClick={() => setDecorSubTab('floral')}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: decorSubTab === 'floral' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: decorSubTab === 'floral' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Flower2 size={16} /> Floral Arrangements
          </button>
        </div>

        {/* 1. STAGE & MANDAP DESIGNS (Alternating Left-Right Single Column Layout) */}
        {(decorSubTab === 'all' || decorSubTab === 'stage') && (
          <div style={{ marginBottom: '3.5rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem',
              borderBottom: '2px solid var(--border-rustic)',
              paddingBottom: '0.6rem'
            }}>
              <Flame size={22} color="var(--color-bright-orange)" />
              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-heading)' }}>
                Stage & Mandap Creations
              </h3>
            </div>

            {STAGE_DESIGNS.map((stage, idx) => {
              const isReverse = idx % 2 !== 0;
              const isSaved = favorites.includes(stage.id);

              return (
                <div key={stage.id} className={`alternate-row ${isReverse ? 'reverse' : ''}`}>
                  {/* Image Block */}
                  <div className="rustic-frame interactive-card" style={{ padding: '0.65rem' }}>
                    <div style={{ position: 'relative', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden', height: '280px' }}>
                      <img src={stage.image} alt={stage.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <button
                        onClick={() => toggleFavorite(stage.id, stage.title)}
                        aria-label="Save stage"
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
                        onClick={() => openLightbox(stage)}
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
                      {stage.type}
                    </div>
                    <h4 style={{ fontSize: '1.6rem', color: 'var(--text-heading)', marginBottom: '0.4rem' }}>
                      {stage.title}
                    </h4>
                    <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.85rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Users size={15} color="var(--color-bright-orange)" />
                        {stage.capacity}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <DollarSign size={15} color="var(--color-bright-orange)" />
                        {stage.priceRange}
                      </span>
                    </div>

                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
                      {stage.highlights.map((h, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                          <CheckCircle size={15} color="var(--color-bright-orange)" style={{ flexShrink: 0 }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <button
                        onClick={() => handleSelectForBooking(stage.title)}
                        className="btn-primary"
                        style={{ padding: '0.6rem 1.3rem', fontSize: '0.875rem' }}
                      >
                        <span>Reserve Design Consultation</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 2. VENUE TRANSFORMATIONS (Indoor, Outdoor, Garden, Beach) */}
        {(decorSubTab === 'all' || decorSubTab === 'venue') && (
          <div style={{ marginBottom: '3.5rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem',
              borderBottom: '2px solid var(--border-rustic)',
              paddingBottom: '0.6rem'
            }}>
              <Building2 size={22} color="var(--color-bright-orange)" />
              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-heading)' }}>
                Venue Transformations
              </h3>
            </div>

            {VENUE_SETUPS.map((venue, idx) => {
              const isReverse = idx % 2 !== 0;
              const isSaved = favorites.includes(venue.id);

              return (
                <div key={venue.id} className={`alternate-row ${isReverse ? 'reverse' : ''}`}>
                  {/* Image Block */}
                  <div className="rustic-frame interactive-card" style={{ padding: '0.65rem' }}>
                    <div style={{ position: 'relative', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden', height: '280px' }}>
                      <img src={venue.image} alt={venue.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <button
                        onClick={() => toggleFavorite(venue.id, venue.title)}
                        aria-label="Save venue setup"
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
                      {venue.setting}
                    </div>
                    <h4 style={{ fontSize: '1.6rem', color: 'var(--text-heading)', marginBottom: '0.4rem' }}>
                      {venue.title}
                    </h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.85rem' }}>
                      <Users size={15} color="var(--color-bright-orange)" />
                      <span>{venue.guestCapacity}</span>
                    </div>

                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
                      {venue.features.map((feat, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                          <CheckCircle size={15} color="var(--color-sage-accent)" style={{ flexShrink: 0 }} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => handleSelectForBooking(venue.title)}
                      className="btn-secondary"
                      style={{ padding: '0.6rem 1.3rem', fontSize: '0.875rem' }}
                    >
                      <span>Plan This Venue Layout</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 3. FLORAL DESIGN ARTISTRY (Garlands, Bouquets, Arches, Runners) */}
        {(decorSubTab === 'all' || decorSubTab === 'floral') && (
          <div style={{ marginBottom: '2rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem',
              borderBottom: '2px solid var(--border-rustic)',
              paddingBottom: '0.6rem'
            }}>
              <Flower2 size={22} color="var(--color-bright-orange)" />
              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-heading)' }}>
                Floral Design & Garlands
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
              {FLORAL_DESIGNS.map(floral => {
                const isSaved = favorites.includes(floral.id);

                return (
                  <div key={floral.id} className="rustic-frame interactive-card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ position: 'relative', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden', height: '200px', marginBottom: '0.85rem' }}>
                      <img src={floral.image} alt={floral.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <button
                        onClick={() => toggleFavorite(floral.id, floral.title)}
                        aria-label="Save floral design"
                        style={{
                          position: 'absolute',
                          top: '0.5rem',
                          right: '0.5rem',
                          backgroundColor: 'rgba(255, 253, 241, 0.9)',
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: isSaved ? 'var(--color-bright-orange)' : 'var(--color-deep-brown)'
                        }}
                      >
                        <Heart size={16} fill={isSaved ? 'var(--color-bright-orange)' : 'none'} />
                      </button>
                    </div>

                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-burnt-sienna)' }}>
                        {floral.category}
                      </span>
                      <h4 style={{ fontSize: '1.2rem', margin: '0.25rem 0 0.5rem', color: 'var(--text-heading)' }}>
                        {floral.title}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                        Ideal for: <strong>{floral.popularFor}</strong>
                      </p>

                      <div style={{ marginBottom: '1rem', flex: 1 }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.3rem' }}>
                          Featured Blooms:
                        </div>
                        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                          {floral.flowers.map((fl, i) => (
                            <span
                              key={i}
                              style={{
                                fontSize: '0.725rem',
                                backgroundColor: 'var(--bg-card-subtle)',
                                border: '1px solid var(--border-strong)',
                                padding: '0.15rem 0.5rem',
                                borderRadius: 'var(--border-radius-pill)'
                              }}
                            >
                              {fl}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => openLightbox(floral)}
                        className="btn-secondary"
                        style={{ width: '100%', padding: '0.5rem', fontSize: '0.85rem' }}
                      >
                        <span>Inspect Floral Detail</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
