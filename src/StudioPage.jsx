import React, { useState } from 'react';
import { 
  PenTool, 
  Calculator, 
  Download, 
  Share2, 
  Sparkles, 
  Heart, 
  Calendar, 
  Clock, 
  MapPin, 
  Check, 
  DollarSign, 
  Users, 
  PieChart, 
  FileText,
  Palette,
  Type
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useWedding } from '../context/WeddingContext';
import { INVITATION_PRESETS, BUDGET_CATEGORIES } from '../data/weddingData';

export const StudioPage = () => {
  const { 
    invitationConfig, 
    updateInvitation, 
    setInvitationConfig, 
    budgetConfig, 
    updateBudget, 
    showToast 
  } = useWedding();

  const [activeStudioTab, setActiveStudioTab] = useState('invitation'); // 'invitation' | 'budget'
  const [downloading, setDownloading] = useState(false);

  // Apply preset to invitation
  const applyPreset = (preset) => {
    setInvitationConfig(prev => ({
      ...prev,
      presetId: preset.id,
      bgColor: preset.background,
      textColor: preset.textColor,
      accentColor: preset.accentColor,
      fontFamily: preset.fontFamily,
      motif: preset.motif
    }));
    showToast(`Applied "${preset.name}" preset styling!`, 'info');
  };

  // Simulate digital invitation export
  const handleDownloadInvite = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FF9644', '#FFCE99', '#562F00', '#FFFDF1']
        });
      } catch (e) {}
      showToast('Invitation generated successfully! Digital PDF & PNG downloaded.', 'success');
    }, 1000);
  };

  const handleShareInvite = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Unique digital invitation link copied to clipboard!', 'success');
  };

  // Budget calculations
  const total = Number(budgetConfig.totalBudget) || 28000;
  const guests = Number(budgetConfig.guestCount) || 160;
  const costPerGuest = Math.round(total / (guests || 1));

  return (
    <div className="studio-page">
      {/* Header */}
      <section className="alternating-section section-compact">
        <div className="section-header">
          <span className="section-tag">Interactive Creative Suite</span>
          <h2>Digital Studio & Budget Planner</h2>
          <p>
            Craft bespoke digital invitations and intelligently forecast wedding costs with real-time financial modeling.
          </p>
        </div>

        {/* Tab Selector */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
          <button
            onClick={() => setActiveStudioTab('invitation')}
            style={{
              padding: '0.65rem 1.6rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: activeStudioTab === 'invitation' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: activeStudioTab === 'invitation' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 700,
              fontSize: '0.95rem',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: activeStudioTab === 'invitation' ? 'var(--shadow-warm-sm)' : 'none'
            }}
          >
            <PenTool size={18} />
            <span>Digital Invitation Designer</span>
          </button>
          <button
            onClick={() => setActiveStudioTab('budget')}
            style={{
              padding: '0.65rem 1.6rem',
              borderRadius: 'var(--border-radius-pill)',
              backgroundColor: activeStudioTab === 'budget' ? 'var(--color-bright-orange)' : 'var(--bg-card)',
              color: activeStudioTab === 'budget' ? '#FFFFFF' : 'var(--text-main)',
              fontWeight: 700,
              fontSize: '0.95rem',
              border: '1px solid var(--border-strong)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: activeStudioTab === 'budget' ? 'var(--shadow-warm-sm)' : 'none'
            }}
          >
            <Calculator size={18} />
            <span>Wedding Budget Planner</span>
          </button>
        </div>

        {/* 1. DIGITAL INVITATION DESIGNER */}
        {activeStudioTab === 'invitation' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '2.5rem', alignItems: 'flex-start' }}>
            {/* Left: Interactive Controls */}
            <div className="rustic-frame" style={{ padding: '1.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <Sparkles size={18} color="var(--color-bright-orange)" />
                <h3 style={{ fontSize: '1.35rem', color: 'var(--text-heading)' }}>
                  Invitation Customizer
                </h3>
              </div>

              {/* Presets */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.4rem', color: 'var(--text-muted)' }}>
                  Choose Designer Preset:
                </label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {INVITATION_PRESETS.map(preset => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      style={{
                        padding: '0.4rem 0.85rem',
                        borderRadius: 'var(--border-radius-pill)',
                        backgroundColor: invitationConfig.presetId === preset.id ? 'var(--color-peach)' : 'var(--bg-app)',
                        color: 'var(--color-deep-brown)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        border: '1px solid var(--border-strong)'
                      }}
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Couple Names */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>Bride's Name</label>
                  <input
                    type="text"
                    value={invitationConfig.brideName}
                    onChange={(e) => updateInvitation('brideName', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.75rem',
                      borderRadius: 'var(--border-radius-sm)',
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.875rem'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>Groom's Name</label>
                  <input
                    type="text"
                    value={invitationConfig.groomName}
                    onChange={(e) => updateInvitation('groomName', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.75rem',
                      borderRadius: 'var(--border-radius-sm)',
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.875rem'
                    }}
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>Wedding Date</label>
                  <input
                    type="text"
                    value={invitationConfig.weddingDate}
                    onChange={(e) => updateInvitation('weddingDate', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.75rem',
                      borderRadius: 'var(--border-radius-sm)',
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.875rem'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>Ceremony Time</label>
                  <input
                    type="text"
                    value={invitationConfig.weddingTime}
                    onChange={(e) => updateInvitation('weddingTime', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.75rem',
                      borderRadius: 'var(--border-radius-sm)',
                      border: '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.875rem'
                    }}
                  />
                </div>
              </div>

              {/* Venue & Location */}
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>Venue Name</label>
                <input
                  type="text"
                  value={invitationConfig.venueName}
                  onChange={(e) => updateInvitation('venueName', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    borderRadius: 'var(--border-radius-sm)',
                    border: '1px solid var(--border-strong)',
                    backgroundColor: 'var(--bg-app)',
                    color: 'var(--text-main)',
                    fontSize: '0.875rem'
                  }}
                />
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>City / Location</label>
                <input
                  type="text"
                  value={invitationConfig.venueLocation}
                  onChange={(e) => updateInvitation('venueLocation', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    borderRadius: 'var(--border-radius-sm)',
                    border: '1px solid var(--border-strong)',
                    backgroundColor: 'var(--bg-app)',
                    color: 'var(--text-main)',
                    fontSize: '0.875rem'
                  }}
                />
              </div>

              {/* Personal Love Message */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>Invitation Inscription</label>
                <textarea
                  rows={3}
                  value={invitationConfig.message}
                  onChange={(e) => updateInvitation('message', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    borderRadius: 'var(--border-radius-sm)',
                    border: '1px solid var(--border-strong)',
                    backgroundColor: 'var(--bg-app)',
                    color: 'var(--text-main)',
                    fontSize: '0.875rem',
                    resize: 'vertical'
                  }}
                />
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={handleDownloadInvite}
                  disabled={downloading}
                  className="btn-primary"
                  style={{ flex: 1, padding: '0.75rem' }}
                >
                  <Download size={16} />
                  <span>{downloading ? 'Rendering Card...' : 'Download Card'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShareInvite}
                  className="btn-secondary"
                  style={{ padding: '0.75rem 1.25rem' }}
                  title="Copy Link"
                >
                  <Share2 size={16} />
                </button>
              </div>
            </div>

            {/* Right: Live Digital Card Preview */}
            <div>
              <div style={{ textAlign: 'center', marginBottom: '0.75rem' }}>
                <span className="chalk-script" style={{ color: 'var(--color-burnt-sienna)', fontSize: '1.2rem' }}>
                  ✦ Live Real-Time Digital Invitation ✦
                </span>
              </div>

              {/* Invitation Card */}
              <div
                style={{
                  backgroundColor: invitationConfig.bgColor,
                  color: invitationConfig.textColor,
                  borderRadius: 'var(--border-radius-md)',
                  padding: '2.5rem 2rem',
                  border: `3px dashed ${invitationConfig.accentColor}`,
                  boxShadow: 'var(--shadow-warm-lg)',
                  textAlign: 'center',
                  fontFamily: invitationConfig.fontFamily,
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Vintage Wax Seal at top of card */}
                <div style={{ margin: '0 auto 1.25rem', width: '48px', height: '48px' }} className="wax-seal">
                  ❦
                </div>

                <div style={{
                  fontSize: '0.8rem',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color: invitationConfig.accentColor,
                  marginBottom: '1rem',
                  fontWeight: 600
                }}>
                  CELEBRATION OF MARRIAGE
                </div>

                {/* Couple Names */}
                <h2 style={{
                  fontSize: '2.4rem',
                  color: invitationConfig.textColor,
                  lineHeight: 1.2,
                  marginBottom: '0.25rem',
                  fontWeight: 700
                }}>
                  {invitationConfig.brideName || 'The Bride'}
                </h2>
                <div className="chalk-script" style={{
                  fontSize: '1.8rem',
                  color: invitationConfig.accentColor,
                  margin: '0.2rem 0'
                }}>
                  &amp;
                </div>
                <h2 style={{
                  fontSize: '2.4rem',
                  color: invitationConfig.textColor,
                  lineHeight: 1.2,
                  marginBottom: '1.25rem',
                  fontWeight: 700
                }}>
                  {invitationConfig.groomName || 'The Groom'}
                </h2>

                <p style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  maxWidth: '380px',
                  margin: '0 auto 1.5rem',
                  opacity: 0.9,
                  fontFamily: 'var(--font-sans)'
                }}>
                  {invitationConfig.message}
                </p>

                {/* Date & Time divider */}
                <div style={{
                  borderTop: `1px solid ${invitationConfig.accentColor}`,
                  borderBottom: `1px solid ${invitationConfig.accentColor}`,
                  padding: '0.85rem 0',
                  margin: '0 auto 1.5rem',
                  maxWidth: '360px',
                  display: 'flex',
                  justifyContent: 'space-around',
                  fontSize: '0.9rem',
                  fontWeight: 600
                }}>
                  <div>{invitationConfig.weddingDate}</div>
                  <div>•</div>
                  <div>{invitationConfig.weddingTime}</div>
                </div>

                {/* Venue Details */}
                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: invitationConfig.textColor, marginBottom: '0.25rem' }}>
                  {invitationConfig.venueName}
                </div>
                <div style={{ fontSize: '0.85rem', color: invitationConfig.accentColor, fontFamily: 'var(--font-sans)', letterSpacing: '0.05em' }}>
                  {invitationConfig.venueLocation}
                </div>

                <div className="chalk-script" style={{ marginTop: '1.75rem', fontSize: '1.1rem', color: invitationConfig.accentColor }}>
                  "Rustic Memories • New Decor Elegance"
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. WEDDING BUDGET PLANNER & ESTIMATOR */}
        {activeStudioTab === 'budget' && (
          <div>
            {/* Top Interactive Sliders & Metrics */}
            <div className="chalkboard-box" style={{ padding: '2rem 1.75rem', marginBottom: '2.5rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <span className="chalk-script" style={{ color: 'var(--color-bright-orange)', fontSize: '1.4rem' }}>
                  ✦ Dynamic Expense Forecaster ✦
                </span>
                <h3 style={{ color: '#FFFDF1', fontSize: '1.85rem', margin: '0.2rem 0' }}>
                  Live Wedding Budget Model
                </h3>
                <p style={{ color: 'var(--color-chalk-peach)', fontSize: '0.95rem' }}>
                  Slide your overall budget and expected guest count to generate intelligent category disbursements.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginBottom: '2rem' }}>
                {/* Total Budget Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FFFDF1', marginBottom: '0.6rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Total Target Investment:</span>
                    <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-bright-orange)' }}>
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="300000"
                    max="5000000"
                    step="50000"
                    value={budgetConfig.totalBudget}
                    onChange={(e) => updateBudget('totalBudget', e.target.value)}
                    style={{ width: '100%', accentColor: 'var(--color-bright-orange)', height: '8px', cursor: 'pointer' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-chalk-peach)', fontSize: '0.75rem', marginTop: '0.3rem' }}>
                    <span>₹3 Lakhs</span>
                    <span>₹25 Lakhs</span>
                    <span>₹50 Lakhs+</span>
                  </div>
                </div>

                {/* Guest Count Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#FFFDF1', marginBottom: '0.6rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Estimated Guest Count:</span>
                    <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-bright-orange)' }}>
                      {guests} Guests
                    </span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="1500"
                    step="25"
                    value={budgetConfig.guestCount}
                    onChange={(e) => updateBudget('guestCount', e.target.value)}
                    style={{ width: '100%', accentColor: 'var(--color-bright-orange)', height: '8px', cursor: 'pointer' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-chalk-peach)', fontSize: '0.75rem', marginTop: '0.3rem' }}>
                    <span>100 Guests</span>
                    <span>500 Guests</span>
                    <span>1,500 Guests</span>
                  </div>
                </div>
              </div>

              {/* Metrics Summary Strip */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1rem',
                padding: '1.25rem',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                borderRadius: 'var(--border-radius-sm)',
                border: '1px dashed var(--border-chalk)'
              }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-peach)', textTransform: 'uppercase' }}>Average Per Guest</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#FFFDF1' }}>₹{costPerGuest.toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-peach)', textTransform: 'uppercase' }}>Decor &amp; Mandap (30%)</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-bright-orange)' }}>₹{Math.round(total * 0.3).toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-peach)', textTransform: 'uppercase' }}>Vindu Bhojanam (20%)</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#FFFDF1' }}>₹{Math.round(total * 0.2).toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-peach)', textTransform: 'uppercase' }}>Buffer / Savings</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-sage-accent)' }}>10% Included</div>
                </div>
              </div>
            </div>

            {/* Itemized Budget Breakdown Table */}
            <div className="rustic-frame">
              <h4 style={{ fontSize: '1.35rem', color: 'var(--text-heading)', marginBottom: '1.25rem' }}>
                Itemized Category Allocations (in INR ₹)
              </h4>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--border-strong)', color: 'var(--text-heading)' }}>
                      <th style={{ padding: '0.75rem' }}>Wedding Category</th>
                      <th style={{ padding: '0.75rem' }}>Target Share</th>
                      <th style={{ padding: '0.75rem' }}>Calculated Budget</th>
                      <th style={{ padding: '0.75rem' }}>Recommended Vendor Tier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BUDGET_CATEGORIES.map((cat, idx) => {
                      const amount = Math.round((total * cat.basePercent) / 100);

                      return (
                        <tr key={cat.id} style={{ borderBottom: '1px solid var(--border-rustic)' }}>
                          <td style={{ padding: '0.85rem 0.75rem', fontWeight: 600 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <span style={{
                                width: '10px',
                                height: '10px',
                                borderRadius: '50%',
                                backgroundColor: idx % 2 === 0 ? 'var(--color-bright-orange)' : 'var(--color-honey-gold)'
                              }} />
                              <span>{cat.name}</span>
                            </div>
                          </td>
                          <td style={{ padding: '0.85rem 0.75rem', color: 'var(--text-muted)' }}>
                            {cat.basePercent}%
                          </td>
                          <td style={{ padding: '0.85rem 0.75rem', fontWeight: 700, color: 'var(--color-burnt-sienna)' }}>
                            ₹{amount.toLocaleString('en-IN')}
                          </td>
                          <td style={{ padding: '0.85rem 0.75rem' }}>
                            <span style={{
                              fontSize: '0.75rem',
                              padding: '0.2rem 0.6rem',
                              borderRadius: 'var(--border-radius-pill)',
                              backgroundColor: 'var(--bg-card-subtle)',
                              border: '1px solid var(--border-strong)',
                              fontWeight: 600
                            }}>
                              {amount > 5000 ? 'Signature Platinum' : 'Artisan Gold'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
                <button
                  type="button"
                  onClick={() => {
                    showToast('Budget forecast exported as PDF and synced to account!', 'success');
                  }}
                  className="btn-primary"
                  style={{ padding: '0.65rem 1.4rem', fontSize: '0.9rem' }}
                >
                  <FileText size={16} />
                  <span>Export Budget Sheet (PDF)</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
