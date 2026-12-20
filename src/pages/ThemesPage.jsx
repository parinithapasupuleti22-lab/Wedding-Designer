import React, { useState } from 'react';
import { Palette, Sparkles, Heart, Check, Sun, Calendar, Info, Layers, Eye } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { WEDDING_THEMES } from '../data/weddingData';

export const ThemesPage = () => {
  const { openLightbox, toggleFavorite, favorites, showToast, navigateTo } = useWedding();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeThemePreview, setActiveThemePreview] = useState(WEDDING_THEMES[1]); // Honey Rustic default
  const [copiedColor, setCopiedColor] = useState(null);

  const categories = ['All', 'Traditional', 'Rustic', 'Modern', 'Luxury', 'Boho', 'Destination'];

  const filteredThemes = selectedCategory === 'All'
    ? WEDDING_THEMES
    : WEDDING_THEMES.filter(t => t.category.toLowerCase() === selectedCategory.toLowerCase());

  const handleCopyHex = (color) => {
    navigator.clipboard?.writeText(color);
    setCopiedColor(color);
    showToast(`Color hex ${color} copied to clipboard!`, 'info');
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <div className="themes-page">
      {/* Page Header */}
      <section className="alternating-section section-compact">
        <div className="section-header">
          <span className="section-tag">Aesthetic Architecture</span>
          <h2>Curated Wedding Themes</h2>
          <p>
            Immerse yourself in our signature vintage rustic palettes, royal heritage decor, and modern botanical styling.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.6rem',
          flexWrap: 'wrap',
          marginBottom: '2rem'
        }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '0.55rem 1.25rem',
                borderRadius: 'var(--border-radius-pill)',
                backgroundColor: selectedCategory === cat ? 'var(--color-bright-orange)' : 'var(--bg-card)',
                color: selectedCategory === cat ? '#FFFFFF' : 'var(--text-main)',
                fontWeight: 600,
                fontSize: '0.9rem',
                border: '1px solid var(--border-strong)',
                boxShadow: selectedCategory === cat ? 'var(--shadow-warm-sm)' : 'none',
                transition: 'all var(--transition-fast)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Active Theme Spotlight & Color Palette Engine */}
        <div 
          className="chalkboard-box"
          style={{
            padding: '2rem',
            marginBottom: '3rem',
            border: '3px solid var(--color-bright-orange)'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'center' }}>
            {/* Left: Interactive Details */}
            <div>
              <div className="rustic-badge" style={{ backgroundColor: 'var(--color-peach)', color: 'var(--color-deep-brown)', marginBottom: '0.6rem' }}>
                ✦ Active Moodboard Preview: {activeThemePreview.category}
              </div>
              <h3 style={{ color: 'var(--color-chalk-white)', fontSize: '2rem', marginBottom: '0.4rem' }}>
                {activeThemePreview.title}
              </h3>
              <p className="chalk-script" style={{ color: 'var(--color-bright-orange)', fontSize: '1.25rem', marginBottom: '0.85rem' }}>
                "{activeThemePreview.subtitle}"
              </p>
              <p style={{ color: 'var(--color-chalk-peach)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                {activeThemePreview.description}
              </p>

              {/* Curated Color Swatches */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-chalk-white)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                  Signature Color Palette (Click swatch to copy hex):
                </div>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {activeThemePreview.palette.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => handleCopyHex(color)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.35rem 0.65rem',
                        borderRadius: 'var(--border-radius-pill)',
                        backgroundColor: 'rgba(255, 255, 255, 0.12)',
                        border: '1px solid rgba(255, 255, 255, 0.25)',
                        color: '#FFF',
                        fontSize: '0.78rem'
                      }}
                      title="Click to copy color code"
                    >
                      <span
                        style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '50%',
                          backgroundColor: color,
                          border: '1px solid #FFF',
                          display: 'inline-block'
                        }}
                      />
                      <span>{color}</span>
                      {copiedColor === color && <Check size={12} color="var(--color-bright-orange)" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => toggleFavorite(activeThemePreview.id, activeThemePreview.title)}
                  className="btn-primary"
                  style={{ padding: '0.65rem 1.4rem' }}
                >
                  <Heart size={16} fill={favorites.includes(activeThemePreview.id) ? '#FFF' : 'none'} />
                  <span>{favorites.includes(activeThemePreview.id) ? 'Saved to Moodboard' : 'Save Theme to Moodboard'}</span>
                </button>
                <button
                  onClick={() => navigateTo('decor')}
                  className="btn-chalk"
                  style={{ padding: '0.65rem 1.3rem' }}
                >
                  <span>Explore Stages for this Vibe</span>
                </button>
              </div>
            </div>

            {/* Right: Thematic Image Showcase */}
            <div style={{
              position: 'relative',
              borderRadius: 'var(--border-radius-md)',
              overflow: 'hidden',
              boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
              border: '2px solid var(--border-chalk)'
            }}>
              <img
                src={activeThemePreview.image}
                alt={activeThemePreview.title}
                style={{ width: '100%', height: '340px', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '1rem',
                background: 'linear-gradient(transparent, rgba(15, 11, 8, 0.95))',
                color: '#FFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-peach)' }}>Recommended Season</div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{activeThemePreview.recommendedSeason}</div>
                </div>
                <button
                  onClick={() => openLightbox(activeThemePreview)}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    color: '#FFF',
                    padding: '0.4rem 0.8rem',
                    borderRadius: 'var(--border-radius-pill)',
                    fontSize: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <Eye size={14} /> Full View
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All Themes Grid with Alternating Left-Right Feel */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
          {filteredThemes.map(theme => {
            const isSelected = activeThemePreview.id === theme.id;
            const isSaved = favorites.includes(theme.id);

            return (
              <div
                key={theme.id}
                className="rustic-frame interactive-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderColor: isSelected ? 'var(--color-bright-orange)' : 'var(--border-strong)',
                  backgroundColor: isSelected ? 'var(--bg-card-subtle)' : 'var(--bg-card)'
                }}
              >
                {/* Theme Image */}
                <div style={{ position: 'relative', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden', height: '220px', marginBottom: '1rem' }}>
                  <img
                    src={theme.image}
                    alt={theme.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '0.6rem',
                    left: '0.6rem',
                    backgroundColor: 'var(--color-bright-orange)',
                    color: '#FFF',
                    padding: '0.2rem 0.6rem',
                    borderRadius: 'var(--border-radius-pill)',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    textTransform: 'uppercase'
                  }}>
                    {theme.badge}
                  </div>
                  <button
                    onClick={() => toggleFavorite(theme.id, theme.title)}
                    aria-label="Save theme"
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

                {/* Content */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-burnt-sienna)', fontWeight: 700, textTransform: 'uppercase' }}>
                      {theme.category}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {theme.recommendedSeason}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.3rem', marginBottom: '0.35rem', color: 'var(--text-heading)' }}>
                    {theme.title}
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem', flex: 1, lineHeight: 1.55 }}>
                    {theme.description}
                  </p>

                  {/* Micro Swatches */}
                  <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.25rem', alignItems: 'center' }}>
                    {theme.palette.map((hex, i) => (
                      <span
                        key={i}
                        style={{
                          width: '16px',
                          height: '16px',
                          borderRadius: '50%',
                          backgroundColor: hex,
                          border: '1px solid #CCC',
                          display: 'inline-block'
                        }}
                        title={hex}
                      />
                    ))}
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '0.6rem' }}>
                    <button
                      onClick={() => setActiveThemePreview(theme)}
                      className={isSelected ? 'btn-primary' : 'btn-secondary'}
                      style={{ flex: 1, padding: '0.55rem', fontSize: '0.85rem' }}
                    >
                      {isSelected ? '✓ Selected in Preview' : 'Preview Palette'}
                    </button>
                    <button
                      onClick={() => openLightbox(theme)}
                      style={{
                        padding: '0.55rem 0.8rem',
                        backgroundColor: 'var(--bg-app)',
                        border: '1px solid var(--border-strong)',
                        borderRadius: 'var(--border-radius-pill)',
                        color: 'var(--text-main)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      title="Enlarge View"
                    >
                      <Eye size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
