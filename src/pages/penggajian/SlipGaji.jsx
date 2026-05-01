import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { formatRupiah } from '../../utils/helpers.js';
import { NAMA_BULAN } from '../../config/constants.js';

export default function SlipGaji({ payroll, employee }) {
  if (!payroll || !employee) {
    return (
      <div style={{ padding: '20px', color: COLORS.TEXT_MUTED }}>
        Data slip gaji tidak ditemukan.
      </div>
    );
  }

  const bulanNama = NAMA_BULAN[payroll.bulan - 1];
  const gajiHarian = Math.round(employee.gajiPokok / 22);

  return (
    <div style={{
      backgroundColor: COLORS.BG_WHITE,
      borderRadius: RADIUS.LG,
      border: `1px solid ${COLORS.BORDER}`,
      boxShadow: COLORS.CARD_SHADOW,
      maxWidth: '600px',
      margin: '0 auto',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '24px', borderBottom: `1px solid ${COLORS.BORDER}`, backgroundColor: '#FAFAFA', textAlign: 'center' }}>
        <h2 style={{ fontSize: FONT.SIZE_XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>Slip Gaji Karyawan</h2>
        <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>
          Periode: {bulanNama} {payroll.tahun}
        </p>
      </div>

      {/* Info Karyawan */}
      <div style={{ padding: '20px 24px', borderBottom: `1px dashed ${COLORS.BORDER}` }}>
        <div style={rowStyle}>
          <span style={labelStyle}>Nama Karyawan</span>
          <span style={valueStyle}>{employee.nama}</span>
        </div>
        <div style={rowStyle}>
          <span style={labelStyle}>ID / Jabatan</span>
          <span style={valueStyle}>{employee.id} — {employee.jabatan}</span>
        </div>
        <div style={rowStyle}>
          <span style={labelStyle}>Departemen</span>
          <span style={valueStyle}>{employee.departemen}</span>
        </div>
      </div>

      {/* Rincian Penghasilan & Potongan */}
      <div style={{ padding: '20px 24px', borderBottom: `1px solid ${COLORS.BORDER}` }}>
        <h3 style={{ fontSize: FONT.SIZE_BASE, fontWeight: FONT.WEIGHT_SEMIBOLD, marginBottom: '16px', color: COLORS.TEXT_PRIMARY }}>Rincian Gaji</h3>
        
        {/* Penghasilan */}
        <div style={{ marginBottom: '16px' }}>
          <div style={rowStyle}>
            <span style={labelStyle}>Gaji Pokok</span>
            <span style={valueStyle}>{formatRupiah(employee.gajiPokok)}</span>
          </div>
        </div>

        {/* Kehadiran Info */}
        <div style={{ padding: '12px', backgroundColor: '#F9FAFB', borderRadius: RADIUS.SM, marginBottom: '16px', fontSize: FONT.SIZE_SM }}>
          <div style={rowStyle}>
            <span style={{ color: COLORS.TEXT_SECONDARY }}>Jumlah Hari Hadir</span>
            <span>{payroll.jumlahHadir} hari</span>
          </div>
          <div style={{ ...rowStyle, marginTop: '8px' }}>
            <span style={{ color: COLORS.TEXT_SECONDARY }}>Jumlah Hari Absen</span>
            <span>{payroll.jumlahAbsen} hari</span>
          </div>
        </div>

        {/* Potongan */}
        <div style={{ borderTop: `1px solid ${COLORS.BORDER}`, paddingTop: '16px' }}>
          <div style={rowStyle}>
            <span style={{ color: COLORS.DANGER_TEXT, fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_MEDIUM }}>
              Potongan Absen ({payroll.jumlahAbsen} hari × {formatRupiah(gajiHarian)})
            </span>
            <span style={{ color: COLORS.DANGER, fontWeight: FONT.WEIGHT_MEDIUM }}>
              - {formatRupiah(payroll.potongan)}
            </span>
          </div>
        </div>
      </div>

      {/* Total */}
      <div style={{ padding: '24px', backgroundColor: COLORS.PRIMARY_LIGHT }}>
        <div style={{ ...rowStyle, marginBottom: 0 }}>
          <span style={{ fontSize: FONT.SIZE_LG, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.PRIMARY_DARK }}>Total Gaji Bersih (Take Home Pay)</span>
          <span style={{ fontSize: FONT.SIZE_XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.PRIMARY_DARK }}>{formatRupiah(payroll.totalGaji)}</span>
        </div>
        <div style={{ textAlign: 'right', marginTop: '8px' }}>
          <span style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: RADIUS.FULL,
            backgroundColor: payroll.status === 'Lunas' ? COLORS.SUCCESS_BG : COLORS.WARNING_BG,
            color: payroll.status === 'Lunas' ? COLORS.SUCCESS_TEXT : COLORS.WARNING_TEXT,
            fontSize: FONT.SIZE_XS,
            fontWeight: FONT.WEIGHT_BOLD,
          }}>
            Status: {payroll.status}
          </span>
        </div>
      </div>
    </div>
  );
}

const rowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '8px',
};

const labelStyle = {
  color: COLORS.TEXT_SECONDARY,
  fontSize: FONT.SIZE_SM,
};

const valueStyle = {
  color: COLORS.TEXT_PRIMARY,
  fontSize: FONT.SIZE_SM,
  fontWeight: FONT.WEIGHT_MEDIUM,
};
