import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { STATUS_TASK } from '../../config/constants.js';
import TaskCard from './TaskCard.jsx';

export default function TaskKanban({ tasks, employees, onTaskClick }) {
  const columns = [
    { title: 'Belum Dikerjakan', status: STATUS_TASK.BELUM, color: '#DC2626', bg: '#FEF2F2' },
    { title: 'Sedang Dikerjakan', status: STATUS_TASK.PROSES, color: '#D97706', bg: '#FFFBEB' },
    { title: 'Selesai', status: STATUS_TASK.SELESAI, color: COLORS.SUCCESS, bg: '#F0FDF4' },
  ];

  return (
    <div style={{ display: 'flex', gap: '20px', overflowX: 'auto', paddingBottom: '16px', minHeight: '60vh' }}>
      {columns.map(col => {
        const colTasks = tasks.filter(t => t.status === col.status);
        
        return (
          <div key={col.status} style={{
            flex: '1 1 300px',
            minWidth: '280px',
            backgroundColor: '#F3F4F6',
            borderRadius: RADIUS.LG,
            display: 'flex',
            flexDirection: 'column',
            border: `1px solid ${COLORS.BORDER}`,
          }}>
            {/* Column Header */}
            <div style={{
              padding: '16px',
              borderBottom: `2px solid ${col.color}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: col.bg,
              borderTopLeftRadius: RADIUS.LG,
              borderTopRightRadius: RADIUS.LG,
            }}>
              <h3 style={{ fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_BOLD, color: col.color, margin: 0 }}>
                {col.title}
              </h3>
              <span style={{
                backgroundColor: 'rgba(0,0,0,0.05)',
                color: col.color,
                padding: '2px 8px',
                borderRadius: RADIUS.FULL,
                fontSize: '0.75rem',
                fontWeight: FONT.WEIGHT_BOLD,
              }}>
                {colTasks.length}
              </span>
            </div>

            {/* Column Body */}
            <div style={{ padding: '16px', flex: 1, overflowY: 'auto' }}>
              {colTasks.length === 0 ? (
                <div style={{ textAlign: 'center', color: COLORS.TEXT_MUTED, fontSize: FONT.SIZE_SM, marginTop: '20px' }}>
                  Tidak ada task
                </div>
              ) : (
                colTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    assignee={employees.find(e => e.id === task.assigneeId)}
                    onClick={onTaskClick}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
