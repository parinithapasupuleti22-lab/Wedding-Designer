import React from 'react';
import { Menu, Heart, Sparkles, Sun, Moon, Calendar } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { BRAND_INFO } from '../data/weddingData';

export const HeaderBar = () => {
  const { 
    toggleMobileMenu, 
    navigateTo, 
    favorites, 
    darkMode, 
    toggleDarkMode 
  } = useWedding();

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 900,
        backgroundColor: 'var(--bg-app)',
        borderBottom: '1px solid var(--border-rustic)',
        backdropFilter: 'blur(8px)',
        padding: '0.75rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background-color var(--transition-normal)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Hamburger Mobile Toggle */}
        <button
          onClick={toggleMobileMenu}
          aria-label="Open Navigation Menu"
          style={{
            padding: '0.5rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--border-radius-sm)',
            color: 'var(--text-heading)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-warm-sm)'
          }}
          className="header-menu-btn"
        >
          <Menu size={22} />
        </button>

        {/* Brand Tag for Mobile / Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: '1.1rem',
            color: 'var(--text-heading)'
          }}>
            {BRAND_INFO.name}
          </span>
          <span style={{
            display: 'inline-block',
            backgroundColor: 'var(--color-peach)',
            color: 'var(--color-deep-brown)',
            fontSize: '0.75rem',
            fontWeight: 700,
            padding: '0.15rem 0.6rem',
            borderRadius: 'var(--border-radius-pill)',
            border: '1px solid var(--border-strong)'
          }}>
            {BRAND_INFO.tagline}
          </span>
        </div>
      </div>

      {/* Right Quick Action Shortcuts */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* Quick Dark Mode toggle for tablet/desktop */}
        <button
          onClick={toggleDarkMode}
          aria-label="Toggle Dark Mode"
          style={{
            padding: '0.45rem',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-rustic)',
            color: 'var(--text-heading)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? <Sun size={18} color="#FF9644" /> : <Moon size={18} color="#562F00" />}
        </button>

        {/* Quick Moodboard Link */}
        <button
          onClick={() => navigateTo('gallery')}
          aria-label="View Saved Moodboard"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.45rem 0.85rem',
            borderRadius: 'var(--border-radius-pill)',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-rustic)',
            color: 'var(--text-main)',
            fontSize: '0.85rem',
            fontWeight: 600
          }}
        >
          <Heart size={16} fill={favorites.length > 0 ? "var(--color-bright-orange)" : "none"} color="var(--color-bright-orange)" />
          <span>{favorites.length}</span>
        </button>

        {/* "Book Decor" CTA Button */}
        <button
          onClick={() => navigateTo('booking')}
          className="btn-primary"
          style={{
            padding: '0.45rem 1.1rem',
            fontSize: '0.85rem'
          }}
        >
          <Calendar size={15} />
          <span className="book-btn-text">Book Designer</span>
        </button>
      </div>

      <style>{`
        @media (min-width: 1025px) {
          .header-menu-btn {
            display: none !important;
          }
        }
        @media (max-width: 600px) {
          .book-btn-text {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};
