import { useState } from 'react';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { formatRupiah, paginate } from '../../utils/helpers.js';
import { STATUS_PAYROLL, ROWS_PER_PAGE, LABEL } from '../../config/constants.js';
import Badge from '../../components/ui/Badge.jsx';

export default function PayrollTable({ payroll, employees, onTandaiLunas }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  // Enrich payroll with employee details
  const enrichedData = payroll.map(p => ({
    ...p,
    employee: employees.find(e => e.id === p.employeeId) || {}
  }));

  // Filter based on search term
  const filteredData = enrichedData.filter(item => 
    (item.employee.nama || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (item.employee.departemen || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / ROWS_PER_PAGE);
  const paginatedData = paginate(filteredData, currentPage, ROWS_PER_PAGE);

  return (
    <div style={{ backgroundColor: COLORS.BG_WHITE, borderRadius: RADIUS.LG, border: `1px solid ${COLORS.BORDER}`, overflow: 'hidden' }}>
      {/* Table Header & Search */}
      <div style={{ padding: '16px 20px', borderBottom: `1px solid ${COLORS.BORDER}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: FONT.SIZE_BASE, fontWeight: FONT.WEIGHT_SEMIBOLD, color: COLORS.TEXT_PRIMARY }}>
          Data Penggajian
        </h2>
        <input
          type="text"
          placeholder="Cari nama/departemen..."
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          style={{
            padding: '8px 12px',
            borderRadius: RADIUS.MD,
            border: `1px solid ${COLORS.BORDER}`,
            fontSize: FONT.SIZE_SM,
            outline: 'none',
            minWidth: '200px',
          }}
        />
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: FONT.SIZE_SM }}>
          <thead>
            <tr style={{ backgroundColor: '#F9FAFB', borderBottom: `1px solid ${COLORS.BORDER}` }}>
              <th style={thStyle}>Karyawan</th>
              <th style={thStyle}>Gaji Pokok</th>
              <th style={thStyle}>Kehadiran</th>
              <th style={thStyle}>Potongan</th>
              <th style={thStyle}>Total Gaji</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '30px', color: COLORS.TEXT_MUTED }}>
                  Tidak ada data penggajian ditemukan.
                </td>
              </tr>
            ) : (
              paginatedData.map((item) => (
                <tr key={item.id} style={{ borderBottom: `1px solid ${COLORS.BORDER}` }}>
                  <td style={tdStyle}>
                    <div style={{ fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.TEXT_PRIMARY }}>{item.employee.nama}</div>
                    <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED }}>{item.employee.departemen}</div>
                  </td>
                  <td style={tdStyle}>{formatRupiah(item.gajiPokok)}</td>
                  <td style={tdStyle}>
                    <div style={{ color: COLORS.SUCCESS_TEXT }}>Hadir: {item.jumlahHadir}</div>
                    <div style={{ color: COLORS.DANGER_TEXT, fontSize: FONT.SIZE_XS }}>Absen/Telat: {item.jumlahAbsen}</div>
                  </td>
                  <td style={{ ...tdStyle, color: COLORS.DANGER }}>- {formatRupiah(item.potongan)}</td>
                  <td style={{ ...tdStyle, fontWeight: FONT.WEIGHT_BOLD }}>{formatRupiah(item.totalGaji)}</td>
                  <td style={tdStyle}><Badge label={item.status} /></td>
                  <td style={tdStyle}>
                    {item.status !== STATUS_PAYROLL.LUNAS && (
                      <button
                        onClick={() => onTandaiLunas(item.id)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: RADIUS.SM,
                          border: `1px solid ${COLORS.SUCCESS}`,
                          backgroundColor: COLORS.SUCCESS_BG,
                          color: COLORS.SUCCESS_TEXT,
                          fontSize: FONT.SIZE_XS,
                          fontWeight: FONT.WEIGHT_MEDIUM,
                          cursor: 'pointer',
                        }}
                      >
                        {LABEL.TANDAI_LUNAS}
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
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
  whiteSpace: 'nowrap',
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
