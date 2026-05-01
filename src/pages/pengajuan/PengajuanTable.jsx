import { useState } from 'react';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { STATUS_PENGAJUAN, ROWS_PER_PAGE } from '../../config/constants.js';
import { formatTanggalPendek, paginate } from '../../utils/helpers.js';
import Badge from '../../components/ui/Badge.jsx';

export default function PengajuanTable({ requests, employees, isAdminOrManager, onSetujui, onTolak }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState('');

  const enrichedData = requests.map(req => ({
    ...req,
    employee: employees.find(e => e.id === req.employeeId) || {},
    rekanPengganti: req.tukarDengan ? employees.find(e => e.id === req.tukarDengan) : null,
  }));

  const filteredData = filterStatus 
    ? enrichedData.filter(r => r.status === filterStatus)
    : enrichedData;

  const totalPages = Math.ceil(filteredData.length / ROWS_PER_PAGE);
  const paginatedData = paginate(filteredData, currentPage, ROWS_PER_PAGE);

  return (
    <div style={{ backgroundColor: COLORS.BG_WHITE, borderRadius: RADIUS.LG, border: `1px solid ${COLORS.BORDER}`, overflow: 'hidden' }}>
      
      <div style={{ padding: '16px 20px', borderBottom: `1px solid ${COLORS.BORDER}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: FONT.SIZE_BASE, fontWeight: FONT.WEIGHT_SEMIBOLD, color: COLORS.TEXT_PRIMARY }}>Daftar Pengajuan</h2>
        <select
          value={filterStatus}
          onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
          style={{ padding: '8px 12px', borderRadius: RADIUS.MD, border: `1px solid ${COLORS.BORDER}`, fontSize: FONT.SIZE_SM, outline: 'none' }}
        >
          <option value="">Semua Status</option>
          <option value={STATUS_PENGAJUAN.MENUNGGU}>Menunggu</option>
          <option value={STATUS_PENGAJUAN.DISETUJUI}>Disetujui</option>
          <option value={STATUS_PENGAJUAN.DITOLAK}>Ditolak</option>
        </select>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: FONT.SIZE_SM }}>
          <thead>
            <tr style={{ backgroundColor: '#F9FAFB', borderBottom: `1px solid ${COLORS.BORDER}` }}>
              <th style={thStyle}>Karyawan</th>
              <th style={thStyle}>Tipe / Detail</th>
              <th style={thStyle}>Tanggal</th>
              <th style={thStyle}>Alasan</th>
              <th style={thStyle}>Status</th>
              {isAdminOrManager && <th style={{ ...thStyle, textAlign: 'center' }}>Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: '30px', color: COLORS.TEXT_MUTED }}>Tidak ada pengajuan ditemukan.</td></tr>
            ) : (
              paginatedData.map(req => (
                <tr key={req.id} style={{ borderBottom: `1px solid ${COLORS.BORDER}` }}>
                  <td style={tdStyle}>
                    <div style={{ fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.TEXT_PRIMARY }}>{req.employee.nama}</div>
                    <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED }}>{req.employee.departemen}</div>
                  </td>
                  <td style={tdStyle}>
                    <div style={{ fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.PRIMARY_DARK }}>{req.tipe}</div>
                    {req.rekanPengganti && <div style={{ fontSize: '0.75rem', color: COLORS.TEXT_SECONDARY, marginTop: '2px' }}>Tukar dgn: {req.rekanPengganti.nama}</div>}
                    {req.namaFile && <div style={{ fontSize: '0.75rem', color: COLORS.INFO_TEXT, marginTop: '2px' }}>📎 {req.namaFile}</div>}
                  </td>
                  <td style={{ ...tdStyle, whiteSpace: 'nowrap' }}>
                    {formatTanggalPendek(req.tanggalMulai)}
                    {req.tanggalMulai !== req.tanggalSelesai && ` - ${formatTanggalPendek(req.tanggalSelesai)}`}
                  </td>
                  <td style={{ ...tdStyle, maxWidth: '200px' }}>
                    <div style={{ color: COLORS.TEXT_SECONDARY, whiteSpace: 'normal' }}>{req.alasan}</div>
                    {req.alasanPenolakan && (
                      <div style={{ fontSize: '0.75rem', color: COLORS.DANGER, marginTop: '4px', fontStyle: 'italic' }}>
                        Ditolak karena: {req.alasanPenolakan}
                      </div>
                    )}
                  </td>
                  <td style={tdStyle}><Badge label={req.status} /></td>
                  
                  {isAdminOrManager && (
                    <td style={{ ...tdStyle, textAlign: 'center' }}>
                      {req.status === STATUS_PENGAJUAN.MENUNGGU ? (
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                          <button onClick={() => onSetujui(req.id)} style={{ ...actionBtnStyle, backgroundColor: COLORS.SUCCESS_BG, color: COLORS.SUCCESS_TEXT, border: `1px solid ${COLORS.SUCCESS}` }}>
                            ✓
                          </button>
                          <button onClick={() => onTolak(req.id)} style={{ ...actionBtnStyle, backgroundColor: COLORS.DANGER_BG, color: COLORS.DANGER_TEXT, border: `1px solid ${COLORS.DANGER}` }}>
                            ✕
                          </button>
                        </div>
                      ) : (
                        <span style={{ fontSize: '0.75rem', color: COLORS.TEXT_MUTED }}>Selesai</span>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 20px', borderTop: `1px solid ${COLORS.BORDER}` }}>
          <span style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY }}>Hal {currentPage} dr {totalPages}</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} style={pageBtnStyle(currentPage === 1)}>Prev</button>
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} style={pageBtnStyle(currentPage === totalPages)}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
}

const thStyle = { padding: '12px 20px', color: COLORS.TEXT_SECONDARY, fontWeight: FONT.WEIGHT_SEMIBOLD };
const tdStyle = { padding: '12px 20px', color: COLORS.TEXT_SECONDARY, verticalAlign: 'top' };
const actionBtnStyle = { width: '28px', height: '28px', borderRadius: RADIUS.SM, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontWeight: 'bold' };
const pageBtnStyle = (disabled) => ({ padding: '6px 12px', borderRadius: RADIUS.MD, border: `1px solid ${COLORS.BORDER}`, backgroundColor: disabled ? '#F9FAFB' : COLORS.BG_WHITE, color: disabled ? COLORS.TEXT_MUTED : COLORS.TEXT_PRIMARY, fontSize: FONT.SIZE_SM, cursor: disabled ? 'not-allowed' : 'pointer' });
