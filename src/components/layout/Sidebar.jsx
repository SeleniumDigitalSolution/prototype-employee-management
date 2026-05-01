import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { COLORS, FONT, RADIUS, SIDEBAR_WIDTH } from '../../config/theme.js';
import { NAV_ADMIN, NAV_MANAGER, NAV_KARYAWAN, ROLES, LABEL } from '../../config/constants.js';
import { useToast } from '../../hooks/useToast.js';

function getNavItems(role) {
  if (role === ROLES.ADMIN) return NAV_ADMIN;
  if (role === ROLES.MANAGER) return NAV_MANAGER;
  return NAV_KARYAWAN;
}

export default function Sidebar({ collapsed, onToggle }) {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const navItems = getNavItems(user?.role);

  const handleLogout = () => {
    logout();
    showToast('Berhasil keluar dari sistem.', 'info');
    navigate('/login');
  };

  return (
    <aside
      style={{
        width: collapsed ? '64px' : SIDEBAR_WIDTH,
        minHeight: '100vh',
        backgroundColor: COLORS.BG_SIDEBAR,
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 100,
        transition: 'width 0.25s ease',
        overflow: 'hidden',
      }}
    >
      {/* Logo area */}
      <div style={{
        padding: collapsed ? '20px 12px' : '20px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        minHeight: '64px',
      }}>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: RADIUS.MD,
          backgroundColor: COLORS.PRIMARY,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          fontSize: '18px',
        }}>
          👥
        </div>
        {!collapsed && (
          <div>
            <div style={{ color: COLORS.TEXT_WHITE, fontWeight: FONT.WEIGHT_BOLD, fontSize: FONT.SIZE_SM, lineHeight: 1.2 }}>
              HR System
            </div>
            <div style={{ color: '#94A3B8', fontSize: FONT.SIZE_XS, marginTop: '2px' }}>Manajemen Karyawan</div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '12px 0', overflowY: 'auto' }} aria-label="Navigasi utama">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: collapsed ? '10px 16px' : '10px 20px',
              marginBottom: '2px',
              borderRadius: collapsed ? 0 : 0,
              backgroundColor: isActive ? COLORS.BG_SIDEBAR_ACTIVE : 'transparent',
              color: isActive ? COLORS.TEXT_WHITE : COLORS.TEXT_SIDEBAR,
              fontSize: FONT.SIZE_SM,
              fontWeight: isActive ? FONT.WEIGHT_SEMIBOLD : FONT.WEIGHT_NORMAL,
              textDecoration: 'none',
              transition: 'all 0.15s ease',
              borderLeft: isActive ? `3px solid ${COLORS.TEXT_WHITE}` : '3px solid transparent',
              whiteSpace: 'nowrap',
            })}
            title={collapsed ? item.label : undefined}
          >
            <span style={{ fontSize: '1.125rem', flexShrink: 0 }}>{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User info + Logout */}
      <div style={{
        padding: collapsed ? '12px' : '16px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}>
        {!collapsed && user && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '12px',
            padding: '10px',
            borderRadius: RADIUS.MD,
            backgroundColor: 'rgba(255,255,255,0.06)',
          }}>
            <AvatarCircle initials={user.fotoPlaceholder} size={32} />
            <div style={{ overflow: 'hidden' }}>
              <div style={{ color: COLORS.TEXT_WHITE, fontSize: FONT.SIZE_XS, fontWeight: FONT.WEIGHT_MEDIUM, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.nama}
              </div>
              <div style={{ color: '#94A3B8', fontSize: '0.7rem' }}>{user.role}</div>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          title="Keluar"
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: '8px',
            padding: '8px 10px',
            borderRadius: RADIUS.MD,
            border: 'none',
            backgroundColor: 'rgba(239,68,68,0.15)',
            color: '#FCA5A5',
            fontSize: FONT.SIZE_SM,
            cursor: 'pointer',
          }}
        >
          <span>🚪</span>
          {!collapsed && <span>{LABEL.KELUAR}</span>}
        </button>
      </div>
    </aside>
  );
}

export function AvatarCircle({ initials, size = 36, color = COLORS.PRIMARY }) {
  return (
    <div style={{
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: '50%',
      backgroundColor: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#FFFFFF',
      fontSize: `${size * 0.35}px`,
      fontWeight: FONT.WEIGHT_BOLD,
      flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}
