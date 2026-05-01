import { COLORS, FONT } from '../config/theme.js';

export default function PlaceholderPage({ title, icon }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>{icon}</div>
      <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY, marginBottom: '8px' }}>{title}</h1>
      <p style={{ color: COLORS.TEXT_MUTED, fontSize: FONT.SIZE_SM }}>
        Modul ini akan dibangun pada tahap berikutnya.
      </p>
    </div>
  );
}
