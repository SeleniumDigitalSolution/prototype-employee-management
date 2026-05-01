import { COLORS, FONT } from '../../config/theme.js';
import { LABEL } from '../../config/constants.js';

export default function EmptyState({ icon = '📭', message = LABEL.KOSONG, description }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 20px',
        textAlign: 'center',
        color: COLORS.TEXT_MUTED,
      }}
    >
      <div style={{ fontSize: '3rem', marginBottom: '16px', lineHeight: 1 }}>{icon}</div>
      <p style={{ fontSize: FONT.SIZE_BASE, fontWeight: FONT.WEIGHT_SEMIBOLD, color: COLORS.TEXT_SECONDARY, marginBottom: '8px' }}>
        {message}
      </p>
      {description && (
        <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_MUTED, maxWidth: '300px' }}>
          {description}
        </p>
      )}
    </div>
  );
}
