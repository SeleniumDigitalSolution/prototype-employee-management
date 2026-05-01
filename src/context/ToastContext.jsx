import { createContext, useState, useCallback } from 'react';
import { TOAST_DURATION, TOAST_TYPES } from '../config/constants.js';

export const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = TOAST_TYPES.INFO) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, TOAST_DURATION);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  );
}

function ToastContainer({ toasts, onRemove }) {
  if (!toasts.length) return null;
  return (
    <div style={{
      position: 'fixed',
      top: '80px',
      right: '20px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    }}>
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

const TOAST_STYLES = {
  success: { bg: '#DCFCE7', border: '#16A34A', text: '#15803D', icon: '✅' },
  error:   { bg: '#FEE2E2', border: '#DC2626', text: '#B91C1C', icon: '❌' },
  warning: { bg: '#FEF3C7', border: '#D97706', text: '#B45309', icon: '⚠️' },
  info:    { bg: '#DBEAFE', border: '#2563EB', text: '#1D4ED8', icon: 'ℹ️' },
};

function ToastItem({ toast, onRemove }) {
  const style = TOAST_STYLES[toast.type] || TOAST_STYLES.info;
  return (
    <div
      role="alert"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px 16px',
        borderRadius: '8px',
        backgroundColor: style.bg,
        border: `1px solid ${style.border}`,
        color: style.text,
        fontSize: '0.875rem',
        fontWeight: '500',
        minWidth: '280px',
        maxWidth: '400px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.10)',
        animation: 'slideIn 0.2s ease',
      }}
    >
      <span>{style.icon}</span>
      <span style={{ flex: 1 }}>{toast.message}</span>
      <button
        onClick={() => onRemove(toast.id)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: style.text,
          fontSize: '1rem',
          lineHeight: 1,
        }}
        aria-label="Tutup notifikasi"
      >
        ×
      </button>
    </div>
  );
}
