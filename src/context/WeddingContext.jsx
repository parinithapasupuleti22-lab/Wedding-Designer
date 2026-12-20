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
  const emptySelectedSections = {
    stage: [],
    venue: [],
    floral: [],
    bridal: [],
    groom: [],
    photography: [],
    catering: []
  };

  const [bookingCart, setBookingCart] = useState({
    selectedPackage: 'pkg-gold',
    eventType: 'Pelli & Grand Reception',
    eventDate: '2026-11-22',
    guestEstimate: 350,
    preferredVibe: 'Amaravati Royal Heritage',
    selectedSections: emptySelectedSections,
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    specialNotes: ''
  });

  const updateBookingCart = (field, val) => {
    setBookingCart(prev => ({ ...prev, [field]: val }));
  };

  const toggleBookingSectionItem = (sectionKey, itemTitle) => {
    setBookingCart(prev => {
      const currentSections = prev.selectedSections || emptySelectedSections;
      const list = currentSections[sectionKey] || [];
      const updatedList = list.includes(itemTitle)
        ? list.filter(item => item !== itemTitle)
        : [...list, itemTitle];
      return {
        ...prev,
        selectedSections: {
          ...currentSections,
          [sectionKey]: updatedList
        }
      };
    });
  };

  // Customer Wedding Orders & Email Dispatch Log (persisted in localStorage)
  const INITIAL_SAMPLE_ORDERS = [
    {
      id: 'WD-1001',
      packageId: 'pkg-gold',
      packageName: 'Gold Royal Signature',
      packagePrice: '₹6,50,000',
      eventType: 'Pelli & Grand Reception',
      eventDate: '2026-12-14',
      guestEstimate: 420,
      preferredVibe: 'Amaravati Royal Heritage',
      selectedSections: {
        stage: ['Terracotta Lotus Kalyana Mandapam'],
        venue: ['Amaravati Grand Ballroom & Royal Mandapam, Vijayawada'],
        floral: ['Heirloom Marigold & Madurai Jasmine Jaimalas'],
        bridal: ['Heirloom Dharmavaram & Kanjeevaram Gold Silk Saree'],
        groom: ['Royal Heritage Pelli Turban, Kalgi & Zari Stole'],
        photography: ['Warm Candid Andhra Wedding Storytelling'],
        catering: ['Authentic Andhra Vindu Bhojanam & Royal Thali']
      },
      clientName: 'Keerthi & Praveen Reddy',
      clientEmail: 'keerthi.praveen@gmail.com',
      clientPhone: '+91 98481 22410',
      specialNotes: 'Morning Sumuhurtham at 9:15 AM in Vijayawada.',
      status: 'pending',
      availability: 'unchecked',
      adminNote: '',
      createdAt: '2026-11-28T10:30:00.000Z'
    },
    {
      id: 'WD-1002',
      packageId: 'pkg-platinum',
      packageName: 'Platinum Celestial Grandeur',
      packagePrice: '₹14,50,000',
      eventType: 'Vizag Beachside Sunset Vows',
      eventDate: '2026-12-20',
      guestEstimate: 600,
      preferredVibe: 'Vizag Bay Sunset Shore',
      selectedSections: {
        stage: ['Rustic Teak Pelli Pandiri with Natural Greens'],
        venue: ['Rushikonda Cove & Varun Bay Oceanfront, Visakhapatnam'],
        floral: ['Traditional Toranam & Moon-Gate Welcome Arch'],
        bridal: ['Saffron Rust Zardozi Wedding Lehenga'],
        groom: ['Raw Silk & Linen Kurta Tuxedo Ensemble'],
        photography: ['Aerial 4K Drone & Cinematic Teaser'],
        catering: ['South-Indian Fusion & Live Tawa Counters']
      },
      clientName: 'Sahithi & Karthik Varma',
      clientEmail: 'sahithi.karthik@outlook.com',
      clientPhone: '+91 99120 77832',
      specialNotes: 'Beach sunset mandapam setup near Rushikonda Cove.',
      status: 'confirmed',
      availability: 'available',
      adminNote: 'Vizag coastal crew & driftwood mandapam confirmed available.',
      createdAt: '2026-11-26T14:15:00.000Z',
      decidedAt: '2026-11-27T09:00:00.000Z'
    }
  ];

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('wedding_orders');
      if (saved) return JSON.parse(saved);
      localStorage.setItem('wedding_orders', JSON.stringify(INITIAL_SAMPLE_ORDERS));
      return INITIAL_SAMPLE_ORDERS;
    } catch {
      return INITIAL_SAMPLE_ORDERS;
    }
  });

  const [sentEmails, setSentEmails] = useState(() => {
    try {
      const saved = localStorage.getItem('wedding_sent_emails');
      if (saved) return JSON.parse(saved);
      const initialEmails = [
        {
          id: 'MAIL-1001',
          orderId: 'WD-1001',
          to: 'keerthi.praveen@gmail.com',
          subject: 'Order Received — Wedding Designer App',
          message: 'You ordered successfully! Your wedding order #WD-1001 for 2026-12-14 has been received and is awaiting availability review.',
          type: 'order_placed',
          sentAt: '2026-11-28T10:30:05.000Z'
        },
        {
          id: 'MAIL-1002',
          orderId: 'WD-1002',
          to: 'sahithi.karthik@outlook.com',
          subject: 'Wedding Order Confirmed — Wedding Designer App',
          message: 'Your order is confirmed! Your wedding celebration (#WD-1002) on 2026-12-20 is available and locked in with our New Decor team.',
          type: 'confirmed',
          sentAt: '2026-11-27T09:00:00.000Z'
        }
      ];
      localStorage.setItem('wedding_sent_emails', JSON.stringify(initialEmails));
      return initialEmails;
    } catch {
      return [];
    }
  });

  const submitCustomerOrder = (pkgData) => {
    const orderId = `WD-${1000 + orders.length + 1}`;
    const now = new Date().toISOString();

    const newOrder = {
      id: orderId,
      packageId: bookingCart.selectedPackage,
      packageName: pkgData?.name || 'Custom Package',
      packagePrice: pkgData?.price || 'Custom Quote',
      eventType: bookingCart.eventType,
      eventDate: bookingCart.eventDate,
      guestEstimate: Number(bookingCart.guestEstimate) || 200,
      preferredVibe: bookingCart.preferredVibe,
      selectedSections: bookingCart.selectedSections || emptySelectedSections,
      clientName: bookingCart.clientName.trim(),
      clientEmail: bookingCart.clientEmail.trim(),
      clientPhone: bookingCart.clientPhone.trim(),
      specialNotes: bookingCart.specialNotes.trim(),
      status: 'pending',
      availability: 'unchecked',
      adminNote: '',
      createdAt: now
    };

    const confirmationEmail = {
      id: `MAIL-${Date.now()}`,
      orderId,
      to: newOrder.clientEmail,
      subject: `Order Confirmation (${orderId}) — Wedding Designer App`,
      message: `You ordered successfully! Thank you ${newOrder.clientName}. Your wedding order (${orderId}) for ${newOrder.eventDate} (${newOrder.packageName}) has been submitted to our admin team for availability confirmation.`,
      type: 'order_placed',
      sentAt: now
    };

    setOrders(prev => {
      const updated = [newOrder, ...prev];
      try { localStorage.setItem('wedding_orders', JSON.stringify(updated)); } catch {}
      return updated;
    });

    setSentEmails(prev => {
      const updated = [confirmationEmail, ...prev];
      try { localStorage.setItem('wedding_sent_emails', JSON.stringify(updated)); } catch {}
      return updated;
    });

    return { order: newOrder, email: confirmationEmail };
  };

  // Fixed-password Admin Authentication & Order Decision
  const ADMIN_FIXED_PASSWORD = 'NewDecor@2026';

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem('wedding_admin_auth') === 'true';
    } catch {
      return false;
    }
  });

  const adminLogin = (passwordInput) => {
    if (passwordInput === ADMIN_FIXED_PASSWORD) {
      setIsAdminAuthenticated(true);
      try { sessionStorage.setItem('wedding_admin_auth', 'true'); } catch {}
      showToast('Admin login successful! Welcome to the Order Management Dashboard.', 'success');
      return true;
    }
    showToast('Invalid admin password. Please try again.', 'error');
    return false;
  };

  const adminLogout = () => {
    setIsAdminAuthenticated(false);
    try { sessionStorage.removeItem('wedding_admin_auth'); } catch {}
    showToast('Logged out from Admin Dashboard.', 'info');
  };

  const processOrderDecision = (orderId, decision, adminNote = '') => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (!targetOrder) return null;

    const isConfirmed = decision === 'confirmed';
    const now = new Date().toISOString();

    const updatedOrders = orders.map(order =>
      order.id === orderId
        ? {
            ...order,
            status: isConfirmed ? 'confirmed' : 'rejected',
            availability: isConfirmed ? 'available' : 'unavailable',
            adminNote: adminNote.trim() || (isConfirmed
              ? 'All requested wedding sections and date slot are available.'
              : 'Requested wedding date or selected mandapam/vendor slot is currently unavailable.'),
            decidedAt: now
          }
        : order
    );

    setOrders(updatedOrders);
    try { localStorage.setItem('wedding_orders', JSON.stringify(updatedOrders)); } catch {}

    const decisionMail = {
      id: `MAIL-${Date.now()}`,
      orderId: targetOrder.id,
      to: targetOrder.clientEmail,
      subject: isConfirmed
        ? `Order Confirmed (${targetOrder.id}) — Wedding Designer App`
        : `Order Update (${targetOrder.id}) — Wedding Designer App`,
      message: isConfirmed
        ? `Your order is confirmed! Dear ${targetOrder.clientName}, your wedding order (${targetOrder.id}) for ${targetOrder.eventDate} (${targetOrder.packageName}) is available and confirmed by our New Decor Admin team.${adminNote.trim() ? ` Note: ${adminNote.trim()}` : ''}`
        : `Your order is rejected. Dear ${targetOrder.clientName}, unfortunately your wedding order (${targetOrder.id}) for ${targetOrder.eventDate} is currently not available.${adminNote.trim() ? ` Reason: ${adminNote.trim()}` : ' Please choose an alternate date or contact our Vijayawada studio.'}`,
      type: isConfirmed ? 'confirmed' : 'rejected',
      sentAt: now
    };

    setSentEmails(prev => {
      const updated = [decisionMail, ...prev];
      try { localStorage.setItem('wedding_sent_emails', JSON.stringify(updated)); } catch {}
      return updated;
    });

    showToast(
      isConfirmed
        ? `Order ${orderId} confirmed! "Your order is confirmed" mail sent to ${targetOrder.clientEmail}.`
        : `Order ${orderId} rejected! "Your order is rejected" mail sent to ${targetOrder.clientEmail}.`,
      isConfirmed ? 'success' : 'info'
    );

    return decisionMail;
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
        toggleBookingSectionItem,
        orders,
        sentEmails,
        submitCustomerOrder,
        isAdminAuthenticated,
        adminLogin,
        adminLogout,
        processOrderDecision,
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
