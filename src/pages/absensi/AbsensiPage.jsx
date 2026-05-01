import { useState, useMemo } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../hooks/useToast.js';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { ROLES, LABEL, STATUS_KEHADIRAN } from '../../config/constants.js';
import { hariIni, jamSekarang, tentukanStatusAbsen, filterByKeyword } from '../../utils/helpers.js';
import AbsensiFilter from './AbsensiFilter.jsx';
import AbsensiTable from './AbsensiTable.jsx';

export default function AbsensiPage() {
  const { user } = useAuth();
  const { attendance, setAttendance, employees } = useData();
  const { showToast } = useToast();

  const [filters, setFilters] = useState({
    keyword: '',
    departemen: '',
    status: '',
    tanggal: '',
  });

  const todayStr = hariIni();
  const isKaryawan = user?.role === ROLES.KARYAWAN;

  // Determine if user has checked in today
  const hasCheckedInToday = useMemo(() => {
    return attendance.some(a => a.employeeId === user?.id && a.tanggal === todayStr);
  }, [attendance, user?.id, todayStr]);

  const handleAbsenSekarang = () => {
    if (hasCheckedInToday) {
      showToast('Anda sudah absen hari ini.', 'warning');
      return;
    }

    const jam = jamSekarang();
    const status = tentukanStatusAbsen(jam);
    const mnt = String(new Date().getMinutes()).padStart(2, '0');
    const jamStr = `${String(jam).padStart(2, '0')}:${mnt}`;

    const newRecord = {
      id: `ATT-${user.id}-${Date.now()}`,
      employeeId: user.id,
      tanggal: todayStr,
      status: status,
      jamMasuk: jamStr,
    };

    setAttendance(prev => [...prev, newRecord]);
    showToast(`Berhasil absen! Status: ${status} (${jamStr})`, status === STATUS_KEHADIRAN.TEPAT_WAKTU ? 'success' : 'warning');
  };

  // Combine attendance with employee info for filtering/display
  const enrichedAttendance = useMemo(() => {
    let data = attendance.map(att => ({
      ...att,
      employee: employees.find(e => e.id === att.employeeId) || {}
    }));

    // If Karyawan, only show their own data
    if (isKaryawan) {
      data = data.filter(a => a.employeeId === user.id);
    }

    return data.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
  }, [attendance, employees, isKaryawan, user?.id]);

  // Apply filters
  const filteredData = useMemo(() => {
    let result = enrichedAttendance;

    if (filters.keyword) {
      const lowerKey = filters.keyword.toLowerCase();
      result = result.filter(a =>
        (a.employee?.nama || '').toLowerCase().includes(lowerKey) ||
        (a.employee?.jabatan || '').toLowerCase().includes(lowerKey)
      );
    }
    if (filters.departemen) {
      result = result.filter(a => a.employee?.departemen === filters.departemen);
    }
    if (filters.status) {
      result = result.filter(a => a.status === filters.status);
    }
    if (filters.tanggal) {
      result = result.filter(a => a.tanggal === filters.tanggal);
    }

    return result;
  }, [enrichedAttendance, filters]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>
            {isKaryawan ? 'Absensi Saya' : 'Data Absensi Karyawan'}
          </h1>
          <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>
            Pantau kehadiran, keterlambatan, dan riwayat absensi.
          </p>
        </div>

        {isKaryawan && (
          <button
            onClick={handleAbsenSekarang}
            disabled={hasCheckedInToday}
            style={{
              padding: '10px 20px',
              borderRadius: RADIUS.MD,
              border: 'none',
              backgroundColor: hasCheckedInToday ? '#E5E7EB' : COLORS.PRIMARY,
              color: hasCheckedInToday ? COLORS.TEXT_MUTED : COLORS.TEXT_WHITE,
              fontSize: FONT.SIZE_SM,
              fontWeight: FONT.WEIGHT_SEMIBOLD,
              cursor: hasCheckedInToday ? 'not-allowed' : 'pointer',
              boxShadow: hasCheckedInToday ? 'none' : '0 4px 6px -1px rgba(37, 99, 235, 0.3)',
              transition: 'background-color 0.2s',
            }}
          >
            {hasCheckedInToday ? 'Sudah Absen Hari Ini' : LABEL.ABSEN_SEKARANG}
          </button>
        )}
      </div>

      <AbsensiFilter filters={filters} setFilters={setFilters} />
      <AbsensiTable data={filteredData} />
    </div>
  );
}
