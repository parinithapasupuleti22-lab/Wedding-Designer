import React, { useEffect } from 'react';
import { WeddingProvider, useWedding } from './context/WeddingContext';
import { Sidebar } from './components/Sidebar';
import { HeaderBar } from './components/HeaderBar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { LightboxModal } from './components/LightboxModal';
import { AuthModal } from './components/AuthModal';
import { BackToTop } from './components/BackToTop';
import { ToastContainer } from './components/ToastContainer';

// Pages
import { HomePage } from './pages/HomePage';
import { ThemesPage } from './pages/ThemesPage';
import { DecorPage } from './pages/DecorPage';
import { FashionPage } from './pages/FashionPage';
import { StudioPage } from './pages/StudioPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { GalleryPage } from './pages/GalleryPage';
import { BookingPage } from './pages/BookingPage';
import { AboutContactPage } from './pages/AboutContactPage';

const AppContent = () => {
  const { currentPage } = useWedding();

  // Scroll-triggered fade-in animations on scroll for sections and elements
  useEffect(() => {
    const elements = document.querySelectorAll(
      '.section-header, .alternate-row, .rustic-frame, .chalkboard-box'
    );

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach(el => {
        el.classList.add('fade-in-section', 'is-visible');
      });
      return;
    }

    const observerCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.01,
      rootMargin: '0px 0px -15px 0px'
    });

    elements.forEach(el => {
      el.classList.add('fade-in-section');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [currentPage]);

  // Page switcher
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'themes':
        return <ThemesPage />;
      case 'decor':
        return <DecorPage />;
      case 'fashion':
        return <FashionPage />;
      case 'studio':
        return <StudioPage />;
      case 'experiences':
        return <ExperiencesPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'booking':
        return <BookingPage />;
      case 'about-contact':
        return <AboutContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app-container">
      {/* Custom Cursor Effect */}
      <CustomCursor />

      {/* Left Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="main-content" id="main-content-region">
        {/* Sticky Mobile/Top Header */}
        <HeaderBar />

        {/* Active Page View */}
        <div style={{ flex: 1, minHeight: '80vh' }}>
          {renderCurrentPage()}
        </div>

        {/* Multi-Column Footer */}
        <Footer />
      </main>

      {/* Global Interactive Modals & Floating Tools */}
      <LightboxModal />
      <AuthModal />
      <BackToTop />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <WeddingProvider>
      <AppContent />
    </WeddingProvider>
  );
}
