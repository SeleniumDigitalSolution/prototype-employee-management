import { useState } from 'react';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { PRIORITAS_OPTIONS, LABEL, STATUS_TASK } from '../../config/constants.js';
import { generateId } from '../../utils/helpers.js';

export default function TaskForm({ employees, currentUser, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    judul: '',
    deskripsi: '',
    assigneeId: '',
    deadline: '',
    prioritas: PRIORITAS_OPTIONS[1], // default Sedang
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.submitter?.blur(); // prevent form submission reload
    e.preventDefault();
    
    // Validasi
    const newErrors = {};
    if (!formData.judul.trim()) newErrors.judul = 'Judul wajib diisi';
    if (!formData.assigneeId) newErrors.assigneeId = 'Assignee wajib dipilih';
    if (!formData.deadline) newErrors.deadline = 'Deadline wajib diisi';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newTask = {
      id: generateId('TSK'),
      ...formData,
      status: STATUS_TASK.BELUM,
      komentar: '',
      createdBy: currentUser.id,
    };

    onSubmit(newTask);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      <div>
        <label style={labelStyle}>Judul Task *</label>
        <input
          type="text"
          name="judul"
          value={formData.judul}
          onChange={handleChange}
          style={{ ...inputStyle, borderColor: errors.judul ? COLORS.DANGER : COLORS.BORDER }}
          placeholder="Masukkan judul task"
        />
        {errors.judul && <div style={errorStyle}>{errors.judul}</div>}
      </div>

      <div>
        <label style={labelStyle}>Deskripsi</label>
        <textarea
          name="deskripsi"
          value={formData.deskripsi}
          onChange={handleChange}
          style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
          placeholder="Jelaskan detail task..."
        />
      </div>

      <div>
        <label style={labelStyle}>Assignee (Penerima Tugas) *</label>
        <select
          name="assigneeId"
          value={formData.assigneeId}
          onChange={handleChange}
          style={{ ...inputStyle, borderColor: errors.assigneeId ? COLORS.DANGER : COLORS.BORDER }}
        >
          <option value="">— Pilih Karyawan —</option>
          {employees.map(emp => (
            <option key={emp.id} value={emp.id}>{emp.nama} ({emp.jabatan})</option>
          ))}
        </select>
        {errors.assigneeId && <div style={errorStyle}>{errors.assigneeId}</div>}
      </div>

      <div style={{ display: 'flex', gap: '16px' }}>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Deadline *</label>
          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            style={{ ...inputStyle, borderColor: errors.deadline ? COLORS.DANGER : COLORS.BORDER }}
          />
          {errors.deadline && <div style={errorStyle}>{errors.deadline}</div>}
        </div>
        
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Prioritas</label>
          <select
            name="prioritas"
            value={formData.prioritas}
            onChange={handleChange}
            style={inputStyle}
          >
            {PRIORITAS_OPTIONS.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
        <button type="button" onClick={onCancel} style={btnCancelStyle}>
          {LABEL.BATAL}
        </button>
        <button type="submit" style={btnSubmitStyle}>
          {LABEL.SIMPAN}
        </button>
      </div>

    </form>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: FONT.SIZE_SM,
  fontWeight: FONT.WEIGHT_MEDIUM,
  color: COLORS.TEXT_PRIMARY,
  marginBottom: '6px',
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: RADIUS.MD,
  border: `1px solid ${COLORS.BORDER}`,
  fontSize: FONT.SIZE_SM,
  outline: 'none',
  fontFamily: 'inherit',
};

const errorStyle = {
  color: COLORS.DANGER,
  fontSize: '0.75rem',
  marginTop: '4px',
};

const btnCancelStyle = {
  padding: '10px 16px',
  borderRadius: RADIUS.MD,
  border: `1px solid ${COLORS.BORDER}`,
  backgroundColor: COLORS.BG_WHITE,
  color: COLORS.TEXT_SECONDARY,
  fontSize: FONT.SIZE_SM,
  fontWeight: FONT.WEIGHT_MEDIUM,
  cursor: 'pointer',
};

const btnSubmitStyle = {
  padding: '10px 16px',
  borderRadius: RADIUS.MD,
  border: 'none',
  backgroundColor: COLORS.PRIMARY,
  color: COLORS.TEXT_WHITE,
  fontSize: FONT.SIZE_SM,
  fontWeight: FONT.WEIGHT_MEDIUM,
  cursor: 'pointer',
};
