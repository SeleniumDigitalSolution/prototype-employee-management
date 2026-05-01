import { useState, useMemo } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../hooks/useToast.js';
import { COLORS, FONT, RADIUS } from '../../config/theme.js';
import { ROLES, LABEL, STATUS_PENGAJUAN } from '../../config/constants.js';
import Modal from '../../components/ui/Modal.jsx';
import PengajuanForm from './PengajuanForm.jsx';
import PengajuanTable from './PengajuanTable.jsx';

export default function PengajuanPage() {
  const { user } = useAuth();
  const { requests, setRequests, employees, shifts } = useData();
  const { showToast } = useToast();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [rejectModalData, setRejectModalData] = useState(null); // { id: string, alasan: string }

  const isAdminOrManager = user?.role === ROLES.ADMIN || user?.role === ROLES.MANAGER;

  const displayRequests = useMemo(() => {
    let data = [...requests];
    if (!isAdminOrManager) {
      data = data.filter(r => r.employeeId === user.id);
    }
    // Urutkan: Menunggu paling atas, lalu berdasarkan tanggal dibuat terbaru
    return data.sort((a, b) => {
      if (a.status === STATUS_PENGAJUAN.MENUNGGU && b.status !== STATUS_PENGAJUAN.MENUNGGU) return -1;
      if (a.status !== STATUS_PENGAJUAN.MENUNGGU && b.status === STATUS_PENGAJUAN.MENUNGGU) return 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [requests, user.id, isAdminOrManager]);

  const handleCreateRequest = (newRequest) => {
    setRequests(prev => [newRequest, ...prev]);
    setIsFormOpen(false);
    showToast('Pengajuan berhasil dikirim dan menunggu persetujuan', 'success');
  };

  const handleSetujui = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menyetujui pengajuan ini?')) {
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status: STATUS_PENGAJUAN.DISETUJUI } : r));
      showToast('Pengajuan disetujui', 'success');
    }
  };

  const handleTolakClick = (id) => {
    setRejectModalData({ id, alasan: '' });
  };

  const handleSubmitTolak = () => {
    if (!rejectModalData.alasan.trim()) {
      showToast('Alasan penolakan wajib diisi', 'error');
      return;
    }
    setRequests(prev => prev.map(r => 
      r.id === rejectModalData.id 
        ? { ...r, status: STATUS_PENGAJUAN.DITOLAK, alasanPenolakan: rejectModalData.alasan } 
        : r
    ));
    setRejectModalData(null);
    showToast('Pengajuan ditolak', 'info');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>
            {isAdminOrManager ? 'Manajemen Pengajuan' : 'Pengajuan Saya'}
          </h1>
          <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>
            {isAdminOrManager ? 'Tinjau dan proses permohonan izin atau tukar shift karyawan.' : 'Ajukan permohonan izin cuti, sakit, atau tukar jadwal shift.'}
          </p>
        </div>

        <button
          onClick={() => setIsFormOpen(true)}
          style={{
            padding: '10px 20px',
            borderRadius: RADIUS.MD,
            border: 'none',
            backgroundColor: COLORS.PRIMARY,
            color: COLORS.TEXT_WHITE,
            fontSize: FONT.SIZE_SM,
            fontWeight: FONT.WEIGHT_SEMIBOLD,
            cursor: 'pointer',
            boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3)',
          }}
        >
          + Buat Pengajuan
        </button>
      </div>

      <PengajuanTable 
        requests={displayRequests}
        employees={employees}
        isAdminOrManager={isAdminOrManager}
        onSetujui={handleSetujui}
        onTolak={handleTolakClick}
      />

      {/* Modal Form Pengajuan */}
      <Modal 
        isOpen={isFormOpen} 
        title="Buat Pengajuan Baru" 
        onClose={() => setIsFormOpen(false)}
      >
        <PengajuanForm 
          currentUser={user}
          employees={employees}
          shifts={shifts}
          onSubmit={handleCreateRequest}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>

      {/* Modal Alasan Penolakan */}
      <Modal
        isOpen={!!rejectModalData}
        title="Alasan Penolakan"
        onClose={() => setRejectModalData(null)}
        onConfirm={handleSubmitTolak}
        confirmLabel="Tolak Pengajuan"
        confirmDanger={true}
      >
        <div>
          <label style={{ display: 'block', fontSize: FONT.SIZE_SM, fontWeight: FONT.WEIGHT_MEDIUM, color: COLORS.TEXT_PRIMARY, marginBottom: '8px' }}>
            Masukkan alasan penolakan *
          </label>
          <textarea
            value={rejectModalData?.alasan || ''}
            onChange={(e) => setRejectModalData(prev => ({ ...prev, alasan: e.target.value }))}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: RADIUS.MD,
              border: `1px solid ${COLORS.BORDER}`,
              fontSize: FONT.SIZE_SM,
              outline: 'none',
              minHeight: '80px',
              resize: 'vertical',
            }}
            placeholder="Contoh: Kuota cuti tidak mencukupi, dll."
          />
        </div>
      </Modal>

    </div>
  );
}
