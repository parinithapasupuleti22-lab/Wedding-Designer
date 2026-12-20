import React, { useState } from 'react';
import { 
  Heart, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { BRAND_INFO } from '../data/weddingData';

export const Footer = () => {
  const { navigateTo, showToast } = useWedding();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      showToast('Please enter a valid email address for wedding updates', 'error');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed! Check your inbox for our 2026 Rustic Wedding Lookbook.', 'success');
    setNewsletterEmail('');
  };

  return (
    <footer 
      role="contentinfo"
      style={{
        backgroundColor: 'var(--bg-sidebar)',
        borderTop: '3px solid var(--border-strong)',
        color: 'var(--text-main)',
        paddingTop: '3.5rem',
        paddingBottom: '2rem',
        marginTop: '3rem',
        position: 'relative'
      }}
    >
      {/* Decorative Top Scallop / Honey Accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '6px',
        background: 'linear-gradient(90deg, var(--color-bright-orange), var(--color-peach), var(--color-honey-gold), var(--color-bright-orange))'
      }} />

      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Multi-Column Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          {/* Column 1: About & Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div className="wax-seal" style={{ width: '40px', height: '40px', fontSize: '0.9rem' }}>
                WD
              </div>
              <div>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', color: 'var(--text-heading)' }}>
                  {BRAND_INFO.name}
                </h4>
                <div style={{ fontFamily: 'var(--font-hand)', fontSize: '1.1rem', color: 'var(--color-bright-orange)', fontWeight: 600 }}>
                  ✦ {BRAND_INFO.tagline} ✦
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              {BRAND_INFO.description} Handcrafting memories with soul, warmth, and vintage rustic distinction.
            </p>

            {/* Quick Stat Pill */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 0.85rem',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-rustic)',
              borderRadius: 'var(--border-radius-pill)',
              fontSize: '0.8rem',
              fontWeight: 600
            }}>
              <Sparkles size={14} color="var(--color-bright-orange)" />
              <span>{BRAND_INFO.happyCouples} Celebrations Styled</span>
            </div>
          </div>

          {/* Column 2: Quick Links / Navigation */}
          <div>
            <h4 style={{
              fontSize: '1.05rem',
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-heading)',
              marginBottom: '1rem',
              borderBottom: '2px solid var(--border-accent)',
              display: 'inline-block',
              paddingBottom: '0.2rem'
            }}>
              Curated Sections
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.9rem' }}>
              <li>
                <button 
                  onClick={() => navigateTo('themes')} 
                  style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <ArrowRight size={13} color="var(--color-bright-orange)" />
                  Wedding Themes & Palettes
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('decor')} 
                  style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <ArrowRight size={13} color="var(--color-bright-orange)" />
                  Stage & Mandap Decorations
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('fashion')} 
                  style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <ArrowRight size={13} color="var(--color-bright-orange)" />
                  Bridal & Groom Fashion
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('studio')} 
                  style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <ArrowRight size={13} color="var(--color-bright-orange)" />
                  Digital Invitation Designer
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('studio')} 
                  style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <ArrowRight size={13} color="var(--color-bright-orange)" />
                  Wedding Budget Calculator
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('booking')} 
                  style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <ArrowRight size={13} color="var(--color-bright-orange)" />
                  Packages & Pricing
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Concierge */}
          <div>
            <h4 style={{
              fontSize: '1.05rem',
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-heading)',
              marginBottom: '1rem',
              borderBottom: '2px solid var(--border-accent)',
              display: 'inline-block',
              paddingBottom: '0.2rem'
            }}>
              Concierge Studio
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <MapPin size={17} color="var(--color-bright-orange)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <span>{BRAND_INFO.contact.address}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={16} color="var(--color-bright-orange)" style={{ flexShrink: 0 }} />
                <a href={`tel:${BRAND_INFO.contact.phone}`} style={{ color: 'inherit' }}>
                  {BRAND_INFO.contact.phone}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={16} color="var(--color-bright-orange)" style={{ flexShrink: 0 }} />
                <a href={`mailto:${BRAND_INFO.contact.email}`} style={{ color: 'inherit' }}>
                  {BRAND_INFO.contact.email}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Clock size={16} color="var(--color-bright-orange)" style={{ flexShrink: 0 }} />
                <span>{BRAND_INFO.contact.hours}</span>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter & Social */}
          <div>
            <h4 style={{
              fontSize: '1.05rem',
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-heading)',
              marginBottom: '1rem',
              borderBottom: '2px solid var(--border-accent)',
              display: 'inline-block',
              paddingBottom: '0.2rem'
            }}>
              Rustic Newsletter
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
              Subscribe to receive seasonal color swatches, stage design inspirations, and bridal trend reports.
            </p>

            <form onSubmit={handleSubscribe} style={{ marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your wedding email..."
                  required
                  style={{
                    flex: 1,
                    padding: '0.6rem 0.85rem',
                    borderRadius: 'var(--border-radius-pill)',
                    border: '1px solid var(--border-strong)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-main)',
                    fontSize: '0.85rem',
                    outline: 'none'
                  }}
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="btn-primary"
                  style={{
                    padding: '0.6rem 1rem',
                    borderRadius: 'var(--border-radius-pill)'
                  }}
                >
                  <Send size={15} />
                </button>
              </div>
              {subscribed && (
                <span style={{ fontSize: '0.75rem', color: 'var(--color-burnt-sienna)', marginTop: '0.3rem', display: 'block' }}>
                  ✓ You are on the VIP guestlist!
                </span>
              )}
            </form>

            {/* Social Media Links */}
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                Follow Our Decor Journey
              </div>
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-strong)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-deep-brown)',
                    transition: 'all var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-peach)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-card)'; }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-strong)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-deep-brown)',
                    transition: 'all var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-peach)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-card)'; }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-strong)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-deep-brown)',
                    transition: 'all var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-peach)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-card)'; }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor"></polygon>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Accessibility */}
        <div style={{
          borderTop: '1px dashed var(--border-strong)',
          paddingTop: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.825rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            © {new Date().getFullYear()} {BRAND_INFO.name} — <span style={{ color: 'var(--color-bright-orange)', fontWeight: 600 }}>{BRAND_INFO.tagline}</span>. Handcrafted with love for celebratory souls.
          </div>

          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <span>WCAG 2.1 AA Compliant</span>
            <button onClick={() => navigateTo('about-contact')} style={{ textDecoration: 'underline' }}>Privacy Policy</button>
            <button onClick={() => navigateTo('about-contact')} style={{ textDecoration: 'underline' }}>Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
