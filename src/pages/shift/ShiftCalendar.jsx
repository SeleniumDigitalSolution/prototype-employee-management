import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { SHIFT_OPTIONS, SHIFT_DETAILS } from '../../config/constants.js';
import Badge from '../../components/ui/Badge.jsx';

export default function ShiftCalendar({ employees, shifts, weekDates, isEditable, onAssignShift }) {
  const getShiftForEmployeeAndDate = (empId, dateStr) => {
    return shifts.find(s => s.employeeId === empId && s.tanggal === dateStr);
  };

  return (
    <div style={{ backgroundColor: COLORS.BG_WHITE, borderRadius: RADIUS.LG, border: `1px solid ${COLORS.BORDER}`, overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', fontSize: FONT.SIZE_SM }}>
          <thead>
            <tr style={{ backgroundColor: '#F9FAFB', borderBottom: `1px solid ${COLORS.BORDER}` }}>
              <th style={{ ...thStyle, textAlign: 'left', minWidth: '200px' }}>Karyawan</th>
              {weekDates.map(date => {
                const d = new Date(date);
                const hari = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'][d.getDay()];
                const tgl = d.getDate();
                const isToday = new Date().toISOString().split('T')[0] === date;
                return (
                  <th key={date} style={{ ...thStyle, minWidth: '120px', backgroundColor: isToday ? '#EFF6FF' : 'transparent' }}>
                    <div style={{ color: isToday ? COLORS.PRIMARY : COLORS.TEXT_SECONDARY }}>{hari}</div>
                    <div style={{ fontSize: FONT.SIZE_LG, color: isToday ? COLORS.PRIMARY_DARK : COLORS.TEXT_PRIMARY }}>{tgl}</div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ padding: '30px', color: COLORS.TEXT_MUTED }}>Tidak ada karyawan untuk ditampilkan.</td>
              </tr>
            ) : (
              employees.map(emp => (
                <tr key={emp.id} style={{ borderBottom: `1px solid ${COLORS.BORDER}` }}>
                  <td style={{ ...tdStyle, textAlign: 'left' }}>
                    <div style={{ fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.TEXT_PRIMARY }}>{emp.nama}</div>
                    <div style={{ fontSize: FONT.SIZE_XS, color: COLORS.TEXT_MUTED }}>{emp.jabatan}</div>
                  </td>
                  {weekDates.map(date => {
                    const shiftRecord = getShiftForEmployeeAndDate(emp.id, date);
                    const isToday = new Date().toISOString().split('T')[0] === date;
                    
                    return (
                      <td key={date} style={{ ...tdStyle, backgroundColor: isToday ? '#F8FAFC' : 'transparent' }}>
                        {isEditable ? (
                          <select
                            value={shiftRecord?.shift || ''}
                            onChange={(e) => onAssignShift(emp.id, date, e.target.value)}
                            style={{
                              width: '100%',
                              padding: '6px 8px',
                              borderRadius: RADIUS.SM,
                              border: `1px solid ${shiftRecord ? COLORS.BORDER_FOCUS : COLORS.BORDER}`,
                              backgroundColor: shiftRecord ? COLORS.PRIMARY_LIGHT : COLORS.BG_WHITE,
                              color: shiftRecord ? COLORS.PRIMARY_DARK : COLORS.TEXT_SECONDARY,
                              fontSize: '0.75rem',
                              fontWeight: shiftRecord ? FONT.WEIGHT_SEMIBOLD : FONT.WEIGHT_NORMAL,
                              outline: 'none',
                              cursor: 'pointer',
                              textAlign: 'center',
                            }}
                          >
                            <option value="">Libur / Kosong</option>
                            {SHIFT_OPTIONS.map(opt => (
                              <option key={opt} value={opt}>{opt} ({SHIFT_DETAILS[opt].jam})</option>
                            ))}
                          </select>
                        ) : (
                          shiftRecord ? (
                            <div>
                              <Badge label={shiftRecord.shift} />
                              <div style={{ fontSize: '0.65rem', color: COLORS.TEXT_MUTED, marginTop: '4px' }}>
                                {SHIFT_DETAILS[shiftRecord.shift].jam}
                              </div>
                            </div>
                          ) : (
                            <span style={{ fontSize: '0.75rem', color: COLORS.TEXT_MUTED }}>Libur</span>
                          )
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const thStyle = {
  padding: '12px',
  color: COLORS.TEXT_SECONDARY,
  fontWeight: FONT.WEIGHT_SEMIBOLD,
  borderRight: `1px solid ${COLORS.BORDER}`,
};

const tdStyle = {
  padding: '12px',
  borderRight: `1px solid ${COLORS.BORDER}`,
  verticalAlign: 'middle',
};
