import { useMemo } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../hooks/useToast.js';
import { COLORS, FONT } from '../../config/theme.js';
import { ROLES } from '../../config/constants.js';
import ShiftCalendar from './ShiftCalendar.jsx';

export default function ShiftPage() {
  const { user } = useAuth();
  const { employees, shifts, setShifts } = useData();
  const { showToast } = useToast();

  const isEditable = user?.role === ROLES.ADMIN || user?.role === ROLES.MANAGER;

  // Tentukan karyawan yang akan ditampilkan
  const displayEmployees = isEditable ? employees : employees.filter(e => e.id === user?.id);

  // Dapatkan tanggal untuk minggu ini (Senin - Minggu)
  const weekDates = useMemo(() => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const monday = new Date(now);
    // Jika hari ini Minggu (0), mundur 6 hari. Jika bukan, mundur (dayOfWeek - 1) hari.
    monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
    
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return d.toISOString().split('T')[0];
    });
  }, []);

  const handleAssignShift = (empId, date, shiftValue) => {
    setShifts(prev => {
      // Hapus shift jika ada untuk karyawan & tanggal tersebut
      const filtered = prev.filter(s => !(s.employeeId === empId && s.tanggal === date));
      
      // Jika shiftValue tidak kosong (bukan libur), tambahkan ke daftar
      if (shiftValue) {
        filtered.push({
          id: `SH-${empId}-${date}`,
          employeeId: empId,
          tanggal: date,
          shift: shiftValue,
        });
      }
      return filtered;
    });
    
    if (shiftValue) {
      showToast(`Shift ${shiftValue} berhasil di-assign`, 'success');
    } else {
      showToast('Shift berhasil dihapus (Libur)', 'info');
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>
          Jadwal Shift Mingguan
        </h1>
        <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>
          {isEditable 
            ? 'Atur jadwal shift karyawan untuk minggu ini. Perubahan akan tersimpan otomatis.' 
            : 'Jadwal shift Anda untuk minggu ini.'}
        </p>
      </div>

      <ShiftCalendar
        employees={displayEmployees}
        shifts={shifts}
        weekDates={weekDates}
        isEditable={isEditable}
        onAssignShift={handleAssignShift}
      />
      
      {isEditable && (
        <div style={{ marginTop: '16px', fontSize: FONT.SIZE_SM, color: COLORS.TEXT_MUTED }}>
          * Tip: Pilih opsi dari dropdown untuk mengatur shift. Pilih "Libur / Kosong" untuk menghapus shift.
        </div>
      )}
    </div>
  );
}
