import { COLORS, FONT, RADIUS } from '../../config/theme.js';

export default function StatCard({ icon, label, value, sub, color = COLORS.PRIMARY }) {
  return (
    <div style={{
      backgroundColor: COLORS.BG_WHITE,
      borderRadius: RADIUS.LG,
      padding: '20px 24px',
      boxShadow: COLORS.CARD_SHADOW,
      display: 'flex',
      alignItems: 'flex-start',
      gap: '16px',
      border: `1px solid ${COLORS.BORDER}`,
      transition: 'box-shadow 0.15s ease',
    }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = COLORS.CARD_SHADOW_MD}
    onMouseLeave={e => e.currentTarget.style.boxShadow = COLORS.CARD_SHADOW}
    >
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: RADIUS.MD,
        backgroundColor: `${color}18`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.4rem',
        flexShrink: 0,
      }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_SECONDARY, marginBottom: '4px', fontWeight: FONT.WEIGHT_MEDIUM }}>
          {label}
        </p>
        <p style={{ fontSize: FONT.SIZE_3XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY, lineHeight: 1 }}>
          {value}
        </p>
        {sub && (
          <p style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED, marginTop: '4px' }}>
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}
