import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { useData } from '../../context/DataContext.jsx';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { ROLES, LABEL } from '../../config/constants.js';
import { hitungStatistikKehadiran } from '../../utils/helpers.js';
import KalenderBulanan from './KalenderBulanan.jsx';

export default function HariKerjaPage() {
  const { user } = useAuth();
  const { employees, attendance } = useData();
  
  const isAdmin = user?.role === ROLES.ADMIN;
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(isAdmin ? null : user.id);

  // Jika user bukan Admin, langsung tampilkan kalender miliknya
  if (!isAdmin) {
    return (
      <div>
        <PageHeader title="Hari Kerja Saya" subtitle="Rincian kalender kehadiran bulan ini" />
        <KalenderBulanan employee={user} attendance={attendance} />
      </div>
    );
  }

  // Jika sedang melihat kalender karyawan tertentu (Admin mode)
  if (selectedEmployeeId) {
    const emp = employees.find(e => e.id === selectedEmployeeId);
    return (
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <button
            onClick={() => setSelectedEmployeeId(null)}
            style={{
              background: 'none',
              border: `1px solid ${COLORS.BORDER}`,
              borderRadius: RADIUS.MD,
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: FONT.SIZE_SM,
              color: COLORS.TEXT_SECONDARY,
              backgroundColor: COLORS.BG_WHITE,
            }}
          >
            ← Kembali
          </button>
          <div>
            <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>Rincian Kalender</h1>
            <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY }}>Melihat kalender untuk {emp?.nama}</p>
          </div>
        </div>
        <KalenderBulanan employee={emp} attendance={attendance} />
      </div>
    );
  }

  // Tampilan Utama Admin: Tabel Rekapitulasi
  return (
    <div>
      <PageHeader title="Rekapitulasi Hari Kerja" subtitle="Ringkasan kehadiran seluruh karyawan bulan ini" />
      
      <div style={{ backgroundColor: COLORS.BG_WHITE, borderRadius: RADIUS.LG, border: `1px solid ${COLORS.BORDER}`, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: FONT.SIZE_SM }}>
            <thead>
              <tr style={{ backgroundColor: '#F9FAFB', borderBottom: `1px solid ${COLORS.BORDER}` }}>
                <th style={thStyle}>Karyawan</th>
                <th style={thStyle}>Total Hadir</th>
                <th style={thStyle}>Telat</th>
                <th style={thStyle}>Izin</th>
                <th style={thStyle}>Absen</th>
                <th style={thStyle}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => {
                // Filter absensi bulan ini saja
                const now = new Date();
                const year = now.getFullYear();
                const month = now.getMonth();
                const monthAtt = attendance.filter(a => {
                  const d = new Date(a.tanggal);
                  return d.getFullYear() === year && d.getMonth() === month && a.employeeId === emp.id;
                });
                
                const stats = hitungStatistikKehadiran(monthAtt);

                return (
                  <tr key={emp.id} style={{ borderBottom: `1px solid ${COLORS.BORDER}` }}>
                    <td style={tdStyle}>
                      <div style={{ fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.TEXT_PRIMARY }}>{emp.nama}</div>
                      <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED }}>{emp.jabatan}</div>
                    </td>
                    <td style={{ ...tdStyle, color: COLORS.SUCCESS_TEXT, fontWeight: FONT.WEIGHT_MEDIUM }}>{stats.tepat + stats.telat} Hari</td>
                    <td style={{ ...tdStyle, color: COLORS.WARNING_TEXT }}>{stats.telat} Hari</td>
                    <td style={{ ...tdStyle, color: COLORS.INFO_TEXT }}>{stats.izin} Hari</td>
                    <td style={{ ...tdStyle, color: COLORS.DANGER_TEXT }}>{stats.absen} Hari</td>
                    <td style={tdStyle}>
                      <button
                        onClick={() => setSelectedEmployeeId(emp.id)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: RADIUS.SM,
                          border: `1px solid ${COLORS.PRIMARY}`,
                          backgroundColor: COLORS.PRIMARY_LIGHT,
                          color: COLORS.PRIMARY_DARK,
                          fontSize: FONT.SIZE_XS,
                          fontWeight: FONT.WEIGHT_MEDIUM,
                          cursor: 'pointer',
                        }}
                      >
                        Lihat Kalender
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PageHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: '24px' }}>
      <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>{title}</h1>
      {subtitle && <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>{subtitle}</p>}
    </div>
  );
}

const thStyle = {
  padding: '12px 20px',
  color: COLORS.TEXT_SECONDARY,
  fontWeight: FONT.WEIGHT_SEMIBOLD,
};

const tdStyle = {
  padding: '12px 20px',
  color: COLORS.TEXT_SECONDARY,
};
