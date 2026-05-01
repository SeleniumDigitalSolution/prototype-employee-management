import { COLORS, RADIUS } from '../../config/theme.js';

export default function LoadingSkeleton({ rows = 5, cols = 4 }) {
  return (
    <div style={{ padding: '24px' }}>
      {Array.from({ length: rows }).map((_, ri) => (
        <div
          key={ri}
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gap: '12px',
            marginBottom: '12px',
          }}
        >
          {Array.from({ length: cols }).map((_, ci) => (
            <SkeletonBlock key={ci} />
          ))}
        </div>
      ))}
    </div>
  );
}

function SkeletonBlock() {
  return (
    <div
      style={{
        height: '20px',
        borderRadius: RADIUS.SM,
        background: 'linear-gradient(90deg, #F3F4F6 25%, #E5E7EB 50%, #F3F4F6 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
      }}
    />
  );
}

export function SkeletonCard() {
  return (
    <div
      style={{
        backgroundColor: COLORS.BG_WHITE,
        borderRadius: RADIUS.LG,
        padding: '20px',
        boxShadow: COLORS.CARD_SHADOW,
      }}
    >
      <div style={{ height: '16px', borderRadius: RADIUS.SM, background: '#E5E7EB', marginBottom: '12px', width: '60%' }} />
      <div style={{ height: '32px', borderRadius: RADIUS.SM, background: '#F3F4F6', width: '40%' }} />
    </div>
  );
}
