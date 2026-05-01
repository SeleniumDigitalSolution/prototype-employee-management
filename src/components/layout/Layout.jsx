import { useState } from 'react';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';
import { COLORS, SIDEBAR_WIDTH } from '../../config/theme.js';

const SIDEBAR_COLLAPSED_WIDTH = '64px';

export default function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => setCollapsed(prev => !prev);

  const contentMargin = collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: COLORS.BG_BASE }}>
      <Sidebar collapsed={collapsed} onToggle={toggleSidebar} />

      <div style={{
        marginLeft: contentMargin,
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        transition: 'margin-left 0.25s ease',
        minWidth: 0,
      }}>
        <Topbar onToggleSidebar={toggleSidebar} sidebarCollapsed={collapsed} />

        <main
          style={{
            flex: 1,
            padding: '24px',
            overflowY: 'auto',
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
