import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { STATUS_KEHADIRAN_OPTIONS, DEPARTEMEN_LIST, LABEL } from '../../config/constants.js';

export default function AbsensiFilter({ filters, setFilters }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px',
      marginBottom: '20px',
      backgroundColor: COLORS.BG_WHITE,
      padding: '16px',
      borderRadius: RADIUS.MD,
      boxShadow: COLORS.CARD_SHADOW,
      border: `1px solid ${COLORS.BORDER}`,
    }}>
      {/* Search Input */}
      <div style={{ flex: '1 1 200px' }}>
        <input
          type="text"
          name="keyword"
          placeholder="Cari nama karyawan..."
          value={filters.keyword}
          onChange={handleChange}
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: RADIUS.MD,
            border: `1px solid ${COLORS.BORDER}`,
            fontSize: FONT.SIZE_SM,
            outline: 'none',
          }}
        />
      </div>

      {/* Filter Departemen */}
      <div style={{ flex: '1 1 150px' }}>
        <select
          name="departemen"
          value={filters.departemen}
          onChange={handleChange}
          style={selectStyle}
        >
          <option value="">Semua Departemen</option>
          {DEPARTEMEN_LIST.map(dep => (
            <option key={dep} value={dep}>{dep}</option>
          ))}
        </select>
      </div>

      {/* Filter Status */}
      <div style={{ flex: '1 1 150px' }}>
        <select
          name="status"
          value={filters.status}
          onChange={handleChange}
          style={selectStyle}
        >
          <option value="">Semua Status</option>
          {STATUS_KEHADIRAN_OPTIONS.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      {/* Filter Tanggal */}
      <div style={{ flex: '1 1 150px' }}>
        <input
          type="date"
          name="tanggal"
          value={filters.tanggal}
          onChange={handleChange}
          style={selectStyle}
        />
      </div>

      {/* Reset */}
      <button
        onClick={() => setFilters({ keyword: '', departemen: '', status: '', tanggal: '' })}
        style={{
          padding: '8px 16px',
          borderRadius: RADIUS.MD,
          border: `1px solid ${COLORS.BORDER}`,
          backgroundColor: '#F3F4F6',
          color: COLORS.TEXT_SECONDARY,
          fontSize: FONT.SIZE_SM,
          cursor: 'pointer',
        }}
      >
        Reset
      </button>
    </div>
  );
}

const selectStyle = {
  width: '100%',
  padding: '8px 12px',
  borderRadius: RADIUS.MD,
  border: `1px solid ${COLORS.BORDER}`,
  fontSize: FONT.SIZE_SM,
  outline: 'none',
  backgroundColor: COLORS.BG_WHITE,
  cursor: 'pointer',
};
