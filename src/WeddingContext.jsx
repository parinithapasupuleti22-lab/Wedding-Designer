import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const WeddingContext = createContext();

export const WeddingProvider = ({ children }) => {
  // Navigation: active page tab
  const [currentPage, setCurrentPage] = useState('home');

  // Dark / Light Mode Toggle
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('wedding_theme_dark');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  // Apply dark mode attribute to document root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('wedding_theme_dark', JSON.stringify(true));
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('wedding_theme_dark', JSON.stringify(false));
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  // Custom Cursor
  const [customCursorEnabled, setCustomCursorEnabled] = useState(true);
  const toggleCustomCursor = () => setCustomCursorEnabled(prev => !prev);

  // Mobile navigation drawer toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setMobileMenuOpen(prev => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Navigation function with smooth scroll to top or anchor
  const navigateTo = (pageId, anchorId = null) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    
    setTimeout(() => {
      if (anchorId) {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 80);
  };

  // Toast Notifications
  const [toasts, setToasts] = useState([]);
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Favorites collection
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('wedding_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = (itemId, itemTitle = 'Item') => {
    setFavorites(prev => {
      let updated;
      if (prev.includes(itemId)) {
        updated = prev.filter(id => id !== itemId);
        showToast(`Removed "${itemTitle}" from moodboard`, 'info');
      } else {
        updated = [...prev, itemId];
        showToast(`Added "${itemTitle}" to your wedding moodboard!`, 'success');
        try {
          confetti({
            particleCount: 25,
            spread: 50,
            origin: { y: 0.8 },
            colors: ['#FF9644', '#FFCE99', '#FFFDF1', '#562F00']
          });
        } catch (e) {
          // graceful fallback
        }
      }
      localStorage.setItem('wedding_favorites', JSON.stringify(updated));
      return updated;
    });
  };

  // Image Lightbox Modal State
  const [lightboxData, setLightboxData] = useState(null);
  const openLightbox = (item) => setLightboxData(item);
  const closeLightbox = () => setLightboxData(null);

  // Interactive Invitation Designer State
  const [invitationConfig, setInvitationConfig] = useState({
    presetId: 'inv-rustic-chalk',
    brideName: 'Anjali',
    groomName: 'Srinu',
    weddingDate: 'Sunday, November 22, 2026',
    weddingTime: '9:45 AM IST (Sumuhurtham)',
    venueName: 'The Royal Amaravati Kalyana Vedika',
    venueLocation: 'MG Road, Vijayawada, Andhra Pradesh, India',
    message: 'Cordially invite your gracious presence with family and friends to celebrate the sacred wedding ceremony of their children.',
    fontFamily: "'Playfair Display', serif",
    motif: 'Temple Mango Leaf Wreath',
    bgColor: '#221D17',
    textColor: '#F4EFE6',
    accentColor: '#FF9644'
  });

  const updateInvitation = (field, val) => {
    setInvitationConfig(prev => ({ ...prev, [field]: val }));
  };

  // Interactive Budget Planner State (in INR ₹)
  const [budgetConfig, setBudgetConfig] = useState({
    totalBudget: 1800000, // ₹18,00,000 (18 Lakhs default)
    guestCount: 350,
    decorTier: 'Gold'
  });

  const updateBudget = (field, val) => {
    setBudgetConfig(prev => ({ ...prev, [field]: val }));
  };

  // Booking Wizard State
  const [bookingCart, setBookingCart] = useState({
    selectedPackage: 'pkg-gold',
    eventType: 'Pelli & Grand Reception',
    eventDate: '2026-11-22',
    guestEstimate: 350,
    preferredVibe: 'Amaravati Royal Heritage',
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    specialNotes: ''
  });

  const updateBookingCart = (field, val) => {
    setBookingCart(prev => ({ ...prev, [field]: val }));
  };

  // User Auth Modal State
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('wedding_user');
      return saved ? JSON.parse(saved) : { isLoggedIn: false, name: '', email: '' };
    } catch {
      return { isLoggedIn: false, name: '', email: '' };
    }
  });

  const [authModal, setAuthModal] = useState({
    isOpen: false,
    mode: 'login' // 'login' | 'signup'
  });

  const openAuth = (mode = 'login') => setAuthModal({ isOpen: true, mode });
  const closeAuth = () => setAuthModal({ isOpen: false, mode: 'login' });

  const loginUser = (name, email) => {
    const newUser = { isLoggedIn: true, name, email };
    setUser(newUser);
    localStorage.setItem('wedding_user', JSON.stringify(newUser));
    closeAuth();
    showToast(`Welcome back, ${name}! Your dream wedding plan is synced.`, 'success');
  };

  const logoutUser = () => {
    setUser({ isLoggedIn: false, name: '', email: '' });
    localStorage.removeItem('wedding_user');
    showToast('You have been logged out safely.', 'info');
  };

  return (
    <WeddingContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        navigateTo,
        darkMode,
        toggleDarkMode,
        customCursorEnabled,
        toggleCustomCursor,
        mobileMenuOpen,
        toggleMobileMenu,
        closeMobileMenu,
        toasts,
        showToast,
        removeToast,
        favorites,
        toggleFavorite,
        lightboxData,
        openLightbox,
        closeLightbox,
        invitationConfig,
        updateInvitation,
        setInvitationConfig,
        budgetConfig,
        updateBudget,
        bookingCart,
        updateBookingCart,
        user,
        authModal,
        openAuth,
        closeAuth,
        loginUser,
        logoutUser
      }}
    >
      {children}
    </WeddingContext.Provider>
  );
};

export const useWedding = () => {
  const context = useContext(WeddingContext);
  if (!context) {
    throw new Error('useWedding must be used within a WeddingProvider');
  }
  return context;
};
