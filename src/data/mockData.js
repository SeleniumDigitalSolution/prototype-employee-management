import { STATUS_KEHADIRAN, STATUS_TASK, PRIORITAS, STATUS_PENGAJUAN,
  SHIFT_TYPES, STATUS_PAYROLL, TIPE_PENGAJUAN, DEPARTEMEN_LIST, ROLES } from '../config/constants.js';

/* ──────────────────────────────────────────
   Helper: generate attendance for one month
────────────────────────────────────────── */
const STATUSES = [
  STATUS_KEHADIRAN.TEPAT_WAKTU,
  STATUS_KEHADIRAN.TEPAT_WAKTU,
  STATUS_KEHADIRAN.TEPAT_WAKTU,
  STATUS_KEHADIRAN.TEPAT_WAKTU,
  STATUS_KEHADIRAN.TELAT,
  STATUS_KEHADIRAN.TELAT,
  STATUS_KEHADIRAN.IZIN,
  STATUS_KEHADIRAN.ABSEN,
];

function randomStatus(seed) {
  return STATUSES[seed % STATUSES.length];
}

function generateAttendance(employeeId) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const records = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();
    // Skip weekends
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;

    const seed = (parseInt(employeeId.replace('E', '')) * 7 + day) % STATUSES.length;
    records.push({
      id: `ATT-${employeeId}-${year}-${month + 1}-${day}`,
      employeeId,
      tanggal: date.toISOString().split('T')[0],
      status: randomStatus(seed),
      jamMasuk: randomStatus(seed) === STATUS_KEHADIRAN.ABSEN || randomStatus(seed) === STATUS_KEHADIRAN.IZIN
        ? null
        : randomStatus(seed) === STATUS_KEHADIRAN.TELAT
          ? `09:${15 + (day % 30)}`.replace(':60', ':00')
          : `08:${String(day % 60).padStart(2, '0')}`,
    });
  }
  return records;
}

/* ──────────────────────────────────────────
   EMPLOYEES — 8 karyawan (1 HR, 2 Manager, 5 Karyawan)
────────────────────────────────────────── */
export const MOCK_EMPLOYEES = [
  {
    id: 'E001',
    nama: 'Siti Rahayu',
    jabatan: 'HR Manager',
    departemen: DEPARTEMEN_LIST[2],
    email: 'siti.rahayu@company.co.id',
    role: ROLES.ADMIN,
    gajiPokok: 12000000,
    shiftDefault: SHIFT_TYPES.PAGI,
    fotoPlaceholder: 'SR',
  },
  {
    id: 'E002',
    nama: 'Budi Santoso',
    jabatan: 'Manajer Teknologi',
    departemen: DEPARTEMEN_LIST[0],
    email: 'budi.santoso@company.co.id',
    role: ROLES.MANAGER,
    gajiPokok: 14000000,
    shiftDefault: SHIFT_TYPES.PAGI,
    fotoPlaceholder: 'BS',
  },
  {
    id: 'E003',
    nama: 'Dewi Kusuma',
    jabatan: 'Manajer Keuangan',
    departemen: DEPARTEMEN_LIST[1],
    email: 'dewi.kusuma@company.co.id',
    role: ROLES.MANAGER,
    gajiPokok: 13500000,
    shiftDefault: SHIFT_TYPES.PAGI,
    fotoPlaceholder: 'DK',
  },
  {
    id: 'E004',
    nama: 'Andi Wijaya',
    jabatan: 'Frontend Developer',
    departemen: DEPARTEMEN_LIST[0],
    email: 'andi.wijaya@company.co.id',
    role: ROLES.KARYAWAN,
    gajiPokok: 9000000,
    shiftDefault: SHIFT_TYPES.PAGI,
    fotoPlaceholder: 'AW',
  },
  {
    id: 'E005',
    nama: 'Rina Melati',
    jabatan: 'Backend Developer',
    departemen: DEPARTEMEN_LIST[0],
    email: 'rina.melati@company.co.id',
    role: ROLES.KARYAWAN,
    gajiPokok: 9500000,
    shiftDefault: SHIFT_TYPES.SIANG,
    fotoPlaceholder: 'RM',
  },
  {
    id: 'E006',
    nama: 'Hendra Pratama',
    jabatan: 'Akuntan',
    departemen: DEPARTEMEN_LIST[1],
    email: 'hendra.pratama@company.co.id',
    role: ROLES.KARYAWAN,
    gajiPokok: 8500000,
    shiftDefault: SHIFT_TYPES.PAGI,
    fotoPlaceholder: 'HP',
  },
  {
    id: 'E007',
    nama: 'Laila Sari',
    jabatan: 'Staf Pemasaran',
    departemen: DEPARTEMEN_LIST[4],
    email: 'laila.sari@company.co.id',
    role: ROLES.KARYAWAN,
    gajiPokok: 7500000,
    shiftDefault: SHIFT_TYPES.PAGI,
    fotoPlaceholder: 'LS',
  },
  {
    id: 'E008',
    nama: 'Fajar Nugroho',
    jabatan: 'Staf Operasional',
    departemen: DEPARTEMEN_LIST[3],
    email: 'fajar.nugroho@company.co.id',
    role: ROLES.KARYAWAN,
    gajiPokok: 7000000,
    shiftDefault: SHIFT_TYPES.MALAM,
    fotoPlaceholder: 'FN',
  },
];

/* ──────────────────────────────────────────
   ATTENDANCE — 30 hari per karyawan
────────────────────────────────────────── */
export const MOCK_ATTENDANCE = MOCK_EMPLOYEES.flatMap(emp => generateAttendance(emp.id));

/* ──────────────────────────────────────────
   TASKS — 10 task
────────────────────────────────────────── */
const today = new Date();
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).toISOString().split('T')[0];

export const MOCK_TASKS = [
  {
    id: 'T001',
    judul: 'Migrasi Database ke PostgreSQL',
    deskripsi: 'Pindahkan semua data dari MySQL ke PostgreSQL dan lakukan validasi.',
    assigneeId: 'E004',
    deadline: addDays(today, 7),
    prioritas: PRIORITAS.TINGGI,
    status: STATUS_TASK.PROSES,
    komentar: 'Sudah 60% selesai, menunggu konfirmasi schema.',
    createdBy: 'E002',
  },
  {
    id: 'T002',
    judul: 'Audit Laporan Keuangan Q1',
    deskripsi: 'Verifikasi seluruh transaksi Q1 dan buat laporan ringkasan.',
    assigneeId: 'E006',
    deadline: addDays(today, 3),
    prioritas: PRIORITAS.TINGGI,
    status: STATUS_TASK.BELUM,
    komentar: '',
    createdBy: 'E003',
  },
  {
    id: 'T003',
    judul: 'Onboarding Karyawan Baru',
    deskripsi: 'Siapkan dokumen dan jadwal orientasi untuk 3 karyawan baru.',
    assigneeId: 'E001',
    deadline: addDays(today, 5),
    prioritas: PRIORITAS.SEDANG,
    status: STATUS_TASK.PROSES,
    komentar: 'Dokumen sudah disiapkan.',
    createdBy: 'E001',
  },
  {
    id: 'T004',
    judul: 'Desain Landing Page Baru',
    deskripsi: 'Buat mockup dan implementasi landing page produk terbaru.',
    assigneeId: 'E004',
    deadline: addDays(today, 10),
    prioritas: PRIORITAS.SEDANG,
    status: STATUS_TASK.BELUM,
    komentar: '',
    createdBy: 'E002',
  },
  {
    id: 'T005',
    judul: 'Integrasi Payment Gateway',
    deskripsi: 'Integrasikan Midtrans sebagai payment gateway di modul checkout.',
    assigneeId: 'E005',
    deadline: addDays(today, 14),
    prioritas: PRIORITAS.TINGGI,
    status: STATUS_TASK.PROSES,
    komentar: 'Sandbox sudah berjalan, lanjut ke production.',
    createdBy: 'E002',
  },
  {
    id: 'T006',
    judul: 'Kampanye Media Sosial Mei',
    deskripsi: 'Buat konten dan jadwal posting media sosial untuk bulan Mei.',
    assigneeId: 'E007',
    deadline: addDays(today, 2),
    prioritas: PRIORITAS.SEDANG,
    status: STATUS_TASK.SELESAI,
    komentar: 'Semua konten sudah di-upload.',
    createdBy: 'E001',
  },
  {
    id: 'T007',
    judul: 'Pembaruan Inventaris Gudang',
    deskripsi: 'Hitung ulang stok dan perbarui sistem inventaris.',
    assigneeId: 'E008',
    deadline: addDays(today, 1),
    prioritas: PRIORITAS.RENDAH,
    status: STATUS_TASK.SELESAI,
    komentar: 'Selesai, laporan terlampir.',
    createdBy: 'E002',
  },
  {
    id: 'T008',
    judul: 'Bug Fix Modul Laporan',
    deskripsi: 'Perbaiki error pada export PDF di modul laporan bulanan.',
    assigneeId: 'E005',
    deadline: addDays(today, 4),
    prioritas: PRIORITAS.TINGGI,
    status: STATUS_TASK.BELUM,
    komentar: '',
    createdBy: 'E002',
  },
  {
    id: 'T009',
    judul: 'Review Kontrak Vendor IT',
    deskripsi: 'Tinjau dan evaluasi kontrak kerja sama vendor IT yang akan jatuh tempo.',
    assigneeId: 'E006',
    deadline: addDays(today, 8),
    prioritas: PRIORITAS.RENDAH,
    status: STATUS_TASK.BELUM,
    komentar: '',
    createdBy: 'E003',
  },
  {
    id: 'T010',
    judul: 'Pelatihan Keamanan Siber',
    deskripsi: 'Susun modul dan jadwalkan pelatihan keamanan data untuk semua divisi.',
    assigneeId: 'E001',
    deadline: addDays(today, 20),
    prioritas: PRIORITAS.SEDANG,
    status: STATUS_TASK.BELUM,
    komentar: '',
    createdBy: 'E001',
  },
];

/* ──────────────────────────────────────────
   SHIFTS — 3 jadwal minggu ini
────────────────────────────────────────── */
const getWeekDates = () => {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split('T')[0];
  });
};

const weekDates = getWeekDates();

export const MOCK_SHIFTS = [
  { id: 'SH001', employeeId: 'E004', tanggal: weekDates[0], shift: SHIFT_TYPES.PAGI },
  { id: 'SH002', employeeId: 'E004', tanggal: weekDates[1], shift: SHIFT_TYPES.PAGI },
  { id: 'SH003', employeeId: 'E004', tanggal: weekDates[2], shift: SHIFT_TYPES.SIANG },
  { id: 'SH004', employeeId: 'E005', tanggal: weekDates[0], shift: SHIFT_TYPES.SIANG },
  { id: 'SH005', employeeId: 'E005', tanggal: weekDates[1], shift: SHIFT_TYPES.SIANG },
  { id: 'SH006', employeeId: 'E005', tanggal: weekDates[3], shift: SHIFT_TYPES.MALAM },
  { id: 'SH007', employeeId: 'E006', tanggal: weekDates[0], shift: SHIFT_TYPES.PAGI },
  { id: 'SH008', employeeId: 'E007', tanggal: weekDates[1], shift: SHIFT_TYPES.PAGI },
  { id: 'SH009', employeeId: 'E007', tanggal: weekDates[2], shift: SHIFT_TYPES.PAGI },
  { id: 'SH010', employeeId: 'E008', tanggal: weekDates[4], shift: SHIFT_TYPES.MALAM },
  { id: 'SH011', employeeId: 'E002', tanggal: weekDates[0], shift: SHIFT_TYPES.PAGI },
  { id: 'SH012', employeeId: 'E003', tanggal: weekDates[0], shift: SHIFT_TYPES.PAGI },
];

/* ──────────────────────────────────────────
   MESSAGES — 5 pesan tim
────────────────────────────────────────── */
export const MOCK_MESSAGES = [
  {
    id: 'MSG001',
    fromId: 'E002',
    toId: 'E004',
    isi: 'Halo Andi, tolong selesaikan task migrasi database sebelum Jumat ya.',
    timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0).toISOString(),
    dibaca: false,
  },
  {
    id: 'MSG002',
    fromId: 'E001',
    toId: 'E002',
    isi: 'Pak Budi, ada pengajuan cuti dari Rina yang menunggu persetujuan.',
    timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 30).toISOString(),
    dibaca: true,
  },
  {
    id: 'MSG003',
    fromId: 'E004',
    toId: 'E002',
    isi: 'Siap Pak, progress migrasi sudah 60%. Akan selesai sebelum deadline.',
    timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 0).toISOString(),
    dibaca: false,
  },
  {
    id: 'MSG004',
    fromId: 'E003',
    toId: 'E006',
    isi: 'Hendra, laporan Q1 harus sudah ada di meja saya Rabu pagi.',
    timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1, 15, 0).toISOString(),
    dibaca: true,
  },
  {
    id: 'MSG005',
    fromId: 'E007',
    toId: 'E001',
    isi: 'Bu Siti, saya ingin mengajukan izin sakit besok. Terima kasih.',
    timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 0).toISOString(),
    dibaca: false,
  },
];

/* ──────────────────────────────────────────
   REQUESTS — 4 pengajuan
────────────────────────────────────────── */
export const MOCK_REQUESTS = [
  {
    id: 'REQ001',
    employeeId: 'E005',
    tipe: TIPE_PENGAJUAN.CUTI,
    tanggalMulai: addDays(today, 5),
    tanggalSelesai: addDays(today, 7),
    alasan: 'Acara keluarga di kampung halaman.',
    status: STATUS_PENGAJUAN.MENUNGGU,
    alasanPenolakan: '',
    createdAt: today.toISOString(),
    namaFile: null,
    tukarDengan: null,
  },
  {
    id: 'REQ002',
    employeeId: 'E007',
    tipe: TIPE_PENGAJUAN.SAKIT,
    tanggalMulai: today.toISOString().split('T')[0],
    tanggalSelesai: today.toISOString().split('T')[0],
    alasan: 'Demam dan tidak bisa masuk kerja.',
    status: STATUS_PENGAJUAN.MENUNGGU,
    alasanPenolakan: '',
    createdAt: today.toISOString(),
    namaFile: 'surat_dokter_laila.jpg',
    tukarDengan: null,
  },
  {
    id: 'REQ003',
    employeeId: 'E008',
    tipe: TIPE_PENGAJUAN.SHIFT_SWAP,
    tanggalMulai: weekDates[4],
    tanggalSelesai: weekDates[4],
    alasan: 'Ada keperluan mendadak.',
    status: STATUS_PENGAJUAN.MENUNGGU,
    alasanPenolakan: '',
    createdAt: today.toISOString(),
    namaFile: null,
    tukarDengan: 'E004',
  },
  {
    id: 'REQ004',
    employeeId: 'E006',
    tipe: TIPE_PENGAJUAN.CUTI,
    tanggalMulai: addDays(today, 10),
    tanggalSelesai: addDays(today, 12),
    alasan: 'Liburan akhir tahun bersama keluarga.',
    status: STATUS_PENGAJUAN.DISETUJUI,
    alasanPenolakan: '',
    createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 3).toISOString(),
    namaFile: null,
    tukarDengan: null,
  },
];

/* ──────────────────────────────────────────
   PAYROLL — gaji bulan ini
────────────────────────────────────────── */
function computePayroll(emp, attendance) {
  const myAtt = attendance.filter(a => a.employeeId === emp.id);
  const jumlahHadir = myAtt.filter(a =>
    a.status === STATUS_KEHADIRAN.TEPAT_WAKTU || a.status === STATUS_KEHADIRAN.TELAT
  ).length;
  const jumlahAbsen = myAtt.filter(a => a.status === STATUS_KEHADIRAN.ABSEN).length;
  const gajiHarian = emp.gajiPokok / 22;
  const potongan = jumlahAbsen * gajiHarian;
  const total = emp.gajiPokok - potongan;

  return {
    id: `PAY-${emp.id}`,
    employeeId: emp.id,
    bulan: today.getMonth() + 1,
    tahun: today.getFullYear(),
    gajiPokok: emp.gajiPokok,
    jumlahHadir,
    jumlahAbsen,
    potongan: Math.round(potongan),
    totalGaji: Math.round(total),
    status: jumlahAbsen <= 1 ? STATUS_PAYROLL.LUNAS : STATUS_PAYROLL.BELUM,
  };
}

export const MOCK_PAYROLL = MOCK_EMPLOYEES.map(emp =>
  computePayroll(emp, MOCK_ATTENDANCE)
);
