import React, { useState } from 'react';
import { 
  Heart, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Award,
  Users,
  Compass
} from 'lucide-react';
import { useWedding } from '../context/WeddingContext';
import { BRAND_INFO, ABOUT_STORY, FAQS } from '../data/weddingData';

export const AboutContactPage = () => {
  const { showToast } = useWedding();

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    topic: 'Decor Consultation',
    message: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const validate = () => {
    const errs = {};
    if (!contactForm.name.trim()) errs.name = 'Please enter your name';
    if (!contactForm.email || !/\S+@\S+\.\S+/.test(contactForm.email)) {
      errs.email = 'Valid email is required';
    }
    if (!contactForm.message.trim() || contactForm.message.length < 10) {
      errs.message = 'Please provide at least a short message (10+ characters)';
    }
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmitContact = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showToast('Thank you! Your message has reached our concierge team. We will reply within 4 hours.', 'success');
      setContactForm({
        name: '',
        email: '',
        phone: '',
        eventDate: '',
        topic: 'Decor Consultation',
        message: ''
      });
      setFormErrors({});
    }, 1000);
  };

  return (
    <div className="about-contact-page">
      {/* 1. ABOUT US SECTION */}
      <section className="alternating-section section-compact">
        <div className="section-header">
          <span className="section-tag">Brand Story</span>
          <h2>About {BRAND_INFO.name}</h2>
          <p>
            {BRAND_INFO.tagline} — Redefining celebratory design through tactile craftsmanship and digital harmony.
          </p>
        </div>

        {/* Story Row */}
        <div className="alternate-row">
          {/* Image */}
          <div className="rustic-frame interactive-card" style={{ padding: '0.65rem' }}>
            <div style={{ position: 'relative', height: '340px', borderRadius: 'var(--border-radius-sm)', overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80"
                alt="Rustic Wedding Setup"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '1rem',
                background: 'linear-gradient(transparent, rgba(24, 18, 12, 0.95))',
                color: '#FFF'
              }}>
                <div className="chalk-script" style={{ fontSize: '1.25rem', color: 'var(--color-bright-orange)' }}>
                  "Where rustic warmth meets timeless commitment."
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div style={{ padding: '0.5rem' }}>
            <div className="rustic-badge" style={{ marginBottom: '0.75rem' }}>
              Est. {BRAND_INFO.established}
            </div>
            <h3 style={{ fontSize: '1.85rem', color: 'var(--text-heading)', marginBottom: '0.85rem' }}>
              {ABOUT_STORY.headline}
            </h3>
            {ABOUT_STORY.paragraphs.map((p, idx) => (
              <p key={idx} style={{ color: 'var(--text-muted)', fontSize: '1.025rem', lineHeight: 1.65, marginBottom: '1rem' }}>
                {p}
              </p>
            ))}

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1rem',
              marginTop: '1.5rem'
            }}>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-card-subtle)', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-strong)' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-burnt-sienna)' }}>{BRAND_INFO.happyCouples}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Weddings Organized</div>
              </div>
              <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-card-subtle)', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-strong)' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-burnt-sienna)' }}>{BRAND_INFO.satisfactionRate}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Verified Client Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Artisanal Values Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem',
          margin: '3rem 0'
        }}>
          {ABOUT_STORY.values.map((v, i) => (
            <div key={i} className="rustic-frame" style={{ padding: '1.5rem' }}>
              <div className="wax-seal" style={{ width: '38px', height: '38px', marginBottom: '0.85rem', fontSize: '0.9rem' }}>
                ✦
              </div>
              <h4 style={{ fontSize: '1.15rem', color: 'var(--text-heading)', marginBottom: '0.4rem' }}>
                {v.title}
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. CONTACT US SECTION WITH VALIDATED FORM */}
      <section className="alternating-section section-compact">
        <div className="section-header">
          <span className="section-tag">Get in Touch</span>
          <h2>Contact Us &amp; Concierge Studio</h2>
          <p>
            Whether you want custom stage blueprints, floral samples, or vendor coordination, we're here to guide you.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem' }}>
          {/* Contact Details & Info Card */}
          <div className="chalkboard-box" style={{ padding: '2rem 1.75rem' }}>
            <span className="chalk-script" style={{ color: 'var(--color-bright-orange)', fontSize: '1.4rem' }}>
              ✦ Concierge Inquiries ✦
            </span>
            <h3 style={{ color: '#FFFDF1', fontSize: '1.75rem', margin: '0.25rem 0 1rem' }}>
              Let's Talk About Your Big Day
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: 'var(--color-chalk-white)', fontSize: '0.925rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <MapPin size={20} color="var(--color-bright-orange)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-peach)' }}>Main Design Studio:</div>
                  <div>{BRAND_INFO.contact.address}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <Phone size={20} color="var(--color-bright-orange)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-peach)' }}>Phone Concierge:</div>
                  <div>{BRAND_INFO.contact.phone}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <Mail size={20} color="var(--color-bright-orange)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-peach)' }}>Direct Email:</div>
                  <div>{BRAND_INFO.contact.email}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <Clock size={20} color="var(--color-bright-orange)" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-peach)' }}>Studio Hours:</div>
                  <div>{BRAND_INFO.contact.hours}</div>
                </div>
              </div>
            </div>

            <div style={{
              padding: '1rem',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: 'var(--border-radius-sm)',
              border: '1px dashed var(--border-chalk)'
            }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-peach)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Emergency Rush Dispatch
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-chalk-white)', margin: '0.2rem 0 0' }}>
                Weddings occurring within 30 days receive priority dedicated concierge dispatch with 2-hour response guarantees.
              </p>
            </div>
          </div>

          {/* Interactive Form */}
          <div className="rustic-frame" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-heading)', marginBottom: '1.25rem' }}>
              Send an Inquiry to Lead Designers
            </h3>

            <form onSubmit={handleSubmitContact} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Your Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Maya Lin"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: 'var(--border-radius-sm)',
                    border: formErrors.name ? '1px solid #E53E3E' : '1px solid var(--border-strong)',
                    backgroundColor: 'var(--bg-app)',
                    color: 'var(--text-main)',
                    fontSize: '0.875rem'
                  }}
                />
                {formErrors.name && <span style={{ color: '#E53E3E', fontSize: '0.75rem' }}>{formErrors.name}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="maya@example.com"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.75rem',
                      borderRadius: 'var(--border-radius-sm)',
                      border: formErrors.email ? '1px solid #E53E3E' : '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.875rem'
                    }}
                  />
                  {formErrors.email && <span style={{ color: '#E53E3E', fontSize: '0.75rem' }}>{formErrors.email}</span>}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98480 00000"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.75rem',
                      borderRadius: 'var(--border-radius-sm)',
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.875rem'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                    Inquiry Topic
                  </label>
                  <select
                    value={contactForm.topic}
                    onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.75rem',
                      borderRadius: 'var(--border-radius-sm)',
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.875rem'
                    }}
                  >
                    <option value="Decor Consultation">Decor Consultation</option>
                    <option value="Stage & Mandap Production">Stage &amp; Mandap Production</option>
                    <option value="Custom Budget Planning">Custom Budget Planning</option>
                    <option value="Vendor Partnership">Vendor Partnership</option>
                    <option value="Technical Support">Technical App Support</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                    Estimated Event Date
                  </label>
                  <input
                    type="date"
                    value={contactForm.eventDate}
                    onChange={(e) => setContactForm({ ...contactForm, eventDate: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.75rem',
                      borderRadius: 'var(--border-radius-sm)',
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.875rem'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  How Can We Bring Your Celebration to Life? *
                </label>
                <textarea
                  rows={4}
                  placeholder="Share your wedding vision, venue location, or specific questions..."
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: 'var(--border-radius-sm)',
                    border: formErrors.message ? '1px solid #E53E3E' : '1px solid var(--border-strong)',
                    backgroundColor: 'var(--bg-app)',
                    color: 'var(--text-main)',
                    fontSize: '0.875rem',
                    resize: 'vertical'
                  }}
                />
                {formErrors.message && <span style={{ color: '#E53E3E', fontSize: '0.75rem' }}>{formErrors.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary"
                style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem' }}
              >
                <Send size={16} />
                <span>{isSubmitting ? 'Transmitting Message...' : 'Send Message to Concierge'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* 3. GOOGLE MAPS EMBED AS SPECIFIED IN REQUIREMENTS (Andhra Pradesh, India) */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '1rem'
          }}>
            <MapPin size={20} color="var(--color-bright-orange)" />
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-heading)' }}>
              Visit Our Andhra Pradesh Design Studio &amp; Showroom (Vijayawada &amp; Vizag)
            </h3>
          </div>

          <div className="rustic-frame" style={{ padding: '0.5rem', overflow: 'hidden' }}>
            <iframe
              title="Wedding Designer App Vijayawada Andhra Pradesh Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122410.15858055627!2d80.57321527878893!3d16.51016147493863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35eff9482d944b%3A0x939b7e84ab4a0265!2sVijayawada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="340"
              style={{ border: 0, borderRadius: 'var(--border-radius-sm)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* 4. INTERACTIVE FAQ ACCORDION */}
        <div>
          <div className="section-header" style={{ marginBottom: '1.5rem' }}>
            <span className="section-tag">Frequently Answered</span>
            <h3>Answers for Inquiring Couples</h3>
          </div>

          <div style={{ maxWidth: '820px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;

              return (
                <div
                  key={index}
                  className="rustic-frame"
                  style={{
                    padding: '1.25rem',
                    cursor: 'pointer',
                    borderColor: isOpen ? 'var(--color-bright-orange)' : 'var(--border-strong)'
                  }}
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--text-heading)', margin: 0, fontWeight: 600 }}>
                      {faq.q}
                    </h4>
                    <button
                      type="button"
                      aria-label={isOpen ? 'Collapse FAQ' : 'Expand FAQ'}
                      style={{ color: 'var(--color-bright-orange)', display: 'flex', alignItems: 'center' }}
                    >
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                  </div>

                  {isOpen && (
                    <p style={{ marginTop: '0.75rem', fontSize: '0.925rem', color: 'var(--text-muted)', lineHeight: 1.6, animation: 'fadeIn 0.2s ease' }}>
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
