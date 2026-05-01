import { NAMA_HARI, NAMA_BULAN, STATUS_KEHADIRAN } from '../config/constants.js';

/** Format angka sebagai Rupiah */
export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

/** Format tanggal menjadi "Senin, 1 Januari 2026" */
export function formatTanggal(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  return `${NAMA_HARI[d.getDay()]}, ${d.getDate()} ${NAMA_BULAN[d.getMonth()]} ${d.getFullYear()}`;
}

/** Format tanggal pendek: "01 Jan 2026" */
export function formatTanggalPendek(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  return `${String(d.getDate()).padStart(2, '0')} ${NAMA_BULAN[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
}

/** Ambil tanggal hari ini dalam format YYYY-MM-DD */
export function hariIni() {
  return new Date().toISOString().split('T')[0];
}

/** Hitung jam sekarang (number) */
export function jamSekarang() {
  return new Date().getHours();
}

/** Tentukan status absensi berdasarkan jam */
export function tentukanStatusAbsen(jam) {
  return jam >= 9 ? STATUS_KEHADIRAN.TELAT : STATUS_KEHADIRAN.TEPAT_WAKTU;
}

/** Hitung statistik kehadiran dari array attendance */
export function hitungStatistikKehadiran(attendance) {
  return {
    tepat: attendance.filter(a => a.status === STATUS_KEHADIRAN.TEPAT_WAKTU).length,
    telat: attendance.filter(a => a.status === STATUS_KEHADIRAN.TELAT).length,
    izin: attendance.filter(a => a.status === STATUS_KEHADIRAN.IZIN).length,
    absen: attendance.filter(a => a.status === STATUS_KEHADIRAN.ABSEN).length,
    total: attendance.length,
  };
}

/** Generate ID unik sederhana */
export function generateId(prefix = 'ID') {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

/** Paginate array */
export function paginate(array, page, perPage) {
  const start = (page - 1) * perPage;
  return array.slice(start, start + perPage);
}

/** Hitung total halaman */
export function totalHalaman(total, perPage) {
  return Math.ceil(total / perPage);
}

/** Filter case-insensitive */
export function filterByKeyword(items, keyword, fields) {
  if (!keyword) return items;
  const lower = keyword.toLowerCase();
  return items.filter(item =>
    fields.some(field => String(item[field] || '').toLowerCase().includes(lower))
  );
}

/** Nama hari dari date string */
export function getNamaHari(dateStr) {
  const d = new Date(dateStr);
  return NAMA_HARI[d.getDay()];
}

/** Format jam dari ISO string */
export function formatJam(isoStr) {
  if (!isoStr) return '-';
  const d = new Date(isoStr);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** Truncate text */
export function truncate(str, maxLen = 50) {
  if (!str) return '';
  return str.length > maxLen ? str.slice(0, maxLen) + '...' : str;
}
