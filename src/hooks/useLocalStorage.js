import { useState, useEffect } from 'react';

/**
 * useLocalStorage — sync state dengan localStorage
 * @param {string} key - localStorage key
 * @param {*} initialValue - nilai awal jika belum ada di localStorage
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (err) {
      console.error('useLocalStorage setValue error:', err);
    }
  };

  return [storedValue, setValue];
}
