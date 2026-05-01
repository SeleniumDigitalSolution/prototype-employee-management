import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import Badge from '../../components/ui/Badge.jsx';
import { formatTanggalPendek, truncate } from '../../utils/helpers.js';

export default function TaskCard({ task, assignee, onClick }) {
  // Tentukan apakah deadline sudah dekat (kurang dari 2 hari) atau terlewat
  const now = new Date();
  const deadlineDate = new Date(task.deadline);
  const isOverdue = deadlineDate < now && task.status !== 'Selesai';
  const diffDays = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24));
  const isWarning = diffDays >= 0 && diffDays <= 2 && task.status !== 'Selesai';

  return (
    <div
      onClick={() => onClick(task)}
      style={{
        backgroundColor: COLORS.BG_WHITE,
        borderRadius: RADIUS.MD,
        padding: '16px',
        border: `1px solid ${isOverdue ? COLORS.DANGER : isWarning ? COLORS.WARNING : COLORS.BORDER}`,
        boxShadow: COLORS.CARD_SHADOW,
        cursor: 'pointer',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        marginBottom: '12px',
        borderLeft: `4px solid ${getPriorityColor(task.prioritas)}`,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = COLORS.CARD_SHADOW_MD;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = COLORS.CARD_SHADOW;
      }}
    >
      {/* Title & Priority */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
        <h4 style={{ fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_SEMIBOLD, color: COLORS.TEXT_PRIMARY, margin: 0, lineHeight: 1.4 }}>
          {task.judul}
        </h4>
      </div>

      {/* Description */}
      <p style={{ fontSize: '0.8rem', color: COLORS.TEXT_SECONDARY, marginBottom: '12px', lineHeight: 1.5 }}>
        {truncate(task.deskripsi, 80) || <span style={{ fontStyle: 'italic' }}>Tanpa deskripsi</span>}
      </p>

      {/* Assignee & Deadline */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontSize: '0.75rem', color: COLORS.TEXT_MUTED, marginBottom: '2px' }}>Assignee</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '20px', height: '20px', borderRadius: '50%',
              backgroundColor: COLORS.PRIMARY, color: COLORS.BG_WHITE,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.6rem', fontWeight: FONT.WEIGHT_BOLD
            }}>
              {assignee?.fotoPlaceholder || '?'}
            </div>
            <span style={{ fontSize: '0.8rem', color: COLORS.TEXT_PRIMARY, fontWeight: FONT.WEIGHT_MEDIUM }}>
              {assignee?.nama?.split(' ')[0] || 'Unknown'}
            </span>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.75rem', color: COLORS.TEXT_MUTED, marginBottom: '4px' }}>Deadline</div>
          <div style={{
            fontSize: '0.75rem',
            fontWeight: FONT.WEIGHT_SEMIBOLD,
            color: isOverdue ? COLORS.DANGER : isWarning ? COLORS.WARNING_TEXT : COLORS.TEXT_SECONDARY,
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <span>📅</span>
            {formatTanggalPendek(task.deadline)}
          </div>
        </div>
      </div>
    </div>
  );
}

function getPriorityColor(prioritas) {
  switch (prioritas) {
    case 'Tinggi': return COLORS.DANGER;
    case 'Sedang': return COLORS.WARNING;
    case 'Rendah': return COLORS.SUCCESS;
    default: return COLORS.BORDER;
  }
}
