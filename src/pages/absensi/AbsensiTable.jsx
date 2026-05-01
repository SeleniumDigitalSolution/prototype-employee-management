import { useState } from 'react';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { ROWS_PER_PAGE, LABEL } from '../../config/constants.js';
import { paginate, formatTanggalPendek } from '../../utils/helpers.js';
import Badge from '../../components/ui/Badge.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';

export default function AbsensiTable({ data }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / ROWS_PER_PAGE);
  const paginatedData = paginate(data, currentPage, ROWS_PER_PAGE);

  if (data.length === 0) {
    return (
      <div style={{ backgroundColor: COLORS.BG_WHITE, borderRadius: RADIUS.LG, border: `1px solid ${COLORS.BORDER}` }}>
        <EmptyState message="Tidak ada data absensi ditemukan" />
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: COLORS.BG_WHITE, borderRadius: RADIUS.LG, border: `1px solid ${COLORS.BORDER}`, overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: FONT.SIZE_SM }}>
          <thead>
            <tr style={{ backgroundColor: '#F9FAFB', borderBottom: `1px solid ${COLORS.BORDER}` }}>
              <th style={thStyle}>Karyawan</th>
              <th style={thStyle}>Departemen</th>
              <th style={thStyle}>Tanggal</th>
              <th style={thStyle}>Jam Masuk</th>
              <th style={thStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.id} style={{ borderBottom: `1px solid ${COLORS.BORDER}` }}>
                <td style={tdStyle}>
                  <div style={{ fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.TEXT_PRIMARY }}>{item.employee?.nama}</div>
                  <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED }}>{item.employee?.jabatan}</div>
                </td>
                <td style={tdStyle}>{item.employee?.departemen}</td>
                <td style={tdStyle}>{formatTanggalPendek(item.tanggal)}</td>
                <td style={tdStyle}>{item.jamMasuk || '-'}</td>
                <td style={tdStyle}><Badge label={item.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', borderTop: `1px solid ${COLORS.BORDER}` }}>
          <span style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY }}>
            Halaman {currentPage} dari {totalPages}
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              style={pageBtnStyle(currentPage === 1)}
            >
              Sebelumnya
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              style={pageBtnStyle(currentPage === totalPages)}
            >
              Selanjutnya
            </button>
          </div>
        </div>
      )}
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

const pageBtnStyle = (disabled) => ({
  padding: '6px 12px',
  borderRadius: RADIUS.MD,
  border: `1px solid ${COLORS.BORDER}`,
  backgroundColor: disabled ? '#F9FAFB' : COLORS.BG_WHITE,
  color: disabled ? COLORS.TEXT_MUTED : COLORS.TEXT_PRIMARY,
  fontSize: FONT.SIZE_SM,
  cursor: disabled ? 'not-allowed' : 'pointer',
});
