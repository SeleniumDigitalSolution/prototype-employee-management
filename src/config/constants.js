/* ============================================
   CONSTANTS — semua label UI, opsi, tipe data
   ============================================ */

// ── Roles ──────────────────────────────────
export const ROLES = {
  ADMIN: 'HR/Admin',
  MANAGER: 'Manager',
  KARYAWAN: 'Karyawan',
};

// ── Status Kehadiran ────────────────────────
export const STATUS_KEHADIRAN = {
  TEPAT_WAKTU: 'Tepat Waktu',
  TELAT: 'Telat',
  IZIN: 'Izin',
  ABSEN: 'Absen',
};

export const STATUS_KEHADIRAN_OPTIONS = [
  STATUS_KEHADIRAN.TEPAT_WAKTU,
  STATUS_KEHADIRAN.TELAT,
  STATUS_KEHADIRAN.IZIN,
  STATUS_KEHADIRAN.ABSEN,
];

// ── Status Task ─────────────────────────────
export const STATUS_TASK = {
  BELUM: 'Belum Dikerjakan',
  PROSES: 'Sedang Dikerjakan',
  SELESAI: 'Selesai',
};

export const STATUS_TASK_OPTIONS = [
  STATUS_TASK.BELUM,
  STATUS_TASK.PROSES,
  STATUS_TASK.SELESAI,
];

// ── Prioritas Task ──────────────────────────
export const PRIORITAS = {
  TINGGI: 'Tinggi',
  SEDANG: 'Sedang',
  RENDAH: 'Rendah',
};

export const PRIORITAS_OPTIONS = [
  PRIORITAS.TINGGI,
  PRIORITAS.SEDANG,
  PRIORITAS.RENDAH,
];

// ── Tipe Pengajuan ──────────────────────────
export const TIPE_PENGAJUAN = {
  CUTI: 'Izin Cuti',
  SAKIT: 'Izin Sakit',
  SHIFT_SWAP: 'Shift Swap',
};

export const TIPE_PENGAJUAN_OPTIONS = [
  TIPE_PENGAJUAN.CUTI,
  TIPE_PENGAJUAN.SAKIT,
  TIPE_PENGAJUAN.SHIFT_SWAP,
];

// ── Status Pengajuan ────────────────────────
export const STATUS_PENGAJUAN = {
  MENUNGGU: 'Menunggu',
  DISETUJUI: 'Disetujui',
  DITOLAK: 'Ditolak',
};

// ── Shift Types ─────────────────────────────
export const SHIFT_TYPES = {
  PAGI: 'Pagi',
  SIANG: 'Siang',
  MALAM: 'Malam',
};

export const SHIFT_DETAILS = {
  [SHIFT_TYPES.PAGI]: { label: 'Pagi', jam: '07:00 – 15:00' },
  [SHIFT_TYPES.SIANG]: { label: 'Siang', jam: '15:00 – 23:00' },
  [SHIFT_TYPES.MALAM]: { label: 'Malam', jam: '23:00 – 07:00' },
};

export const SHIFT_OPTIONS = [
  SHIFT_TYPES.PAGI,
  SHIFT_TYPES.SIANG,
  SHIFT_TYPES.MALAM,
];

// ── Departemen ──────────────────────────────
export const DEPARTEMEN_LIST = [
  'Teknologi Informasi',
  'Keuangan',
  'Sumber Daya Manusia',
  'Operasional',
  'Pemasaran',
];

// ── Status Payroll ──────────────────────────
export const STATUS_PAYROLL = {
  LUNAS: 'Lunas',
  BELUM: 'Belum Dibayar',
};

// ── Hari ────────────────────────────────────
export const NAMA_HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
export const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

// ── Navigasi per Role ────────────────────────
export const NAV_ADMIN = [
  { path: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { path: '/absensi', label: 'Absensi', icon: '📋' },
  { path: '/penggajian', label: 'Penggajian', icon: '💰' },
  { path: '/hari-kerja', label: 'Hari Kerja', icon: '📅' },
  { path: '/tasks', label: 'Manajemen Task', icon: '✅' },
  { path: '/shift', label: 'Jadwal Shift', icon: '🕐' },
  { path: '/pesan', label: 'Pesan Tim', icon: '💬' },
  { path: '/pengajuan', label: 'Pengajuan', icon: '📩' },
];

export const NAV_MANAGER = [
  { path: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { path: '/tasks', label: 'Manajemen Task', icon: '✅' },
  { path: '/shift', label: 'Jadwal Shift', icon: '🕐' },
  { path: '/pesan', label: 'Pesan Tim', icon: '💬' },
  { path: '/pengajuan', label: 'Pengajuan', icon: '📩' },
];

export const NAV_KARYAWAN = [
  { path: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { path: '/absensi', label: 'Absensi Saya', icon: '📋' },
  { path: '/penggajian', label: 'Slip Gaji', icon: '💰' },
  { path: '/hari-kerja', label: 'Hari Kerja', icon: '📅' },
  { path: '/tasks', label: 'Task Saya', icon: '✅' },
  { path: '/shift', label: 'Jadwal Shift', icon: '🕐' },
  { path: '/pesan', label: 'Pesan Tim', icon: '💬' },
  { path: '/pengajuan', label: 'Pengajuan', icon: '📩' },
];

// ── Pagination ───────────────────────────────
export const ROWS_PER_PAGE = 10;

// ── Toast ───────────────────────────────────
export const TOAST_DURATION = 3000;

export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
};

// ── Labels UI Umum ───────────────────────────
export const LABEL = {
  SIMPAN: 'Simpan',
  BATAL: 'Batal',
  HAPUS: 'Hapus',
  EDIT: 'Edit',
  TAMBAH: 'Tambah',
  CARI: 'Cari...',
  FILTER: 'Filter',
  SEMUA: 'Semua',
  LOADING: 'Memuat data...',
  KOSONG: 'Tidak ada data',
  KONFIRMASI: 'Konfirmasi',
  YA: 'Ya, Lanjutkan',
  TIDAK: 'Tidak',
  SETUJUI: 'Setujui',
  TOLAK: 'Tolak',
  KIRIM: 'Kirim',
  MASUK: 'Masuk',
  KELUAR: 'Keluar',
  ABSEN_SEKARANG: 'Absen Sekarang',
  TANDAI_LUNAS: 'Tandai Lunas',
  BUAT_TASK: 'Buat Task Baru',
  UBAH_STATUS: 'Ubah Status',
};

// ── LocalStorage Keys ────────────────────────
export const LS_KEYS = {
  AUTH: 'emp_auth',
  EMPLOYEES: 'emp_employees',
  ATTENDANCE: 'emp_attendance',
  TASKS: 'emp_tasks',
  SHIFTS: 'emp_shifts',
  MESSAGES: 'emp_messages',
  REQUESTS: 'emp_requests',
  PAYROLL: 'emp_payroll',
};
