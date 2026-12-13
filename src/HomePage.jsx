import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Heart, 
  Calendar, 
  CheckCircle2, 
  Palette, 
  Compass, 
  Users, 
  Award, 
  Layers, 
  Star,
  Quote
} from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { BRAND_INFO, FEATURED_TRENDS, WEDDING_THEMES } from '../data/weddingData';

export const HomePage = () => {
  const { navigateTo, openLightbox, toggleFavorite, favorites } = useWedding();

  // Interactive Recommendation Quiz State
  const [quizState, setQuizState] = useState({
    guestSize: 'medium', // intimate, medium, grand
    vibe: 'rustic', // rustic, royal, modern, boho
    season: 'autumn'
  });

  const [quizResult, setQuizResult] = useState(null);

  const handleQuizSubmit = (e) => {
    e.preventDefault();
    let themeMatch = WEDDING_THEMES.find(t => t.category.toLowerCase().includes(quizState.vibe)) || WEDDING_THEMES[1];
    let estimatedCost = quizState.guestSize === 'intimate' ? '₹8,00,000 – ₹14,00,000' : quizState.guestSize === 'medium' ? '₹15,00,000 – ₹28,00,000' : '₹35,00,000+';

    setQuizResult({
      theme: themeMatch,
      cost: estimatedCost,
      palette: themeMatch.palette
    });
  };

  return (
    <div className="home-page">
      {/* 1. HERO SECTION: Vintage Rustic Warmth & Parallax Feel */}
      <section 
        className="hero-section"
        style={{
          position: 'relative',
          padding: '4rem 1.5rem 3.5rem',
          backgroundImage: 'linear-gradient(rgba(24, 18, 12, 0.68), rgba(24, 18, 12, 0.85)), url(https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed', // Parallax scrolling effect
          color: '#FFFDF1',
          borderRadius: '0 0 var(--border-radius-lg) var(--border-radius-lg)',
          boxShadow: 'var(--shadow-warm-lg)',
          overflow: 'hidden'
        }}
      >
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
          {/* Tagline Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1.25rem',
            backgroundColor: 'rgba(255, 150, 68, 0.25)',
            border: '1px solid var(--color-bright-orange)',
            borderRadius: 'var(--border-radius-pill)',
            marginBottom: '1.25rem',
            backdropFilter: 'blur(4px)'
          }}>
            <Sparkles size={16} color="var(--color-peach)" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-peach)' }}>
              {BRAND_INFO.tagline} • Crafted Celebrations
            </span>
          </div>

          {/* Hero Heading */}
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.3rem, 5vw, 3.8rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: '1.25rem',
            color: '#FFFDF1',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.6)'
          }}>
            Design Your Dream wedding with <span style={{ color: 'var(--color-bright-orange)', fontStyle: 'italic' }}>Rustic Elegance</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: '#F4EFE6',
            maxWidth: '750px',
            margin: '0 auto 2rem',
            lineHeight: 1.6,
            fontWeight: 400
          }}>
            Explore bespoke stage designs, handcrafted floral mandaps, bridal couture, digital stationery, and intelligent budget planning in one seamless app.
          </p>

          {/* Hero CTAs */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigateTo('themes')}
              className="btn-primary"
              style={{ padding: '0.85rem 2rem', fontSize: '1.05rem' }}
            >
              <Palette size={18} />
              <span>Explore Wedding Themes</span>
            </button>
            <button
              onClick={() => navigateTo('booking')}
              className="btn-chalk"
              style={{ padding: '0.85rem 1.8rem', fontSize: '1.15rem' }}
            >
              <Calendar size={18} />
              <span>Book Wedding Designer</span>
            </button>
          </div>

          {/* Social Proof Stats Banner */}
          <div style={{
            marginTop: '3.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '1.25rem',
            padding: '1.25rem',
            backgroundColor: 'rgba(30, 27, 24, 0.75)',
            backdropFilter: 'blur(8px)',
            borderRadius: 'var(--border-radius-md)',
            border: '1px dashed rgba(255, 206, 153, 0.4)'
          }}>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-bright-orange)' }}>
                {BRAND_INFO.happyCouples}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#E0C8B1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Weddings Planned
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-bright-orange)' }}>
                {BRAND_INFO.curatedVendors}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#E0C8B1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Handcrafted Vendors
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-bright-orange)' }}>
                {BRAND_INFO.satisfactionRate}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#E0C8B1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Couple Approval Rate
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-bright-orange)' }}>
                16
              </div>
              <div style={{ fontSize: '0.8rem', color: '#E0C8B1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Design Modules
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE RECOMMENDATION FINDER: "Find Your Wedding Vibe" */}
      <section className="alternating-section section-compact">
        <div className="chalkboard-box" style={{ padding: '2rem 1.75rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <span className="chalk-script" style={{ fontSize: '1.5rem', color: 'var(--color-bright-orange)' }}>
              ✦ Instant Recommendation Engine ✦
            </span>
            <h2 style={{ color: 'var(--color-chalk-white)', fontSize: '1.85rem', marginTop: '0.25rem' }}>
              Discover Your Personalized Aesthetic
            </h2>
            <p style={{ color: 'var(--color-chalk-peach)', fontSize: '0.95rem' }}>
              Select your wedding profile to receive tailored theme advice, color palette, and estimated decor scale.
            </p>
          </div>

          <form onSubmit={handleQuizSubmit} style={{ maxWidth: '850px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
              {/* Guest Count Selector */}
              <div>
                <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Guest Capacity
                </label>
                <select
                  value={quizState.guestSize}
                  onChange={(e) => setQuizState({ ...quizState, guestSize: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.7rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid var(--border-chalk)',
                    borderRadius: 'var(--border-radius-sm)',
                    color: 'var(--color-chalk-white)',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="intimate" style={{ color: '#000' }}>Intimate (50 – 100 Guests)</option>
                  <option value="medium" style={{ color: '#000' }}>Celebration (100 – 250 Guests)</option>
                  <option value="grand" style={{ color: '#000' }}>Grand Royal (250 – 600+ Guests)</option>
                </select>
              </div>

              {/* Vibe Selector */}
              <div>
                <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Desired Aesthetic
                </label>
                <select
                  value={quizState.vibe}
                  onChange={(e) => setQuizState({ ...quizState, vibe: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.7rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid var(--border-chalk)',
                    borderRadius: 'var(--border-radius-sm)',
                    color: 'var(--color-chalk-white)',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="rustic" style={{ color: '#000' }}>Honey Rustic Wood (Signature)</option>
                  <option value="traditional" style={{ color: '#000' }}>Royal Heritage Mandap</option>
                  <option value="modern" style={{ color: '#000' }}>Modern Botanical Chic</option>
                  <option value="boho" style={{ color: '#000' }}>Sunset Meadow Bohemian</option>
                </select>
              </div>

              {/* Season */}
              <div>
                <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Target Season
                </label>
                <select
                  value={quizState.season}
                  onChange={(e) => setQuizState({ ...quizState, season: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.7rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid var(--border-chalk)',
                    borderRadius: 'var(--border-radius-sm)',
                    color: 'var(--color-chalk-white)',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="autumn" style={{ color: '#000' }}>Autumn (Warm Gold & Terracotta)</option>
                  <option value="winter" style={{ color: '#000' }}>Winter (Velvet & Candlelight)</option>
                  <option value="spring" style={{ color: '#000' }}>Spring (Fresh Florals & Pastels)</option>
                  <option value="summer" style={{ color: '#000' }}>Summer (Sunset & Barefoot Beach)</option>
                </select>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <button type="submit" className="btn-primary" style={{ padding: '0.75rem 2.2rem' }}>
                <Sparkles size={16} />
                <span>Generate Tailored Recommendation</span>
              </button>
            </div>
          </form>

          {/* Quiz Result Box */}
          {quizResult && (
            <div style={{
              marginTop: '1.75rem',
              padding: '1.25rem',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '2px solid var(--color-bright-orange)',
              borderRadius: 'var(--border-radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              animation: 'fadeIn 0.3s ease'
            }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-peach)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Recommendation Match
                </div>
                <h4 style={{ color: '#FFFDF1', fontSize: '1.3rem', margin: '0.2rem 0' }}>
                  {quizResult.theme.title}
                </h4>
                <p style={{ color: 'var(--color-chalk-peach)', fontSize: '0.875rem', margin: 0 }}>
                  Estimated Decor Investment: <strong>{quizResult.cost}</strong> • Recommended for: {quizResult.theme.vibe}
                </p>
                {/* Live Swatches */}
                <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.6rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-chalk-white)' }}>Curated Palette:</span>
                  {quizResult.palette.map((color, i) => (
                    <span
                      key={i}
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        backgroundColor: color,
                        border: '1px solid #FFF',
                        display: 'inline-block'
                      }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigateTo('themes')}
                className="btn-primary"
                style={{ padding: '0.6rem 1.4rem', fontSize: '0.9rem' }}
              >
                <span>View Full Theme Specs</span>
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. FEATURED WEDDING DESIGNS & LATEST 2026 TRENDS (Alternating Left-Right Layout) */}
      <section className="alternating-section">
        <div className="section-header">
          <span className="section-tag">2026 Trend Spotlight</span>
          <h2>Handcrafted Decor & Architecture</h2>
          <p>Explore the breakthrough aesthetic movements redefining contemporary rustic celebrations.</p>
        </div>

        {FEATURED_TRENDS.map((trend, index) => {
          const isReverse = index % 2 !== 0;

          return (
            <div 
              key={trend.id} 
              className={`alternate-row ${isReverse ? 'reverse' : ''}`}
            >
              {/* Image Side with Rustic Frame */}
              <div className="rustic-frame interactive-card" style={{ padding: '0.75rem' }}>
                <div style={{
                  position: 'relative',
                  borderRadius: 'var(--border-radius-sm)',
                  overflow: 'hidden',
                  aspectRatio: '16/10'
                }}>
                  <img
                    src={trend.image}
                    alt={trend.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '0.75rem',
                    left: '0.75rem',
                    backgroundColor: 'var(--color-bright-orange)',
                    color: '#FFF',
                    padding: '0.25rem 0.75rem',
                    borderRadius: 'var(--border-radius-pill)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase'
                  }}>
                    {trend.badge}
                  </div>

                  {/* Heart Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(trend.id, trend.title)}
                    aria-label="Save to favorites"
                    style={{
                      position: 'absolute',
                      top: '0.75rem',
                      right: '0.75rem',
                      backgroundColor: 'rgba(255, 253, 241, 0.9)',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: favorites.includes(trend.id) ? 'var(--color-bright-orange)' : 'var(--color-deep-brown)',
                      boxShadow: 'var(--shadow-warm-sm)'
                    }}
                  >
                    <Heart size={18} fill={favorites.includes(trend.id) ? 'var(--color-bright-orange)' : 'none'} />
                  </button>
                </div>
              </div>

              {/* Text Side */}
              <div style={{ padding: '0.5rem' }}>
                <div className="rustic-badge" style={{ marginBottom: '0.6rem' }}>
                  {trend.category}
                </div>
                <h3 style={{ fontSize: '1.85rem', marginBottom: '0.85rem', color: 'var(--text-heading)' }}>
                  {trend.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  {trend.description}
                </p>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => openLightbox({ title: trend.title, category: trend.category, image: trend.image, id: trend.id })}
                    className="btn-secondary"
                    style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}
                  >
                    <span>View High-Res Photo</span>
                  </button>
                  <button
                    onClick={() => navigateTo('decor')}
                    className="btn-primary"
                    style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}
                  >
                    <span>Stage Specs & Booking</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 4. WHY COUPLES CHOOSE WEDDING DESIGNER APP ("New Decor") */}
      <section className="alternating-section section-compact" style={{ backgroundColor: 'var(--bg-card-subtle)', borderRadius: 'var(--border-radius-lg)', margin: '2rem auto' }}>
        <div className="section-header">
          <span className="section-tag">All-In-One Planning Hub</span>
          <h2>Everything You Need Under One Canopy</h2>
          <p>Organize, visualize, and budget your celebration without bouncing across multiple chaotic apps.</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
          padding: '0 1rem 1rem'
        }}>
          <div className="rustic-frame" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
            <div className="wax-seal" style={{ margin: '0 auto 1.25rem' }}>
              🎨
            </div>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Themes & Stage Mandaps</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
              Choose from traditional brass mandaps, vintage barn pergolas, and fairy light avenues designed by certified artisans.
            </p>
          </div>

          <div className="rustic-frame" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
            <div className="wax-seal" style={{ margin: '0 auto 1.25rem' }}>
              💌
            </div>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Digital Invitation Studio</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
              Customize typography, chalkboard textures, florals, and dates. Download print-ready cards or share instantly.
            </p>
          </div>

          <div className="rustic-frame" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
            <div className="wax-seal" style={{ margin: '0 auto 1.25rem' }}>
              💰
            </div>
            <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Dynamic Budget Planner</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
              Live calculators that prevent surprise expenses, breakdown costs across decor, catering, and attire automatically.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
