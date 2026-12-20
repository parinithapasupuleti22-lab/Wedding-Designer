import React, { useState } from 'react';
import { X, User, Mail, Lock, Heart, Eye, EyeOff, Sparkles, CheckCircle2 } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';

export const AuthModal = () => {
  const { authModal, closeAuth, loginUser, showToast } = useWedding();
  const [mode, setMode] = useState(authModal.mode || 'login'); // 'login' | 'signup'
  const [showPassword, setShowPassword] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    partnerName: '',
    email: '',
    password: '',
    weddingDate: ''
  });

  const [errors, setErrors] = useState({});

  if (!authModal.isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    if (!formData.password || formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (mode === 'signup' && !formData.name.trim()) {
      newErrors.name = 'Please enter your full name';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const displayName = formData.name || formData.email.split('@')[0];
    loginUser(displayName, formData.email);
  };

  const handleDemoFill = () => {
    setFormData({
      name: 'Ananya Rao',
      partnerName: 'Kalyan Varma',
      email: 'ananya.kalyan@wedding.in',
      password: 'password123',
      weddingDate: '2026-11-22'
    });
    setErrors({});
    showToast('Demo bride credentials (Vijayawada) populated!', 'info');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="User Authentication"
      onClick={closeAuth}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(24, 18, 12, 0.78)',
        backdropFilter: 'blur(6px)',
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '460px',
          backgroundColor: 'var(--bg-card)',
          borderRadius: 'var(--border-radius-lg)',
          border: '2px solid var(--border-strong)',
          boxShadow: 'var(--shadow-warm-lg)',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        {/* Top Header with Vintage Rustic Badge */}
        <div style={{
          padding: '1.5rem 1.5rem 1rem',
          backgroundColor: 'var(--bg-card-subtle)',
          borderBottom: '1px solid var(--border-rustic)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <div className="rustic-badge" style={{ marginBottom: '0.4rem' }}>
              <Heart size={13} fill="currentColor" /> Couple Portal
            </div>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-heading)' }}>
              {mode === 'login' ? 'Welcome Back' : 'Create Your Wedding Vault'}
            </h3>
          </div>
          <button
            onClick={closeAuth}
            aria-label="Close dialog"
            style={{
              padding: '0.4rem',
              color: 'var(--text-heading)',
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-rustic)',
              borderRadius: '50%'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Toggle: Login vs Sign Up */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-rustic)',
          backgroundColor: 'var(--bg-app)'
        }}>
          <button
            type="button"
            onClick={() => { setMode('login'); setErrors({}); }}
            style={{
              flex: 1,
              padding: '0.75rem',
              fontWeight: mode === 'login' ? 700 : 500,
              color: mode === 'login' ? 'var(--color-bright-orange)' : 'var(--text-muted)',
              borderBottom: mode === 'login' ? '3px solid var(--color-bright-orange)' : '3px solid transparent',
              backgroundColor: mode === 'login' ? 'var(--bg-card)' : 'transparent',
              fontSize: '0.95rem'
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode('signup'); setErrors({}); }}
            style={{
              flex: 1,
              padding: '0.75rem',
              fontWeight: mode === 'signup' ? 700 : 500,
              color: mode === 'signup' ? 'var(--color-bright-orange)' : 'var(--text-muted)',
              borderBottom: mode === 'signup' ? '3px solid var(--color-bright-orange)' : '3px solid transparent',
              backgroundColor: mode === 'signup' ? 'var(--bg-card)' : 'transparent',
              fontSize: '0.95rem'
            }}
          >
            New Couple Registration
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mode === 'signup' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Your Name *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Bride / Groom"
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.75rem 0.65rem 2.2rem',
                      borderRadius: 'var(--border-radius-sm)',
                      border: errors.name ? '1px solid #E53E3E' : '1px solid var(--border-strong)',
                      backgroundColor: 'var(--bg-app)',
                      color: 'var(--text-main)',
                      fontSize: '0.875rem'
                    }}
                  />
                  <User size={15} color="var(--color-bright-orange)" style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)' }} />
                </div>
                {errors.name && <span style={{ color: '#E53E3E', fontSize: '0.75rem' }}>{errors.name}</span>}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Partner's Name
                </label>
                <input
                  type="text"
                  value={formData.partnerName}
                  onChange={(e) => setFormData({ ...formData, partnerName: e.target.value })}
                  placeholder="Soulmate"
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
          )}

          {/* Email */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
              Email Address *
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="couple@wedding.com"
                style={{
                  width: '100%',
                  padding: '0.65rem 0.75rem 0.65rem 2.2rem',
                  borderRadius: 'var(--border-radius-sm)',
                  border: errors.email ? '1px solid #E53E3E' : '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-app)',
                  color: 'var(--text-main)',
                  fontSize: '0.875rem'
                }}
              />
              <Mail size={15} color="var(--color-bright-orange)" style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
            {errors.email && <span style={{ color: '#E53E3E', fontSize: '0.75rem' }}>{errors.email}</span>}
          </div>

          {/* Password */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Password *</label>
              {mode === 'login' && (
                <button
                  type="button"
                  onClick={() => showToast('Password reset link sent to registered email.', 'info')}
                  style={{ fontSize: '0.75rem', color: 'var(--color-bright-orange)', textDecoration: 'underline' }}
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '0.65rem 2.4rem 0.65rem 2.2rem',
                  borderRadius: 'var(--border-radius-sm)',
                  border: errors.password ? '1px solid #E53E3E' : '1px solid var(--border-strong)',
                  backgroundColor: 'var(--bg-app)',
                  color: 'var(--text-main)',
                  fontSize: '0.875rem'
                }}
              />
              <Lock size={15} color="var(--color-bright-orange)" style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)' }} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '0.7rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <span style={{ color: '#E53E3E', fontSize: '0.75rem' }}>{errors.password}</span>}
          </div>

          {/* Optional Wedding Date for Signup */}
          {mode === 'signup' && (
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                Estimated Wedding Date (Optional)
              </label>
              <input
                type="date"
                value={formData.weddingDate}
                onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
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
          )}

          {/* Submit Action */}
          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', marginTop: '0.5rem', padding: '0.75rem' }}
          >
            <Sparkles size={16} />
            <span>{mode === 'login' ? 'Sign In to Your Wedding Plan' : 'Begin Designing Free'}</span>
          </button>

          {/* One-click Demo Credentials Button */}
          <button
            type="button"
            onClick={handleDemoFill}
            style={{
              padding: '0.5rem',
              backgroundColor: 'var(--bg-card-subtle)',
              border: '1px dashed var(--border-strong)',
              borderRadius: 'var(--border-radius-sm)',
              fontSize: '0.8rem',
              color: 'var(--color-burnt-sienna)',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem'
            }}
          >
            <CheckCircle2 size={14} color="var(--color-bright-orange)" />
            <span>Click to Autofill Demo Bride Credentials</span>
          </button>
        </form>
      </div>
    </div>
  );
};
