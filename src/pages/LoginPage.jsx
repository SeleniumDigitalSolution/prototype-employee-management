import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { useToast } from '../hooks/useToast.js';
import { MOCK_EMPLOYEES } from '../data/mockData.js';
import { COLORS, FONT, RADIUS } from '../config/theme.js';
import { LABEL } from '../config/constants.js';

export default function LoginPage() {
  const [selectedId, setSelectedId] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!selectedId) {
      setError('Silakan pilih pengguna terlebih dahulu.');
      return;
    }
    const ok = login(selectedId);
    if (ok) {
      showToast('Berhasil masuk ke sistem!', 'success');
      navigate('/dashboard');
    } else {
      setError('Pengguna tidak ditemukan.');
    }
  };

  const selectedUser = MOCK_EMPLOYEES.find(e => e.id === selectedId);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: `linear-gradient(135deg, ${COLORS.BG_SIDEBAR} 0%, #0F172A 100%)`,
      padding: '20px',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        animation: 'fadeIn 0.3s ease',
      }}>
        {/* Card */}
        <div style={{
          backgroundColor: COLORS.BG_WHITE,
          borderRadius: RADIUS.XL,
          padding: '40px 36px',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.4)',
        }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: RADIUS.LG,
              backgroundColor: COLORS.PRIMARY,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              margin: '0 auto 16px',
              boxShadow: `0 8px 24px ${COLORS.PRIMARY}66`,
            }}>
              👥
            </div>
            <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY, marginBottom: '6px' }}>
              HR System
            </h1>
            <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY }}>
              Sistem Manajemen Karyawan
            </p>
          </div>

          {/* Form */}
          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="user-select"
              style={{
                display: 'block',
                fontSize: FONT.SIZE_SM,
                fontWeight: FONT.WEIGHT_MEDIUM,
                color: COLORS.TEXT_PRIMARY,
                marginBottom: '8px',
              }}
            >
              Pilih Pengguna
            </label>
            <select
              id="user-select"
              value={selectedId}
              onChange={e => { setSelectedId(e.target.value); setError(''); }}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: RADIUS.MD,
                border: `1.5px solid ${error ? COLORS.DANGER : COLORS.BORDER}`,
                fontSize: FONT.SIZE_SM,
                color: COLORS.TEXT_PRIMARY,
                outline: 'none',
                backgroundColor: COLORS.BG_WHITE,
                cursor: 'pointer',
                appearance: 'auto',
              }}
            >
              <option value="">— Pilih pengguna —</option>
              {MOCK_EMPLOYEES.map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.nama} ({emp.role} · {emp.departemen})
                </option>
              ))}
            </select>
            {error && (
              <p style={{ marginTop: '6px', fontSize: FONT.SIZE_XS, color: COLORS.DANGER }}>
                {error}
              </p>
            )}
          </div>

          {/* Preview user info */}
          {selectedUser && (
            <div style={{
              backgroundColor: COLORS.PRIMARY_LIGHT,
              borderRadius: RADIUS.MD,
              padding: '12px 14px',
              marginBottom: '20px',
              fontSize: FONT.SIZE_SM,
            }}>
              <div style={{ fontWeight: FONT.WEIGHT_SEMIBOLD, color: COLORS.PRIMARY_DARK }}>
                {selectedUser.nama}
              </div>
              <div style={{ color: COLORS.INFO_TEXT, fontSize: FONT.SIZE_XS, marginTop: '2px' }}>
                {selectedUser.jabatan} · {selectedUser.departemen}
              </div>
              <div style={{ color: COLORS.INFO_TEXT, fontSize: FONT.SIZE_XS, marginTop: '2px' }}>
                Role: <strong>{selectedUser.role}</strong>
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            id="btn-masuk"
            onClick={handleLogin}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: RADIUS.MD,
              border: 'none',
              backgroundColor: COLORS.PRIMARY,
              color: COLORS.TEXT_WHITE,
              fontSize: FONT.SIZE_BASE,
              fontWeight: FONT.WEIGHT_SEMIBOLD,
              cursor: 'pointer',
              transition: 'background-color 0.15s ease',
              letterSpacing: '0.02em',
            }}
            onMouseEnter={e => e.target.style.backgroundColor = COLORS.PRIMARY_HOVER}
            onMouseLeave={e => e.target.style.backgroundColor = COLORS.PRIMARY}
          >
            {LABEL.MASUK}
          </button>
        </div>

        <p style={{ textAlign: 'center', marginTop: '16px', color: '#94A3B8', fontSize: FONT.SIZE_XS }}>
          Prototype — data disimpan di localStorage
        </p>
      </div>
    </div>
  );
}
