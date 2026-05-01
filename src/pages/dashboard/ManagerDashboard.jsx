import { useData } from '../../context/DataContext.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { STATUS_TASK, STATUS_PENGAJUAN, SHIFT_DETAILS } from '../../config/constants.js';
import { hariIni, getNamaHari } from '../../utils/helpers.js';
import StatCard from '../../components/ui/StatCard.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { SectionCard } from './HRDashboard.jsx';

export default function ManagerDashboard() {
  const { user } = useAuth();
  const { tasks, shifts, messages, requests, employees } = useData();

  const todayStr = hariIni();
  const todayNama = getNamaHari(todayStr);

  // Task stats for team
  const allTasks = tasks;
  const belum = allTasks.filter(t => t.status === STATUS_TASK.BELUM).length;
  const proses = allTasks.filter(t => t.status === STATUS_TASK.PROSES).length;
  const selesai = allTasks.filter(t => t.status === STATUS_TASK.SELESAI).length;

  // Shift hari ini
  const todayShifts = shifts.filter(s => s.tanggal === todayStr);

  // Pesan belum dibaca (sent to me)
  const unread = messages.filter(m => m.toId === user?.id && !m.dibaca).length;

  // Pengajuan pending
  const pending = requests.filter(r => r.status === STATUS_PENGAJUAN.MENUNGGU).length;

  const getEmp = (id) => employees.find(e => e.id === id);

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>
          Selamat Datang, {user?.nama?.split(' ')[0]} 👋
        </h1>
        <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>
          Ringkasan aktivitas tim Anda hari ini
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        <StatCard icon="🕐" label="Task Belum Dikerjakan" value={belum} color="#DC2626" />
        <StatCard icon="⚙️" label="Task Sedang Dikerjakan" value={proses} color="#D97706" />
        <StatCard icon="✅" label="Task Selesai" value={selesai} color={COLORS.SUCCESS} />
        <StatCard icon="💬" label="Pesan Belum Dibaca" value={unread} color={COLORS.PRIMARY} />
        <StatCard icon="📩" label="Pengajuan Pending" value={pending} color="#7C3AED" />
      </div>

      {/* Shift hari ini */}
      <SectionCard title={`Jadwal Shift Hari Ini — ${todayNama}`}>
        {todayShifts.length === 0 ? (
          <p style={{ color: COLORS.TEXT_MUTED, fontSize: FONT.SIZE_SM }}>Tidak ada shift terdaftar untuk hari ini.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {todayShifts.map(s => {
              const emp = getEmp(s.employeeId);
              const detail = SHIFT_DETAILS[s.shift];
              return (
                <div key={s.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderRadius: RADIUS.MD,
                  border: `1px solid ${COLORS.BORDER}`,
                  backgroundColor: '#FAFAFA',
                }}>
                  <div>
                    <span style={{ fontWeight: FONT.WEIGHT_SEMIBOLD, fontSize: FONT.SIZE_SM }}>{emp?.nama || '-'}</span>
                    <span style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_SECONDARY, marginLeft: '8px' }}>{emp?.jabatan}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <Badge label={s.shift} />
                    <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED, marginTop: '2px' }}>{detail?.jam}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </SectionCard>

      {/* Task overview */}
      <SectionCard title="Ringkasan Task Tim">
        <TaskProgressBar belum={belum} proses={proses} selesai={selesai} total={allTasks.length} />
      </SectionCard>
    </div>
  );
}

function TaskProgressBar({ belum, proses, selesai, total }) {
  const items = [
    { label: 'Belum Dikerjakan', value: belum, color: '#DC2626' },
    { label: 'Sedang Dikerjakan', value: proses, color: '#D97706' },
    { label: 'Selesai', value: selesai, color: COLORS.SUCCESS },
  ];

  return (
    <div>
      {/* Bar */}
      <div style={{ display: 'flex', height: '10px', borderRadius: '99px', overflow: 'hidden', marginBottom: '16px' }}>
        {items.map(item => (
          <div
            key={item.label}
            style={{
              flex: total > 0 ? item.value / total : 0,
              backgroundColor: item.color,
              transition: 'flex 0.3s ease',
            }}
          />
        ))}
      </div>
      {/* Legend */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {items.map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color }} />
            <span style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_SECONDARY }}>
              {item.label}: <strong style={{ color: COLORS.TEXT_PRIMARY }}>{item.value}</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
