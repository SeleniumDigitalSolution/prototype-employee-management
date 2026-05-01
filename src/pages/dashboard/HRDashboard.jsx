import { useData } from '../../context/DataContext.jsx';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { STATUS_KEHADIRAN, STATUS_PENGAJUAN } from '../../config/constants.js';
import { hariIni, formatRupiah } from '../../utils/helpers.js';
import StatCard from '../../components/ui/StatCard.jsx';

export default function HRDashboard() {
  const { employees, attendance, requests, payroll } = useData();

  const todayStr = hariIni();
  const todayAtt = attendance.filter(a => a.tanggal === todayStr);

  const totalKaryawan = employees.length;
  const hadirHariIni = todayAtt.filter(a => a.status === STATUS_KEHADIRAN.TEPAT_WAKTU).length;
  const telatHariIni = todayAtt.filter(a => a.status === STATUS_KEHADIRAN.TELAT).length;
  const pengajuanPending = requests.filter(r => r.status === STATUS_PENGAJUAN.MENUNGGU).length;
  const totalPenggajian = payroll.reduce((sum, p) => sum + p.totalGaji, 0);

  const recentRequests = requests
    .filter(r => r.status === STATUS_PENGAJUAN.MENUNGGU)
    .slice(0, 5);

  return (
    <div>
      <PageHeader title="Dashboard HR / Admin" subtitle="Ringkasan aktivitas sistem hari ini" />

      {/* Stats Grid */}
      <div style={gridStyle}>
        <StatCard icon="👥" label="Total Karyawan" value={totalKaryawan} sub="Aktif" color={COLORS.PRIMARY} />
        <StatCard icon="✅" label="Hadir Hari Ini" value={hadirHariIni} sub="Tepat waktu" color={COLORS.SUCCESS} />
        <StatCard icon="⏰" label="Telat Hari Ini" value={telatHariIni} sub="Karyawan terlambat" color={COLORS.WARNING} />
        <StatCard icon="📩" label="Pengajuan Pending" value={pengajuanPending} sub="Menunggu persetujuan" color={COLORS.DANGER} />
        <StatCard icon="💰" label="Total Penggajian Bulan Ini" value={formatRupiah(totalPenggajian)} sub="Estimasi bruto" color="#7C3AED" />
      </div>

      {/* Attendance breakdown today */}
      <SectionCard title="Status Kehadiran Hari Ini">
        <AttendanceBreakdown attendance={todayAtt} employees={employees} />
      </SectionCard>

      {/* Pending requests */}
      <SectionCard title="Pengajuan Menunggu Persetujuan">
        <PendingRequestsTable requests={recentRequests} employees={employees} />
      </SectionCard>
    </div>
  );
}

function AttendanceBreakdown({ attendance, employees }) {
  const statusList = [
    { status: STATUS_KEHADIRAN.TEPAT_WAKTU, color: COLORS.SUCCESS, bg: COLORS.SUCCESS_BG },
    { status: STATUS_KEHADIRAN.TELAT, color: COLORS.WARNING, bg: COLORS.WARNING_BG },
    { status: STATUS_KEHADIRAN.IZIN, color: COLORS.INFO, bg: COLORS.INFO_BG },
    { status: STATUS_KEHADIRAN.ABSEN, color: COLORS.DANGER, bg: COLORS.DANGER_BG },
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
      {statusList.map(({ status, color, bg }) => {
        const count = attendance.filter(a => a.status === status).length;
        return (
          <div key={status} style={{
            flex: '1 1 140px',
            padding: '14px',
            borderRadius: RADIUS.MD,
            backgroundColor: bg,
            textAlign: 'center',
          }}>
            <div style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color }}>{count}</div>
            <div style={{ fontSize: FONT.SIZE_XS, color, fontWeight: FONT.WEIGHT_MEDIUM, marginTop: '4px' }}>{status}</div>
          </div>
        );
      })}
      <div style={{
        flex: '1 1 140px',
        padding: '14px',
        borderRadius: RADIUS.MD,
        backgroundColor: '#F3F4F6',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_SECONDARY }}>
          {employees.length - attendance.filter(a => a.tanggal === hariIni()).length}
        </div>
        <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_SECONDARY, fontWeight: FONT.WEIGHT_MEDIUM, marginTop: '4px' }}>
          Belum Absen
        </div>
      </div>
    </div>
  );
}

function PendingRequestsTable({ requests, employees }) {
  if (!requests.length) {
    return <p style={{ color: COLORS.TEXT_MUTED, fontSize: FONT.SIZE_SM }}>Tidak ada pengajuan menunggu.</p>;
  }

  const getEmp = (id) => employees.find(e => e.id === id);

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: FONT.SIZE_SM }}>
        <thead>
          <tr style={{ backgroundColor: '#F9FAFB', borderBottom: `1px solid ${COLORS.BORDER}` }}>
            {['Karyawan', 'Tipe', 'Tanggal Mulai', 'Alasan'].map(h => (
              <th key={h} style={{ padding: '10px 12px', textAlign: 'left', color: COLORS.TEXT_SECONDARY, fontWeight: FONT.WEIGHT_MEDIUM }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {requests.map(req => {
            const emp = getEmp(req.employeeId);
            return (
              <tr key={req.id} style={{ borderBottom: `1px solid ${COLORS.BORDER}` }}>
                <td style={{ padding: '10px 12px', fontWeight: FONT.WEIGHT_MEDIUM }}>{emp?.nama || '-'}</td>
                <td style={{ padding: '10px 12px', color: COLORS.TEXT_SECONDARY }}>{req.tipe}</td>
                <td style={{ padding: '10px 12px', color: COLORS.TEXT_SECONDARY }}>{req.tanggalMulai}</td>
                <td style={{ padding: '10px 12px', color: COLORS.TEXT_SECONDARY }}>{req.alasan}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ── Shared sub-components ────────────────── */
function PageHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: '24px' }}>
      <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>{title}</h1>
      {subtitle && <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>{subtitle}</p>}
    </div>
  );
}

export function SectionCard({ title, children }) {
  return (
    <div style={{
      backgroundColor: COLORS.BG_WHITE,
      borderRadius: RADIUS.LG,
      border: `1px solid ${COLORS.BORDER}`,
      boxShadow: COLORS.CARD_SHADOW,
      marginBottom: '20px',
      overflow: 'hidden',
    }}>
      <div style={{
        padding: '16px 20px',
        borderBottom: `1px solid ${COLORS.BORDER}`,
        backgroundColor: '#FAFAFA',
      }}>
        <h2 style={{ fontSize: FONT.SIZE_BASE, fontWeight: FONT.WEIGHT_SEMIBOLD, color: COLORS.TEXT_PRIMARY }}>
          {title}
        </h2>
      </div>
      <div style={{ padding: '20px' }}>
        {children}
      </div>
    </div>
  );
}

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
  gap: '16px',
  marginBottom: '24px',
};
