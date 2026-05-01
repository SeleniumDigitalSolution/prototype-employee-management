import { useState } from 'react';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { TIPE_PENGAJUAN_OPTIONS, TIPE_PENGAJUAN, LABEL, STATUS_PENGAJUAN } from '../../config/constants.js';
import { generateId } from '../../utils/helpers.js';

export default function PengajuanForm({ currentUser, employees, shifts, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    tipe: TIPE_PENGAJUAN_OPTIONS[0],
    tanggalMulai: '',
    tanggalSelesai: '',
    alasan: '',
    namaFile: '',
    tukarDengan: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, namaFile: file.name }));
      if (errors.namaFile) setErrors(prev => ({ ...prev, namaFile: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.tanggalMulai) newErrors.tanggalMulai = 'Tanggal wajib diisi';
    
    if (formData.tipe !== TIPE_PENGAJUAN.SHIFT_SWAP && !formData.tanggalSelesai) {
      newErrors.tanggalSelesai = 'Tanggal selesai wajib diisi';
    }
    
    if (!formData.alasan.trim()) newErrors.alasan = 'Alasan wajib diisi';

    if (formData.tipe === TIPE_PENGAJUAN.SAKIT && !formData.namaFile) {
      newErrors.namaFile = 'Surat keterangan sakit wajib diunggah';
    }

    if (formData.tipe === TIPE_PENGAJUAN.SHIFT_SWAP && !formData.tukarDengan) {
      newErrors.tukarDengan = 'Rekan pengganti wajib dipilih';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const requestData = {
      id: generateId('REQ'),
      employeeId: currentUser.id,
      tipe: formData.tipe,
      tanggalMulai: formData.tanggalMulai,
      tanggalSelesai: formData.tipe === TIPE_PENGAJUAN.SHIFT_SWAP ? formData.tanggalMulai : formData.tanggalSelesai,
      alasan: formData.alasan,
      status: STATUS_PENGAJUAN.MENUNGGU,
      alasanPenolakan: '',
      createdAt: new Date().toISOString(),
      namaFile: formData.tipe === TIPE_PENGAJUAN.SAKIT ? formData.namaFile : null,
      tukarDengan: formData.tipe === TIPE_PENGAJUAN.SHIFT_SWAP ? formData.tukarDengan : null,
    };

    onSubmit(requestData);
  };

  const rekanList = employees.filter(e => e.id !== currentUser.id);

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <label style={labelStyle}>Tipe Pengajuan *</label>
        <select
          name="tipe"
          value={formData.tipe}
          onChange={(e) => {
            handleChange(e);
            setErrors({}); // reset errors on type change
          }}
          style={inputStyle}
        >
          {TIPE_PENGAJUAN_OPTIONS.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {formData.tipe === TIPE_PENGAJUAN.SHIFT_SWAP ? (
        <>
          <div>
            <label style={labelStyle}>Tanggal Shift yang Ditukar *</label>
            <input
              type="date"
              name="tanggalMulai"
              value={formData.tanggalMulai}
              onChange={handleChange}
              style={{ ...inputStyle, borderColor: errors.tanggalMulai ? COLORS.DANGER : COLORS.BORDER }}
            />
            {errors.tanggalMulai && <div style={errorStyle}>{errors.tanggalMulai}</div>}
          </div>
          <div>
            <label style={labelStyle}>Pilih Rekan Pengganti *</label>
            <select
              name="tukarDengan"
              value={formData.tukarDengan}
              onChange={handleChange}
              style={{ ...inputStyle, borderColor: errors.tukarDengan ? COLORS.DANGER : COLORS.BORDER }}
            >
              <option value="">— Pilih Rekan —</option>
              {rekanList.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.nama} ({emp.jabatan})</option>
              ))}
            </select>
            {errors.tukarDengan && <div style={errorStyle}>{errors.tukarDengan}</div>}
          </div>
        </>
      ) : (
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Mulai Tanggal *</label>
            <input
              type="date"
              name="tanggalMulai"
              value={formData.tanggalMulai}
              onChange={handleChange}
              style={{ ...inputStyle, borderColor: errors.tanggalMulai ? COLORS.DANGER : COLORS.BORDER }}
            />
            {errors.tanggalMulai && <div style={errorStyle}>{errors.tanggalMulai}</div>}
          </div>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Sampai Tanggal *</label>
            <input
              type="date"
              name="tanggalSelesai"
              value={formData.tanggalSelesai}
              onChange={handleChange}
              style={{ ...inputStyle, borderColor: errors.tanggalSelesai ? COLORS.DANGER : COLORS.BORDER }}
            />
            {errors.tanggalSelesai && <div style={errorStyle}>{errors.tanggalSelesai}</div>}
          </div>
        </div>
      )}

      {formData.tipe === TIPE_PENGAJUAN.SAKIT && (
        <div>
          <label style={labelStyle}>Surat Keterangan Dokter (Foto) *</label>
          <input
            type="file"
            accept="image/*,.pdf"
            onChange={handleFileChange}
            style={{ ...inputStyle, borderColor: errors.namaFile ? COLORS.DANGER : COLORS.BORDER, padding: '8px' }}
          />
          {errors.namaFile && <div style={errorStyle}>{errors.namaFile}</div>}
        </div>
      )}

      <div>
        <label style={labelStyle}>Alasan *</label>
        <textarea
          name="alasan"
          value={formData.alasan}
          onChange={handleChange}
          style={{ ...inputStyle, minHeight: '80px', resize: 'vertical', borderColor: errors.alasan ? COLORS.DANGER : COLORS.BORDER }}
          placeholder="Berikan alasan detail..."
        />
        {errors.alasan && <div style={errorStyle}>{errors.alasan}</div>}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
        <button type="button" onClick={onCancel} style={btnCancelStyle}>{LABEL.BATAL}</button>
        <button type="submit" style={btnSubmitStyle}>{LABEL.KIRIM}</button>
      </div>
    </form>
  );
}

const labelStyle = { display: 'block', fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.TEXT_PRIMARY, marginBottom: '6px' };
const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: RADIUS.MD, border: `1px solid ${COLORS.BORDER}`, fontSize: FONT.SIZE_SM, outline: 'none', fontFamily: 'inherit' };
const errorStyle = { color: COLORS.DANGER, fontSize: '0.75rem', marginTop: '4px' };
const btnCancelStyle = { padding: '10px 16px', borderRadius: RADIUS.MD, border: `1px solid ${COLORS.BORDER}`, backgroundColor: COLORS.BG_WHITE, color: COLORS.TEXT_SECONDARY, fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_MEDIUM, cursor: 'pointer' };
const btnSubmitStyle = { padding: '10px 16px', borderRadius: RADIUS.MD, border: 'none', backgroundColor: COLORS.PRIMARY, color: COLORS.TEXT_WHITE, fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_MEDIUM, cursor: 'pointer' };
