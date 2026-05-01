import { COLORS, RADIUS } from '../../config/theme.js';
import { LABEL } from '../../config/constants.js';

export default function Modal({ isOpen, title, onClose, onConfirm, confirmLabel, confirmDanger, children }) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: COLORS.OVERLAY,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        style={{
          backgroundColor: COLORS.BG_WHITE,
          borderRadius: RADIUS.LG,
          padding: '24px',
          width: '100%',
          maxWidth: '480px',
          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)',
          animation: 'fadeIn 0.15s ease',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h2 id="modal-title" style={{ fontSize: '1.125rem', fontWeight: '600', color: COLORS.TEXT_PRIMARY }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Tutup modal"
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.25rem',
              cursor: 'pointer',
              color: COLORS.TEXT_SECONDARY,
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div style={{ marginBottom: '24px', color: COLORS.TEXT_SECONDARY, fontSize: '0.9rem' }}>
          {children}
        </div>

        {/* Footer */}
        {onConfirm && (
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button
              onClick={onClose}
              style={{
                padding: '8px 16px',
                borderRadius: RADIUS.MD,
                border: `1px solid ${COLORS.BORDER}`,
                background: COLORS.BG_WHITE,
                color: COLORS.TEXT_PRIMARY,
                fontSize: '0.875rem',
                fontWeight: '500',
              }}
            >
              {LABEL.BATAL}
            </button>
            <button
              onClick={onConfirm}
              style={{
                padding: '8px 16px',
                borderRadius: RADIUS.MD,
                border: 'none',
                background: confirmDanger ? COLORS.DANGER : COLORS.PRIMARY,
                color: COLORS.TEXT_WHITE,
                fontSize: '0.875rem',
                fontWeight: '500',
              }}
            >
              {confirmLabel || LABEL.YA}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
