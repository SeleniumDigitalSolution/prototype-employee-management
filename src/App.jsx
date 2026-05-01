import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth.js';
import Layout from './components/layout/Layout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/dashboard/DashboardPage.jsx';
import AbsensiPage from './pages/absensi/AbsensiPage.jsx';
import PenggajianPage from './pages/penggajian/PenggajianPage.jsx';
import HariKerjaPage from './pages/harikerja/HariKerjaPage.jsx';
import TaskPage from './pages/tasks/TaskPage.jsx';
import ShiftPage from './pages/shift/ShiftPage.jsx';
import PesanPage from './pages/pesan/PesanPage.jsx';
import PengajuanPage from './pages/pengajuan/PengajuanPage.jsx';

function PrivateRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Layout>{children}</Layout>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/dashboard" element={
          <PrivateRoute><DashboardPage /></PrivateRoute>
        } />

        <Route path="/absensi" element={
          <PrivateRoute><AbsensiPage /></PrivateRoute>
        } />

        <Route path="/penggajian" element={
          <PrivateRoute><PenggajianPage /></PrivateRoute>
        } />

        <Route path="/hari-kerja" element={
          <PrivateRoute><HariKerjaPage /></PrivateRoute>
        } />

        <Route path="/tasks" element={
          <PrivateRoute><TaskPage /></PrivateRoute>
        } />

        <Route path="/shift" element={
          <PrivateRoute><ShiftPage /></PrivateRoute>
        } />

        <Route path="/pesan" element={
          <PrivateRoute><PesanPage /></PrivateRoute>
        } />

        <Route path="/pengajuan" element={
          <PrivateRoute><PengajuanPage /></PrivateRoute>
        } />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
