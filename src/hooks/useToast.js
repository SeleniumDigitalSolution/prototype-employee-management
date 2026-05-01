import { useContext } from 'react';
import { ToastContext } from '../context/ToastContext.jsx';

/**
 * useToast — tampilkan toast notification
 * Returns: { showToast }
 * Usage: showToast('Berhasil disimpan!', 'success')
 */
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast harus digunakan di dalam ToastProvider');
  }
  return context;
}
