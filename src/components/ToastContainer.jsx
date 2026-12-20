import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useWedding } from '../context/WeddingContext';

export const ToastContainer = () => {
  const { toasts, removeToast } = useWedding();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      style={{
        position: 'fixed',
        top: '1.25rem',
        right: '1.25rem',
        zIndex: 10001,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.65rem',
        maxWidth: '380px',
        width: '100%',
        pointerEvents: 'none'
      }}
    >
      {toasts.map(toast => {
        let Icon = CheckCircle2;
        let borderColor = 'var(--color-bright-orange)';
        let iconColor = 'var(--color-bright-orange)';

        if (toast.type === 'error') {
          Icon = AlertCircle;
          borderColor = '#E53E3E';
          iconColor = '#E53E3E';
        } else if (toast.type === 'info') {
          Icon = Info;
          borderColor = 'var(--color-honey-gold)';
          iconColor = 'var(--color-honey-gold)';
        }

        return (
          <div
            key={toast.id}
            style={{
              pointerEvents: 'auto',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-main)',
              border: `2px solid ${borderColor}`,
              borderRadius: 'var(--border-radius-md)',
              padding: '0.75rem 1rem',
              boxShadow: 'var(--shadow-warm-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Icon size={18} color={iconColor} style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss toast"
              style={{
                color: 'var(--text-muted)',
                padding: '0.2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={15} />
            </button>
          </div>
        );
      })}

      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};
