import { createContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { LS_KEYS } from '../config/constants.js';
import { MOCK_EMPLOYEES } from '../data/mockData.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useLocalStorage(LS_KEYS.AUTH, null);

  const login = useCallback((employeeId) => {
    const user = MOCK_EMPLOYEES.find(e => e.id === employeeId);
    if (user) {
      setSession(user);
      return true;
    }
    return false;
  }, [setSession]);

  const logout = useCallback(() => {
    setSession(null);
  }, [setSession]);

  return (
    <AuthContext.Provider value={{ user: session, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
