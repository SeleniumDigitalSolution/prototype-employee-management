import { useAuth } from '../../hooks/useAuth.js';
import { COLORS, FONT, TOPBAR_HEIGHT } from '../../config/theme.js';
import Badge from '../ui/Badge.jsx';
import { AvatarCircle } from './Sidebar.jsx';
import { NAMA_BULAN } from '../../config/constants.js';

export default function Topbar({ onToggleSidebar, sidebarCollapsed }) {
  const { user } = useAuth();
  const now = new Date();
  const dateStr = `${now.getDate()} ${NAMA_BULAN[now.getMonth()]} ${now.getFullYear()}`;

  return (
    <header
      style={{
        height: TOPBAR_HEIGHT,
        backgroundColor: COLORS.BG_WHITE,
        borderBottom: `1px solid ${COLORS.BORDER}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
      }}
    >
      {/* Left: Toggle + Date */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? 'Buka sidebar' : 'Tutup sidebar'}
          id="sidebar-toggle"
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            border: `1px solid ${COLORS.BORDER}`,
            backgroundColor: COLORS.BG_WHITE,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.1rem',
            cursor: 'pointer',
          }}
        >
          {sidebarCollapsed ? '☰' : '✕'}
        </button>
        <span style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY }}>
          {dateStr}
        </span>
      </div>

      {/* Right: User info */}
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Badge label={user.role} />
          <AvatarCircle initials={user.fotoPlaceholder} size={34} />
          <div>
            <div style={{ fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_SEMIBOLD, color: COLORS.TEXT_PRIMARY }}>
              {user.nama}
            </div>
            <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED }}>
              {user.jabatan}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
