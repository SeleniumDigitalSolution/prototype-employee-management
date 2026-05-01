import { useData } from '../../context/DataContext.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { STATUS_TASK, STATUS_KEHADIRAN, STATUS_PENGAJUAN, SHIFT_DETAILS } from '../../config/constants.js';
import { hariIni, hitungStatistikKehadiran } from '../../utils/helpers.js';
import StatCard from '../../components/ui/StatCard.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { SectionCard } from './HRDashboard.jsx';

export default function KaryawanDashboard() {
  const { user } = useAuth();
  const { attendance, tasks, requests, shifts } = useData();

  const todayStr = hariIni();

  // Kehadiran hari ini
  const todayAtt = attendance.find(a => a.employeeId === user?.id && a.tanggal === todayStr);

  // Statistik kehadiran bulan ini
  const myAtt = attendance.filter(a => a.employeeId === user?.id);
  const stats = hitungStatistikKehadiran(myAtt);

  // Task aktif
  const myActiveTasks = tasks.filter(t => t.assigneeId === user?.id && t.status !== STATUS_TASK.SELESAI);

  // Saldo cuti (izin yang disetujui)
  const cutiDisetujui = requests.filter(r => r.employeeId === user?.id && r.status === STATUS_PENGAJUAN.DISETUJUI).length;
  const saloCutiTotal = 12; // hari/tahun
  const saloCutiSisa = Math.max(0, saloCutiTotal - cutiDisetujui);

  // Shift minggu ini
  const weekShifts = getWeekShifts(user?.id, shifts);

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>
          Halo, {user?.nama?.split(' ')[0]} 👋
        </h1>
        <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>
          Pantau aktivitas dan tugas Anda hari ini
        </p>
      </div>

      {/* Status Kehadiran Hari Ini */}
      <SectionCard title="Status Kehadiran Hari Ini">
        {todayAtt ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Badge label={todayAtt.status} size="md" />
            <span style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY }}>
              {todayAtt.jamMasuk ? `Jam masuk: ${todayAtt.jamMasuk}` : 'Tidak hadir'}
            </span>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_MUTED }}>
              Anda belum melakukan absensi hari ini.
            </span>
          </div>
        )}
      </SectionCard>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <StatCard icon="✅" label="Hari Hadir" value={stats.tepat + stats.telat} color={COLORS.SUCCESS} />
        <StatCard icon="⏰" label="Hari Telat" value={stats.telat} color={COLORS.WARNING} />
        <StatCard icon="🏖️" label="Saldo Cuti" value={`${saloCutiSisa} hari`} sub={`dari ${saloCutiTotal} hari/tahun`} color={COLORS.PRIMARY} />
        <StatCard icon="📋" label="Task Aktif" value={myActiveTasks.length} color="#7C3AED" />
      </div>

      {/* Task aktif */}
      <SectionCard title="Task Aktif Saya">
        {myActiveTasks.length === 0 ? (
          <p style={{ color: COLORS.TEXT_MUTED, fontSize: FONT.SIZE_SM }}>Tidak ada task aktif saat ini. 🎉</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {myActiveTasks.slice(0, 5).map(task => (
              <TaskItem key={task.id} task={task} />
            ))}
          </div>
        )}
      </SectionCard>

      {/* Shift minggu ini */}
      <SectionCard title="Jadwal Shift Minggu Ini">
        {weekShifts.length === 0 ? (
          <p style={{ color: COLORS.TEXT_MUTED, fontSize: FONT.SIZE_SM }}>Belum ada jadwal shift minggu ini.</p>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {weekShifts.map(s => {
              const detail = SHIFT_DETAILS[s.shift];
              const d = new Date(s.tanggal);
              const namaH = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'][d.getDay()];
              return (
                <div key={s.id} style={{
                  padding: '10px 16px',
                  borderRadius: RADIUS.MD,
                  border: `1px solid ${COLORS.BORDER}`,
                  textAlign: 'center',
                  minWidth: '90px',
                }}>
                  <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_SECONDARY, fontWeight: FONT.WEIGHT_MEDIUM }}>
                    {namaH}
                  </div>
                  <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED }}>{s.tanggal.slice(8)}</div>
                  <Badge label={s.shift} />
                  <div style={{ fontSize: '0.65rem', color: COLORS.TEXT_MUTED, marginTop: '4px' }}>{detail?.jam}</div>
                </div>
              );
            })}
          </div>
        )}
      </SectionCard>
    </div>
  );
}

function TaskItem({ task }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      padding: '12px 16px',
      borderRadius: RADIUS.MD,
      border: `1px solid ${COLORS.BORDER}`,
      gap: '12px',
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: FONT.WEIGHT_SEMIBOLD, fontSize: FONT.SIZE_SM, color: COLORS.TEXT_PRIMARY }}>{task.judul}</div>
        <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED, marginTop: '4px' }}>
          Deadline: {task.deadline}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
        <Badge label={task.prioritas} />
        <Badge label={task.status} />
      </div>
    </div>
  );
}

function getWeekShifts(userId, shifts) {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  return shifts.filter(s => {
    if (s.employeeId !== userId) return false;
    const d = new Date(s.tanggal);
    return d >= monday && d <= sunday;
  });
}
