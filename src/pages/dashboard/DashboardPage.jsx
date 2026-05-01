import { useAuth } from '../../hooks/useAuth.js';
import { ROLES } from '../../config/constants.js';
import HRDashboard from './HRDashboard.jsx';
import ManagerDashboard from './ManagerDashboard.jsx';
import KaryawanDashboard from './KaryawanDashboard.jsx';

export default function DashboardPage() {
  const { user } = useAuth();

  if (user?.role === ROLES.ADMIN) return <HRDashboard />;
  if (user?.role === ROLES.MANAGER) return <ManagerDashboard />;
  return <KaryawanDashboard />;
}
