import React, { useState } from 'react';
import { Crown, Heart, Sparkles, Tag, Eye, ArrowRight, Check, Shuffle } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { BRIDAL_COLLECTION, GROOM_COLLECTION } from '../data/weddingData';

export const FashionPage = () => {
  const { openLightbox, toggleFavorite, favorites, showToast } = useWedding();
  const [fashionFilter, setFashionFilter] = useState('all'); // 'all' | 'bridal' | 'groom'

  // Virtual Couple Styling Studio Pair State
  const [selectedBrideAttire, setSelectedBrideAttire] = useState(BRIDAL_COLLECTION[0]);
  const [selectedGroomAttire, setSelectedGroomAttire] = useState(GROOM_COLLECTION[0]);

  const handleRandomizePairing = () => {
    const randomBride = BRIDAL_COLLECTION[Math.floor(Math.random() * BRIDAL_COLLECTION.length)];
    const randomGroom = GROOM_COLLECTION[Math.floor(Math.random() * GROOM_COLLECTION.length)];
    setSelectedBrideAttire(randomBride);
    setSelectedGroomAttire(randomGroom);
    showToast('Generated fresh royal couple ensemble pairing!', 'info');
  };

  return (
    <div className="fashion-page">
      {/* Header */}
      <section className="alternating-section section-compact">
        <div className="section-header">
          <span className="section-tag">Haute Couture & Silks</span>
          <h2>Bridal & Groom Collections</h2>
          <p>
            Hand-loomed textiles, royal zardozi embroidery, bespoke velvet bandhgalas, and heirloom polki jewelry.
          </p>
        </div>

        {/* 1. INTERACTIVE VIRTUAL COUPLE STYLING STUDIO */}
        <div
          className="chalkboard-box"
          style={{
            padding: '2rem 1.75rem',
            marginBottom: '3rem',
            border: '3px solid var(--color-bright-orange)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <span className="chalk-script" style={{ color: 'var(--color-bright-orange)', fontSize: '1.4rem' }}>
                ✦ Interactive Styling Studio ✦
              </span>
              <h3 style={{ color: '#FFFDF1', fontSize: '1.75rem', margin: '0.2rem 0' }}>
                Synchronize Bride & Groom Attire
              </h3>
              <p style={{ color: 'var(--color-chalk-peach)', fontSize: '0.9rem', margin: 0 }}>
                Test color harmony, embroidery weights, and thematic pairing in real-time.
              </p>
            </div>

            <button
              onClick={handleRandomizePairing}
              className="btn-chalk"
              style={{ padding: '0.55rem 1.25rem', fontSize: '1rem' }}
            >
              <Shuffle size={16} />
              <span>Shuffle Aesthetic Pair</span>
            </button>
          </div>

          {/* Side-by-Side Dual Silhouette Display */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginBottom: '1.5rem'
          }}>
            {/* Bride Card */}
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid rgba(255, 206, 153, 0.3)',
              padding: '1rem',
              color: '#FFF'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-peach)', textTransform: 'uppercase', fontWeight: 700 }}>
                  Bridal Selection
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-bright-orange)', fontWeight: 700 }}>
                  {selectedBrideAttire.price}
                </span>
              </div>
              <div style={{ height: '220px', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden', marginBottom: '0.75rem' }}>
                <img src={selectedBrideAttire.image} alt={selectedBrideAttire.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h4 style={{ fontSize: '1.15rem', color: '#FFFDF1', marginBottom: '0.25rem' }}>
                {selectedBrideAttire.name}
              </h4>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-chalk-peach)' }}>
                Palette: {selectedBrideAttire.color}
              </div>
            </div>

            {/* Groom Card */}
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid rgba(255, 206, 153, 0.3)',
              padding: '1rem',
              color: '#FFF'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-peach)', textTransform: 'uppercase', fontWeight: 700 }}>
                  Groom Selection
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-bright-orange)', fontWeight: 700 }}>
                  {selectedGroomAttire.price}
                </span>
              </div>
              <div style={{ height: '220px', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden', marginBottom: '0.75rem' }}>
                <img src={selectedGroomAttire.image} alt={selectedGroomAttire.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h4 style={{ fontSize: '1.15rem', color: '#FFFDF1', marginBottom: '0.25rem' }}>
                {selectedGroomAttire.name}
              </h4>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-chalk-peach)' }}>
                Palette: {selectedGroomAttire.color}
              </div>
            </div>
          </div>

          {/* Harmony Score Meter */}
          <div style={{
            padding: '1rem',
            backgroundColor: 'rgba(0, 0, 0, 0.35)',
            borderRadius: 'var(--border-radius-sm)',
            border: '1px dashed var(--color-bright-orange)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div className="wax-seal" style={{ width: '36px', height: '36px', fontSize: '0.85rem' }}>
                98%
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#FFFDF1' }}>
                  Color & Texture Harmony: Flawless Rustic Synergy
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-chalk-peach)' }}>
                  Honey rust undertones pair gracefully with warm Banarasi gold silk.
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                toggleFavorite(selectedBrideAttire.id, selectedBrideAttire.name);
                toggleFavorite(selectedGroomAttire.id, selectedGroomAttire.name);
              }}
              className="btn-primary"
              style={{ padding: '0.55rem 1.25rem', fontSize: '0.85rem' }}
            >
              <Heart size={15} />
              <span>Save Ensemble to Moodboard</span>
            </button>
          </div>
        </div>

        {/* Filter Navigation */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', marginBottom: '2.5rem' }}>
          <button
            onClick={() => setFashionFilter('all')}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: fashionFilter === 'all' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: fashionFilter === 'all' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: '1px solid var(--border-strong)'
            }}
          >
            All Collections
          </button>
          <button
            onClick={() => setFashionFilter('bridal')}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: fashionFilter === 'bridal' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: fashionFilter === 'bridal' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: '1px solid var(--border-strong)'
            }}
          >
            Bridal Atelier
          </button>
          <button
            onClick={() => setFashionFilter('groom')}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: fashionFilter === 'groom' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: fashionFilter === 'groom' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.9rem',
              border: '1px solid var(--border-strong)'
            }}
          >
            Groom Bespoke
          </button>
        </div>

        {/* 2. BRIDAL COLLECTION (Lehengas, Sarees, Gowns, Jewelry) */}
        {(fashionFilter === 'all' || fashionFilter === 'bridal') && (
          <div style={{ marginBottom: '3.5rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              marginBottom: '1.5rem',
              borderBottom: '2px solid var(--border-rustic)',
              paddingBottom: '0.5rem'
            }}>
              <Crown size={22} color="var(--color-bright-orange)" />
              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-heading)' }}>
                Bridal Collection
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
              {BRIDAL_COLLECTION.map(item => {
                const isSaved = favorites.includes(item.id);
                const isSelected = selectedBrideAttire.id === item.id;

                return (
                  <div
                    key={item.id}
                    className="rustic-frame interactive-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      borderColor: isSelected ? 'var(--color-bright-orange)' : 'var(--border-strong)'
                    }}
                  >
                    <div style={{ position: 'relative', height: '280px', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden', marginBottom: '0.85rem' }}>
                      <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{
                        position: 'absolute',
                        top: '0.6rem',
                        left: '0.6rem',
                        backgroundColor: 'var(--color-bright-orange)',
                        color: '#FFF',
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--border-radius-pill)',
                        fontSize: '0.7rem',
                        fontWeight: 700
                      }}>
                        {item.category}
                      </div>
                      <button
                        onClick={() => toggleFavorite(item.id, item.name)}
                        style={{
                          position: 'absolute',
                          top: '0.6rem',
                          right: '0.6rem',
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
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                        <h4 style={{ fontSize: '1.25rem', color: 'var(--text-heading)' }}>{item.name}</h4>
                        <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-burnt-sienna)' }}>{item.price}</span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                        Material: <strong>{item.material}</strong>
                      </p>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-main)', marginBottom: '1.25rem', flex: 1, lineHeight: 1.5 }}>
                        {item.description}
                      </p>

                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          onClick={() => { setSelectedBrideAttire(item); showToast(`Selected ${item.name} in Virtual Studio!`, 'info'); }}
                          className={isSelected ? 'btn-primary' : 'btn-secondary'}
                          style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem' }}
                        >
                          {isSelected ? '✓ In Studio Pair' : 'Select in Studio'}
                        </button>
                        <button
                          onClick={() => openLightbox(item)}
                          className="btn-secondary"
                          style={{ padding: '0.5rem 0.8rem' }}
                          title="Enlarge Silhouette"
                        >
                          <Eye size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. GROOM COLLECTION (Sherwanis, Bandhgalas, Tuxedos, Safas) */}
        {(fashionFilter === 'all' || fashionFilter === 'groom') && (
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              marginBottom: '1.5rem',
              borderBottom: '2px solid var(--border-rustic)',
              paddingBottom: '0.5rem'
            }}>
              <Crown size={22} color="var(--color-burnt-sienna)" />
              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-heading)' }}>
                Groom Bespoke Collection
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.75rem' }}>
              {GROOM_COLLECTION.map(item => {
                const isSaved = favorites.includes(item.id);
                const isSelected = selectedGroomAttire.id === item.id;

                return (
                  <div
                    key={item.id}
                    className="rustic-frame interactive-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      borderColor: isSelected ? 'var(--color-bright-orange)' : 'var(--border-strong)'
                    }}
                  >
                    <div style={{ position: 'relative', height: '280px', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden', marginBottom: '0.85rem' }}>
                      <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{
                        position: 'absolute',
                        top: '0.6rem',
                        left: '0.6rem',
                        backgroundColor: 'var(--color-burnt-sienna)',
                        color: '#FFF',
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--border-radius-pill)',
                        fontSize: '0.7rem',
                        fontWeight: 700
                      }}>
                        {item.category}
                      </div>
                      <button
                        onClick={() => toggleFavorite(item.id, item.name)}
                        style={{
                          position: 'absolute',
                          top: '0.6rem',
                          right: '0.6rem',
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
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                        <h4 style={{ fontSize: '1.25rem', color: 'var(--text-heading)' }}>{item.name}</h4>
                        <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-burnt-sienna)' }}>{item.price}</span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                        Material: <strong>{item.material}</strong>
                      </p>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-main)', marginBottom: '1.25rem', flex: 1, lineHeight: 1.5 }}>
                        {item.description}
                      </p>

                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          onClick={() => { setSelectedGroomAttire(item); showToast(`Selected ${item.name} in Virtual Studio!`, 'info'); }}
                          className={isSelected ? 'btn-primary' : 'btn-secondary'}
                          style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem' }}
                        >
                          {isSelected ? '✓ In Studio Pair' : 'Select in Studio'}
                        </button>
                        <button
                          onClick={() => openLightbox(item)}
                          className="btn-secondary"
                          style={{ padding: '0.5rem 0.8rem' }}
                          title="Enlarge Silhouette"
                        >
                          <Eye size={15} />
                        </button>
                      </div>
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
