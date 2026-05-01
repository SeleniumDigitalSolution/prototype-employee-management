import { COLORS, RADIUS, FONT } from '../../config/theme.js';

const BADGE_VARIANTS = {
  // Status Kehadiran
  'Tepat Waktu': { bg: COLORS.SUCCESS_BG, color: COLORS.SUCCESS_TEXT },
  'Telat':       { bg: COLORS.WARNING_BG, color: COLORS.WARNING_TEXT },
  'Izin':        { bg: COLORS.INFO_BG,    color: COLORS.INFO_TEXT },
  'Absen':       { bg: COLORS.DANGER_BG,  color: COLORS.DANGER_TEXT },
  // Status Task
  'Belum Dikerjakan': { bg: '#F3F4F6', color: '#374151' },
  'Sedang Dikerjakan':{ bg: COLORS.WARNING_BG, color: COLORS.WARNING_TEXT },
  'Selesai':          { bg: COLORS.SUCCESS_BG, color: COLORS.SUCCESS_TEXT },
  // Prioritas
  'Tinggi': { bg: COLORS.DANGER_BG,  color: COLORS.DANGER_TEXT },
  'Sedang': { bg: COLORS.WARNING_BG, color: COLORS.WARNING_TEXT },
  'Rendah': { bg: COLORS.SUCCESS_BG, color: COLORS.SUCCESS_TEXT },
  // Status Pengajuan
  'Menunggu':  { bg: '#F3F4F6', color: '#374151' },
  'Disetujui': { bg: COLORS.SUCCESS_BG, color: COLORS.SUCCESS_TEXT },
  'Ditolak':   { bg: COLORS.DANGER_BG,  color: COLORS.DANGER_TEXT },
  // Status Payroll
  'Lunas':       { bg: COLORS.SUCCESS_BG, color: COLORS.SUCCESS_TEXT },
  'Belum Dibayar': { bg: COLORS.DANGER_BG, color: COLORS.DANGER_TEXT },
  // Roles
  'HR/Admin':  { bg: '#F3E8FF', color: '#7E22CE' },
  'Manager':   { bg: '#FFF7ED', color: '#C2410C' },
  'Karyawan':  { bg: COLORS.INFO_BG, color: COLORS.INFO_TEXT },
};

export default function Badge({ label, size = 'sm' }) {
  const variant = BADGE_VARIANTS[label] || { bg: '#F3F4F6', color: '#374151' };
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        paddingLeft: size === 'sm' ? '8px' : '12px',
        paddingRight: size === 'sm' ? '8px' : '12px',
        paddingTop: size === 'sm' ? '2px' : '4px',
        paddingBottom: size === 'sm' ? '2px' : '4px',
        borderRadius: RADIUS.FULL,
        backgroundColor: variant.bg,
        color: variant.color,
        fontSize: size === 'sm' ? FONT.SIZE_XS : FONT.SIZE_SM,
        fontWeight: FONT.WEIGHT_MEDIUM,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
}
