import React, { useState } from 'react';
import { 
  Check, 
  Sparkles, 
  Calendar, 
  Users, 
  Mail, 
  Phone, 
  User, 
  FileText, 
  Clock, 
  ShieldCheck, 
  Heart,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useWedding } from '../context/WeddingContext';
import { WEDDING_PACKAGES } from '../data/weddingData';

export const BookingPage = () => {
  const { bookingCart, updateBookingCart, showToast } = useWedding();
  const [currentStep, setCurrentStep] = useState(1); // 1: Package, 2: Event Details, 3: Client Info, 4: Confirmed
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelectPackage = (pkgId) => {
    updateBookingCart('selectedPackage', pkgId);
    setCurrentStep(2);
    window.scrollTo({ top: 380, behavior: 'smooth' });
    showToast('Package chosen! Let\'s tailor your date and guest details.', 'info');
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (currentStep === 2) {
      if (!bookingCart.eventDate) {
        showToast('Please select your target celebration date', 'error');
        return;
      }
      setCurrentStep(3);
    } else if (currentStep === 3) {
      if (!bookingCart.clientName || !bookingCart.clientEmail) {
        showToast('Please provide your name and email so our designer can contact you', 'error');
        return;
      }
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setCurrentStep(4);
        try {
          confetti({
            particleCount: 100,
            spread: 90,
            origin: { y: 0.5 },
            colors: ['#FF9644', '#FFCE99', '#562F00', '#FFFDF1', '#E68A00']
          });
        } catch (e) {}
        showToast('Booking request submitted! Our lead designer will call you within 24 hours.', 'success');
      }, 1200);
    }
  };

  const selectedPkgData = WEDDING_PACKAGES.find(p => p.id === bookingCart.selectedPackage) || WEDDING_PACKAGES[1];

  return (
    <div className="booking-page">
      {/* Header */}
      <section className="alternating-section section-compact">
        <div className="section-header">
          <span className="section-tag">Reservation & Tiers</span>
          <h2>Wedding Packages & Designer Booking</h2>
          <p>
            Choose your signature decor tier or book our lead designers, floral artisans, and production crew directly.
          </p>
        </div>

        {/* 1. PRICING TABLE SECTION */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '2rem',
          marginBottom: '3.5rem',
          alignItems: 'stretch'
        }}>
          {WEDDING_PACKAGES.map(pkg => {
            const isSelected = bookingCart.selectedPackage === pkg.id;

            return (
              <div
                key={pkg.id}
                className="rustic-frame interactive-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '2rem 1.75rem',
                  border: isSelected ? '3px solid var(--color-bright-orange)' : pkg.recommended ? '2px solid var(--color-bright-orange)' : '1px solid var(--border-strong)',
                  backgroundColor: isSelected ? 'var(--bg-card-subtle)' : 'var(--bg-card)',
                  transform: pkg.recommended ? 'scale(1.02)' : 'none',
                  boxShadow: pkg.recommended ? 'var(--shadow-warm-lg)' : 'var(--shadow-warm-md)',
                  position: 'relative'
                }}
              >
                {pkg.recommended && (
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: 'var(--color-bright-orange)',
                    color: '#FFFFFF',
                    padding: '0.25rem 1rem',
                    borderRadius: 'var(--border-radius-pill)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    boxShadow: '0 2px 8px rgba(255, 150, 68, 0.4)'
                  }}>
                    ✦ Most Loved by Couples ✦
                  </div>
                )}

                <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-burnt-sienna)' }}>
                    {pkg.tier}
                  </span>
                  <h3 style={{ fontSize: '1.6rem', color: 'var(--text-heading)', margin: '0.3rem 0' }}>
                    {pkg.name}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', minHeight: '40px' }}>
                    {pkg.tagline}
                  </p>
                  <div style={{
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: 'var(--color-burnt-sienna)',
                    fontFamily: 'var(--font-heading)',
                    margin: '0.75rem 0'
                  }}>
                    {pkg.price}
                  </div>
                </div>

                {/* Features List */}
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '2rem', flex: 1 }}>
                  {pkg.features.map((feat, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-main)' }}>
                      <Check size={16} color="var(--color-bright-orange)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg.id)}
                  className={isSelected ? 'btn-primary' : pkg.recommended ? 'btn-primary' : 'btn-secondary'}
                  style={{ width: '100%', padding: '0.75rem', fontSize: '0.95rem' }}
                >
                  <Sparkles size={16} />
                  <span>{isSelected ? '✓ Selected in Booking' : pkg.cta}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* 2. STEP-BY-STEP VENDOR & DESIGNER BOOKING WIZARD */}
        <div id="booking-wizard-section" className="chalkboard-box" style={{ padding: '2.25rem 2rem', maxWidth: '850px', margin: '0 auto' }}>
          {/* Progress Indicator */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            borderBottom: '1px solid var(--border-chalk)',
            paddingBottom: '1rem'
          }}>
            {[
              { num: 1, label: 'Package' },
              { num: 2, label: 'Event Specs' },
              { num: 3, label: 'Couple Details' },
              { num: 4, label: 'Confirmation' }
            ].map((step) => (
              <div
                key={step.num}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: currentStep >= step.num ? 'var(--color-bright-orange)' : 'var(--color-chalk-white)',
                  opacity: currentStep >= step.num ? 1 : 0.4
                }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: currentStep >= step.num ? 'var(--color-bright-orange)' : 'transparent',
                  border: '1px solid var(--color-bright-orange)',
                  color: currentStep >= step.num ? '#FFFFFF' : 'var(--color-chalk-white)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: 700
                }}>
                  {step.num}
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{step.label}</span>
              </div>
            ))}
          </div>

          {/* Step 1: Package Confirmation */}
          {currentStep === 1 && (
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <h3 style={{ color: '#FFFDF1', fontSize: '1.6rem', marginBottom: '0.5rem' }}>
                Currently Selected: {selectedPkgData.name} ({selectedPkgData.price})
              </h3>
              <p style={{ color: 'var(--color-chalk-peach)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                You can select any package tier above or proceed directly to customize date and guest size.
              </p>
              <button
                onClick={() => setCurrentStep(2)}
                className="btn-primary"
                style={{ padding: '0.75rem 2.2rem' }}
              >
                <span>Continue to Event Specs</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* Step 2: Event Details */}
          {currentStep === 2 && (
            <form onSubmit={handleNextStep}>
              <h3 style={{ color: '#FFFDF1', fontSize: '1.5rem', marginBottom: '1.25rem' }}>
                Step 2: Tell Us About Your Celebration
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Celebration Type
                  </label>
                  <select
                    value={bookingCart.eventType}
                    onChange={(e) => updateBookingCart('eventType', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid var(--border-chalk)',
                      borderRadius: 'var(--border-radius-sm)',
                      color: '#FFF',
                      fontSize: '0.9rem'
                    }}
                  >
                    <option value="Pelli & Grand Reception" style={{ color: '#000' }}>Pelli &amp; Grand Reception</option>
                    <option value="Traditional Pelli Mandapam Ceremony" style={{ color: '#000' }}>Traditional Pelli Mandapam Ceremony</option>
                    <option value="Intimate Pelli Pandiri in Lawn" style={{ color: '#000' }}>Intimate Pelli Pandiri in Lawn</option>
                    <option value="Sangeet & Mehendi Celebration" style={{ color: '#000' }}>Sangeet &amp; Mehendi Celebration</option>
                    <option value="Vizag Beachside Sunset Vows" style={{ color: '#000' }}>Vizag Beachside Sunset Vows</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Target Wedding Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingCart.eventDate}
                    onChange={(e) => updateBookingCart('eventDate', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid var(--border-chalk)',
                      borderRadius: 'var(--border-radius-sm)',
                      color: '#FFF',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Guest Estimate
                  </label>
                  <input
                    type="number"
                    min="20"
                    max="1000"
                    value={bookingCart.guestEstimate}
                    onChange={(e) => updateBookingCart('guestEstimate', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid var(--border-chalk)',
                      borderRadius: 'var(--border-radius-sm)',
                      color: '#FFF',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Preferred Decor Aesthetic
                  </label>
                  <select
                    value={bookingCart.preferredVibe}
                    onChange={(e) => updateBookingCart('preferredVibe', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid var(--border-chalk)',
                      borderRadius: 'var(--border-radius-sm)',
                      color: '#FFF',
                      fontSize: '0.9rem'
                    }}
                  >
                    <option value="Amaravati Royal Heritage" style={{ color: '#000' }}>Amaravati Royal Heritage</option>
                    <option value="Honey Rustic Wood Pandiri" style={{ color: '#000' }}>Honey Rustic Wood Pandiri (Signature)</option>
                    <option value="Modern Botanical Mandapam" style={{ color: '#000' }}>Modern Botanical Mandapam</option>
                    <option value="Nizam & Kakatiya Palace Grandeur" style={{ color: '#000' }}>Nizam &amp; Kakatiya Palace Grandeur</option>
                    <option value="Vizag Bay Sunset Shore" style={{ color: '#000' }}>Vizag Bay Sunset Shore</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="btn-chalk"
                  style={{ padding: '0.65rem 1.4rem' }}
                >
                  Back to Packages
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ padding: '0.65rem 1.8rem' }}
                >
                  <span>Continue to Couple Info</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* Step 3: Contact & Special Notes */}
          {currentStep === 3 && (
            <form onSubmit={handleNextStep}>
              <h3 style={{ color: '#FFFDF1', fontSize: '1.5rem', marginBottom: '1.25rem' }}>
                Step 3: Primary Contact &amp; Special Design Notes
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Bride / Groom / Coordinator"
                    value={bookingCart.clientName}
                    onChange={(e) => updateBookingCart('clientName', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid var(--border-chalk)',
                      borderRadius: 'var(--border-radius-sm)',
                      color: '#FFF',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="couple@wedding.com"
                    value={bookingCart.clientEmail}
                    onChange={(e) => updateBookingCart('clientEmail', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid var(--border-chalk)',
                      borderRadius: 'var(--border-radius-sm)',
                      color: '#FFF',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98480 00000"
                    value={bookingCart.clientPhone}
                    onChange={(e) => updateBookingCart('clientPhone', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.7rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid var(--border-chalk)',
                      borderRadius: 'var(--border-radius-sm)',
                      color: '#FFF',
                      fontSize: '0.9rem'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', color: 'var(--color-chalk-white)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                  Specific Decor Requests or Venue Location Details in Andhra Pradesh
                </label>
                <textarea
                  rows={3}
                  placeholder="e.g. Venue in Vijayawada, Novotel Vizag Beach, Grand Mandapam in Tirupati; custom marigold & jasmine poola jada..."
                  value={bookingCart.specialNotes}
                  onChange={(e) => updateBookingCart('specialNotes', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.7rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid var(--border-chalk)',
                    borderRadius: 'var(--border-radius-sm)',
                    color: '#FFF',
                    fontSize: '0.9rem',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="btn-chalk"
                  style={{ padding: '0.65rem 1.4rem' }}
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary"
                  style={{ padding: '0.65rem 2rem' }}
                >
                  <ShieldCheck size={16} />
                  <span>{isSubmitting ? 'Securing Slot...' : 'Submit Designer Booking'}</span>
                </button>
              </div>
            </form>
          )}

          {/* Step 4: Booking Confirmation */}
          {currentStep === 4 && (
            <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <div className="wax-seal" style={{ margin: '0 auto 1.25rem', width: '56px', height: '56px', fontSize: '1.4rem' }}>
                ✓
              </div>
              <h3 style={{ color: '#FFFDF1', fontSize: '1.9rem', marginBottom: '0.5rem' }}>
                Booking Request Secured!
              </h3>
              <p className="chalk-script" style={{ color: 'var(--color-bright-orange)', fontSize: '1.4rem', marginBottom: '1rem' }}>
                "A grand beginning for {bookingCart.clientName || 'the happy couple'}"
              </p>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                padding: '1.25rem',
                borderRadius: 'var(--border-radius-sm)',
                border: '1px dashed var(--border-chalk)',
                maxWidth: '500px',
                margin: '0 auto 1.5rem',
                textAlign: 'left',
                fontSize: '0.875rem',
                color: 'var(--color-chalk-white)'
              }}>
                <div><strong>Package:</strong> {selectedPkgData.name} ({selectedPkgData.price})</div>
                <div><strong>Target Date:</strong> {bookingCart.eventDate}</div>
                <div><strong>Estimated Guests:</strong> {bookingCart.guestEstimate}</div>
                <div><strong>Design Theme:</strong> {bookingCart.preferredVibe}</div>
                <div><strong>Contact:</strong> {bookingCart.clientEmail}</div>
              </div>

              <button
                onClick={() => setCurrentStep(1)}
                className="btn-primary"
                style={{ padding: '0.65rem 1.8rem' }}
              >
                Plan Another Wedding Event
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
