import React, { useState } from 'react';
import { Image, Heart, MapPin, Eye, Sparkles, Filter, BookmarkCheck } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { GALLERY_ITEMS } from '../data/weddingData';

export const GalleryPage = () => {
  const { openLightbox, toggleFavorite, favorites, showToast } = useWedding();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [showOnlyMoodboard, setShowOnlyMoodboard] = useState(false);
  const [localLikes, setLocalLikes] = useState({});

  const categories = ['All', 'Decor', 'Attire', 'Catering', 'Stationery', 'Moments'];

  const handleLike = (id, currentLikes, e) => {
    e.stopPropagation();
    setLocalLikes(prev => ({
      ...prev,
      [id]: (prev[id] || currentLikes) + 1
    }));
    toggleFavorite(id, 'Wedding Photo');
  };

  const filteredItems = GALLERY_ITEMS.filter(item => {
    if (showOnlyMoodboard) {
      return favorites.includes(item.id);
    }
    if (selectedFilter === 'All') return true;
    return item.category.toLowerCase() === selectedFilter.toLowerCase();
  });

  return (
    <div className="gallery-page">
      {/* Header */}
      <section className="alternating-section section-compact">
        <div className="section-header">
          <span className="section-tag">Visual Archives</span>
          <h2>Real Weddings Gallery</h2>
          <p>
            Explore actual ceremonies brought to life by the Wedding Designer App &amp; New Decor artisans.
          </p>
        </div>

        {/* Filter Controls & Moodboard Toggle */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '2.5rem',
          backgroundColor: 'var(--bg-card-subtle)',
          padding: '0.85rem 1.25rem',
          borderRadius: 'var(--border-radius-pill)',
          border: '1px solid var(--border-strong)'
        }}>
          {/* Category Tabs */}
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { setSelectedFilter(cat); setShowOnlyMoodboard(false); }}
                style={{
                  padding: '0.4rem 1rem',
                  borderRadius: 'var(--border-radius-pill)',
                  backgroundColor: (!showOnlyMoodboard && selectedFilter === cat) ? 'var(--color-bright-orange)' : 'transparent',
                  color: (!showOnlyMoodboard && selectedFilter === cat) ? '#FFFFFF' : 'var(--text-main)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  border: 'none',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Toggle "My Saved Moodboard" */}
          <button
            onClick={() => setShowOnlyMoodboard(!showOnlyMoodboard)}
            style={{
              padding: '0.45rem 1.1rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: showOnlyMoodboard ? 'var(--color-peach)' : 'var(--bg-card)',
              color: 'var(--color-deep-brown)',
              border: '1px solid var(--border-strong)',
              fontSize: '0.85rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: 'var(--shadow-warm-sm)'
            }}
          >
            <BookmarkCheck size={16} color="var(--color-bright-orange)" />
            <span>{showOnlyMoodboard ? 'Showing Saved Moodboard' : `View My Saved (${favorites.length})`}</span>
          </button>
        </div>

        {/* Gallery Masonry / Grid */}
        {filteredItems.length === 0 ? (
          <div className="chalkboard-box" style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
            <Heart size={36} color="var(--color-bright-orange)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ color: '#FFFDF1', marginBottom: '0.5rem' }}>No Items In This View</h3>
            <p style={{ color: 'var(--color-chalk-peach)', fontSize: '0.95rem' }}>
              {showOnlyMoodboard
                ? 'You haven\'t saved any photos to your moodboard yet. Click the heart icon on any photo to pin it here!'
                : 'No wedding photos match the selected filter.'}
            </p>
            {showOnlyMoodboard && (
              <button
                onClick={() => setShowOnlyMoodboard(false)}
                className="btn-primary"
                style={{ marginTop: '1rem', padding: '0.6rem 1.5rem' }}
              >
                Browse All Wedding Photos
              </button>
            )}
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {filteredItems.map(item => {
              const isSaved = favorites.includes(item.id);
              const likesCount = localLikes[item.id] || item.likes;

              return (
                <div
                  key={item.id}
                  className="rustic-frame interactive-card"
                  onClick={() => openLightbox(item)}
                  style={{
                    padding: '0.65rem',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  <div style={{
                    position: 'relative',
                    height: '270px',
                    borderRadius: 'var(--border-radius-sm)',
                    overflow: 'hidden',
                    marginBottom: '0.85rem'
                  }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                    />

                    {/* Category Tag */}
                    <div style={{
                      position: 'absolute',
                      top: '0.6rem',
                      left: '0.6rem',
                      backgroundColor: 'rgba(30, 27, 24, 0.85)',
                      color: 'var(--color-peach)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--border-radius-pill)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      backdropFilter: 'blur(4px)'
                    }}>
                      {item.category}
                    </div>

                    {/* Heart Like / Favorite Button */}
                    <button
                      onClick={(e) => handleLike(item.id, item.likes, e)}
                      aria-label="Favorite image"
                      style={{
                        position: 'absolute',
                        top: '0.6rem',
                        right: '0.6rem',
                        backgroundColor: 'rgba(255, 253, 241, 0.95)',
                        border: '1px solid var(--border-strong)',
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isSaved ? 'var(--color-bright-orange)' : 'var(--color-deep-brown)',
                        boxShadow: 'var(--shadow-warm-sm)'
                      }}
                    >
                      <Heart size={18} fill={isSaved ? 'var(--color-bright-orange)' : 'none'} />
                    </button>
                  </div>

                  {/* Card Caption Info */}
                  <div style={{ padding: '0.25rem 0.5rem 0.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                      <span className="chalk-script" style={{ fontSize: '1.15rem', color: 'var(--color-burnt-sienna)', fontWeight: 600 }}>
                        {item.couple}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Heart size={12} fill="var(--color-bright-orange)" color="var(--color-bright-orange)" />
                        {likesCount} likes
                      </span>
                    </div>

                    <h4 style={{ fontSize: '1.15rem', color: 'var(--text-heading)', marginBottom: '0.35rem' }}>
                      {item.title}
                    </h4>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 'auto' }}>
                      <MapPin size={13} color="var(--color-bright-orange)" />
                      <span>{item.location}</span>
                    </div>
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
