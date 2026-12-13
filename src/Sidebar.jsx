import React from 'react';
import { 
  Home, 
  Palette, 
  Sparkles, 
  Crown, 
  PenTool, 
  Camera, 
  Image, 
  CalendarCheck, 
  Info, 
  Sun, 
  Moon, 
  Heart, 
  User, 
  LogOut, 
  X,
  Compass
} from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { BRAND_INFO } from '../data/weddingData';

export const Sidebar = () => {
  const { 
    currentPage, 
    navigateTo, 
    darkMode, 
    toggleDarkMode, 
    mobileMenuOpen, 
    closeMobileMenu,
    favorites,
    user,
    openAuth,
    logoutUser
  } = useWedding();

  const navigationItems = [
    { id: 'home', label: 'Home & Trends', icon: Home, badge: 'Hot' },
    { id: 'themes', label: 'Wedding Themes', icon: Palette },
    { id: 'decor', label: 'Stages & Venues', icon: Sparkles },
    { id: 'fashion', label: 'Bridal & Groom', icon: Crown },
    { id: 'studio', label: 'Invite & Budget', icon: PenTool, badge: 'Tools' },
    { id: 'experiences', label: 'Photo & Catering', icon: Camera },
    { id: 'gallery', label: 'Real Weddings', icon: Image },
    { id: 'booking', label: 'Packages & Booking', icon: CalendarCheck, badge: 'Reserve' },
    { id: 'about-contact', label: 'About & Contact', icon: Info }
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileMenuOpen && (
        <div 
          onClick={closeMobileMenu}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(3px)',
            zIndex: 998,
            transition: 'opacity 0.3s ease'
          }}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar Main Navigation */}
      <aside 
        id="app-left-sidebar"
        aria-label="Main Navigation"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          width: 'var(--sidebar-width)',
          backgroundColor: 'var(--bg-sidebar)',
          borderRight: '2px solid var(--border-rustic)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 999,
          transform: mobileMenuOpen ? 'translateX(0)' : undefined,
          transition: 'transform var(--transition-normal), background-color var(--transition-normal)',
          boxShadow: 'var(--shadow-warm-md)',
          overflowY: 'auto'
        }}
        className={mobileMenuOpen ? 'sidebar-mobile-open' : 'sidebar-desktop'}
      >
        {/* Brand Header */}
        <div style={{
          padding: '1.4rem 1.25rem 1rem',
          borderBottom: '1px solid var(--border-rustic)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative'
        }}>
          <div 
            onClick={() => navigateTo('home')} 
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
          >
            {/* Wax Seal Logo */}
            <div className="wax-seal" title="Wedding Designer App - Signature Seal">
              WD
            </div>
            <div>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1.05rem',
                color: 'var(--text-heading)',
                letterSpacing: '0.02em',
                lineHeight: 1.15
              }}>
                {BRAND_INFO.name}
              </div>
              <div style={{
                fontFamily: 'var(--font-hand)',
                fontSize: '1.1rem',
                color: 'var(--color-bright-orange)',
                fontWeight: 600,
                lineHeight: 1
              }}>
                ✦ {BRAND_INFO.tagline} ✦
              </div>
            </div>
          </div>

          {/* Mobile Close Button */}
          <button 
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="mobile-close-btn"
            style={{
              display: 'none',
              padding: '0.4rem',
              color: 'var(--text-heading)',
              borderRadius: 'var(--border-radius-sm)',
              border: '1px solid var(--border-rustic)'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Rustic Chalkboard Quote Banner */}
        <div style={{
          margin: '0.85rem 1rem 0.4rem',
          padding: '0.65rem 0.85rem',
          backgroundColor: 'var(--color-chalkboard)',
          borderRadius: 'var(--border-radius-sm)',
          border: '1px dashed var(--color-bright-orange)',
          color: 'var(--color-chalk-white)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.15rem' }}>
            <Compass size={14} color="var(--color-bright-orange)" />
            <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-peach)' }}>
              Rustic Decor Suite
            </span>
          </div>
          <p className="chalk-script" style={{ fontSize: '0.95rem', color: 'var(--color-chalk-peach)', margin: 0 }}>
            "Handcrafted moments, timeless love."
          </p>
        </div>

        {/* Navigation Links */}
        <nav style={{ flex: 1, padding: '0.75rem 0.85rem' }} aria-label="Wedding Pages">
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {navigationItems.map(item => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => navigateTo(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.65rem 0.9rem',
                      borderRadius: 'var(--border-radius-md)',
                      backgroundColor: isActive ? 'var(--color-peach)' : 'transparent',
                      color: isActive ? 'var(--color-deep-brown)' : 'var(--text-main)',
                      fontWeight: isActive ? 700 : 500,
                      fontSize: '0.925rem',
                      border: isActive ? '1px solid var(--color-bright-orange)' : '1px solid transparent',
                      boxShadow: isActive ? 'var(--shadow-warm-sm)' : 'none',
                      transition: 'all var(--transition-fast)',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.backgroundColor = 'var(--bg-card-subtle)';
                        e.currentTarget.style.color = 'var(--color-burnt-sienna)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = 'var(--text-main)';
                      }
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <Icon 
                        size={18} 
                        color={isActive ? 'var(--color-deep-brown)' : 'var(--color-bright-orange)'} 
                      />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        padding: '0.15rem 0.45rem',
                        borderRadius: 'var(--border-radius-pill)',
                        backgroundColor: isActive ? 'var(--color-bright-orange)' : 'var(--color-peach)',
                        color: isActive ? '#FFFFFF' : 'var(--color-deep-brown)',
                        border: '1px solid var(--border-strong)'
                      }}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Moodboard / Favorites Quick Counter */}
        <div style={{
          padding: '0.85rem 1rem',
          margin: '0 0.85rem 0.85rem',
          backgroundColor: 'var(--bg-card)',
          borderRadius: 'var(--border-radius-md)',
          border: '1px solid var(--border-rustic)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Heart size={16} fill="var(--color-bright-orange)" color="var(--color-bright-orange)" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Moodboard</span>
          </div>
          <span style={{
            fontSize: '0.8rem',
            fontWeight: 700,
            padding: '0.15rem 0.55rem',
            borderRadius: 'var(--border-radius-pill)',
            backgroundColor: 'var(--color-peach)',
            color: 'var(--color-deep-brown)'
          }}>
            {favorites.length} saved
          </span>
        </div>

        {/* Sidebar Footer Controls: Theme Toggle & User Auth */}
        <div style={{
          padding: '1rem',
          borderTop: '1px solid var(--border-rustic)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem'
        }}>
          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.55rem 0.85rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: 'var(--bg-card-subtle)',
              border: '1px solid var(--border-rustic)',
              color: 'var(--text-main)',
              fontSize: '0.85rem',
              fontWeight: 600,
              transition: 'background-color var(--transition-fast)'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {darkMode ? <Sun size={16} color="#FF9644" /> : <Moon size={16} color="#562F00" />}
              <span>{darkMode ? 'Vintage Sun (Light)' : 'Espresso Night (Dark)'}</span>
            </span>
            <span style={{
              fontSize: '0.725rem',
              padding: '0.1rem 0.4rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: darkMode ? '#3A281A' : '#FFE8D1',
              color: 'var(--color-bright-orange)',
              fontWeight: 700
            }}>
              {darkMode ? 'DARK' : 'LIGHT'}
            </span>
          </button>

          {/* User Profile / Login status */}
          {user.isLoggedIn ? (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.45rem 0.75rem',
              borderRadius: 'var(--border-radius-md)',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-rustic)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden' }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-bright-orange)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: 700
                }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, lineHeight: 1.2 }}>{user.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Wedding Planner</div>
                </div>
              </div>
              <button 
                onClick={logoutUser} 
                title="Log Out"
                style={{ color: 'var(--text-muted)', padding: '0.2rem' }}
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => openAuth('login')}
              className="btn-primary"
              style={{
                width: '100%',
                padding: '0.55rem',
                fontSize: '0.875rem'
              }}
            >
              <User size={16} />
              <span>Login / Sign Up</span>
            </button>
          )}
        </div>
      </aside>

      <style>{`
        @media (max-width: 1024px) {
          .sidebar-desktop {
            transform: translateX(-100%);
          }
          .sidebar-mobile-open {
            transform: translateX(0) !important;
          }
          .mobile-close-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
};
