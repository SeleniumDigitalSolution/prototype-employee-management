import { useAuth } from '../../hooks/useAuth.js';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../hooks/useToast.js';
import { COLORS, FONT } from '../../config/theme.js';
import { ROLES, STATUS_PAYROLL } from '../../config/constants.js';
import PayrollTable from './PayrollTable.jsx';
import SlipGaji from './SlipGaji.jsx';

export default function PenggajianPage() {
  const { user } = useAuth();
  const { payroll, setPayroll, employees } = useData();
  const { showToast } = useToast();

  const isAdmin = user?.role === ROLES.ADMIN;

  const handleTandaiLunas = (payrollId) => {
    setPayroll(prev => prev.map(p => 
      p.id === payrollId ? { ...p, status: STATUS_PAYROLL.LUNAS } : p
    ));
    showToast('Status penggajian berhasil ditandai Lunas', 'success');
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: FONT.SIZE_2XL, fontWeight: FONT.WEIGHT_BOLD, color: COLORS.TEXT_PRIMARY }}>
          {isAdmin ? 'Manajemen Penggajian' : 'Slip Gaji Saya'}
        </h1>
        <p style={{ fontSize: FONT.SIZE_SM, color: COLORS.TEXT_SECONDARY, marginTop: '4px' }}>
          {isAdmin ? 'Kelola data gaji dan status pembayaran karyawan bulan ini.' : 'Rincian penghasilan dan potongan Anda bulan ini.'}
        </p>
      </div>

      {isAdmin ? (
        <PayrollTable 
          payroll={payroll} 
          employees={employees} 
          onTandaiLunas={handleTandaiLunas} 
        />
      ) : (
        <SlipGaji 
          payroll={payroll.find(p => p.employeeId === user.id)} 
          employee={user} 
        />
      )}
    </div>
  );
}
