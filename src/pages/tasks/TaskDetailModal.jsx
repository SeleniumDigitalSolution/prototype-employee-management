import { useState } from 'react';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { STATUS_TASK_OPTIONS, LABEL } from '../../config/constants.js';
import Badge from '../../components/ui/Badge.jsx';

export default function TaskDetailModal({ task, assignee, currentUser, onClose, onUpdate }) {
  const [status, setStatus] = useState(task.status);
  const [komentar, setKomentar] = useState(task.komentar || '');

  const handleSave = () => {
    onUpdate({ ...task, status, komentar });
  };

  return (
    <div style={{ padding: '4px' }}>
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: FONT.SIZE_LG, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY, marginBottom: '8px' }}>
          {task.judul}
        </h3>
        <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, lineHeight: 1.5 }}>
          {task.deskripsi || <span style={{ fontStyle: 'italic' }}>Tanpa deskripsi</span>}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px', padding: '12px', backgroundColor: '#F9FAFB', borderRadius: RADIUS.MD }}>
        <div>
          <div style={{ fontSize: '0.75rem', color: COLORS.TEXT_MUTED }}>Assignee</div>
          <div style={{ fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.TEXT_PRIMARY }}>{assignee?.nama}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', color: COLORS.TEXT_MUTED }}>Deadline</div>
          <div style={{ fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.DANGER }}>{task.deadline}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', color: COLORS.TEXT_MUTED }}>Prioritas</div>
          <div style={{ marginTop: '4px' }}><Badge label={task.prioritas} /></div>
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', color: COLORS.TEXT_MUTED }}>Dibuat Oleh</div>
          <div style={{ fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.TEXT_PRIMARY }}>ID: {task.createdBy}</div>
        </div>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={labelStyle}>Status Task</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={inputStyle}
        >
          {STATUS_TASK_OPTIONS.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <label style={labelStyle}>Respons / Komentar</label>
        <textarea
          value={komentar}
          onChange={(e) => setKomentar(e.target.value)}
          style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
          placeholder="Tulis update atau kendala..."
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
        <button onClick={onClose} style={btnCancelStyle}>{LABEL.BATAL}</button>
        <button onClick={handleSave} style={btnSubmitStyle}>{LABEL.SIMPAN}</button>
      </div>
    </div>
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
};

const btnCancelStyle = {
  padding: '8px 16px',
  borderRadius: RADIUS.MD,
  border: `1px solid ${COLORS.BORDER}`,
  backgroundColor: COLORS.BG_WHITE,
  color: COLORS.TEXT_SECONDARY,
  fontSize: FONT.SIZE_SM,
  cursor: 'pointer',
};

const btnSubmitStyle = {
  padding: '8px 16px',
  borderRadius: RADIUS.MD,
  border: 'none',
  backgroundColor: COLORS.PRIMARY,
  color: COLORS.TEXT_WHITE,
  fontSize: FONT.SIZE_SM,
  cursor: 'pointer',
};
