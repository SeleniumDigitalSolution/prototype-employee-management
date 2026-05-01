import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { NAMA_HARI, NAMA_BULAN, STATUS_KEHADIRAN } from '../../config/constants.js';
import { hitungStatistikKehadiran } from '../../utils/helpers.js';
import Badge from '../../components/ui/Badge.jsx';

export default function KalenderBulanan({ employee, attendance }) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  
  // Ambil semua hari di bulan ini
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = Minggu

  // Filter attendance untuk bulan ini
  const monthAtt = attendance.filter(a => {
    const d = new Date(a.tanggal);
    return d.getFullYear() === year && d.getMonth() === month && a.employeeId === employee.id;
  });

  const stats = hitungStatistikKehadiran(monthAtt);
  
  // Total hari kerja di bulan ini (Senin - Jumat)
  let totalHariKerja = 0;
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(year, month, i).getDay();
    if (d !== 0 && d !== 6) totalHariKerja++;
  }

  // Buat blank kotak untuk awal kalender
  const blanks = Array.from({ length: firstDayIndex }).map((_, i) => (
    <div key={`blank-${i}`} style={cellStyleBlank}></div>
  ));

  // Buat kotak untuk setiap hari
  const days = Array.from({ length: daysInMonth }).map((_, i) => {
    const dateNum = i + 1;
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dateNum).padStart(2, '0')}`;
    const dOfWeek = new Date(year, month, dateNum).getDay();
    const isWeekend = dOfWeek === 0 || dOfWeek === 6;
    
    const attRecord = monthAtt.find(a => a.tanggal === dateStr);

    return (
      <div key={dateNum} style={{ ...cellStyle, backgroundColor: isWeekend ? '#F9FAFB' : COLORS.BG_WHITE }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_SEMIBOLD, color: isWeekend ? COLORS.TEXT_MUTED : COLORS.TEXT_PRIMARY }}>
            {dateNum}
          </span>
        </div>
        {attRecord ? (
          <div style={{ textAlign: 'center', marginTop: '4px' }}>
            <Badge label={attRecord.status} size="sm" />
            {attRecord.jamMasuk && (
              <div style={{ fontSize: '0.65rem', color: COLORS.TEXT_MUTED, marginTop: '4px' }}>
                {attRecord.jamMasuk}
              </div>
            )}
          </div>
        ) : (
          !isWeekend && <div style={{ fontSize: '0.65rem', color: COLORS.TEXT_MUTED, textAlign: 'center', marginTop: '8px' }}>Belum ada data</div>
        )}
      </div>
    );
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Profil Singkat jika dilihat oleh Admin/Manager */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.BG_WHITE, padding: '16px', borderRadius: RADIUS.LG, border: `1px solid ${COLORS.BORDER}` }}>
        <div>
          <h2 style={{ fontSize: FONT.SIZE_LG, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>{employee.nama}</h2>
          <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY }}>{employee.jabatan} • {employee.departemen}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <h3 style={{ fontSize: FONT.SIZE_BASE, fontWeight: FONT.WEIGHT_SEMIBOLD, color: COLORS.TEXT_PRIMARY }}>
            {NAMA_BULAN[month]} {year}
          </h3>
        </div>
      </div>

      {/* Statistik */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <StatItem label="Total Hari Kerja" value={totalHariKerja} color={COLORS.PRIMARY} />
        <StatItem label="Hadir (Tepat)" value={stats.tepat} color={COLORS.SUCCESS} />
        <StatItem label="Telat" value={stats.telat} color={COLORS.WARNING} />
        <StatItem label="Izin" value={stats.izin} color={COLORS.INFO} />
        <StatItem label="Absen" value={stats.absen} color={COLORS.DANGER} />
      </div>

      {/* Kalender Grid */}
      <div style={{ backgroundColor: COLORS.BG_WHITE, borderRadius: RADIUS.LG, border: `1px solid ${COLORS.BORDER}`, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', backgroundColor: '#F9FAFB', borderBottom: `1px solid ${COLORS.BORDER}` }}>
          {NAMA_HARI.map(hari => (
            <div key={hari} style={{ padding: '12px', textAlign: 'center', fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_SEMIBOLD, color: COLORS.TEXT_SECONDARY }}>
              {hari.slice(0, 3)}
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', backgroundColor: COLORS.BORDER }}>
          {blanks}
          {days}
        </div>
      </div>
      
    </div>
  );
}

function StatItem({ label, value, color }) {
  return (
    <div style={{ flex: '1 1 120px', backgroundColor: COLORS.BG_WHITE, padding: '16px', borderRadius: RADIUS.MD, border: `1px solid ${COLORS.BORDER}`, borderTop: `4px solid ${color}` }}>
      <div style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>{value}</div>
      <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>{label}</div>
    </div>
  );
}

const cellStyle = {
  minHeight: '100px',
  padding: '8px',
};

const cellStyleBlank = {
  backgroundColor: '#FAFAFA',
  minHeight: '100px',
};
