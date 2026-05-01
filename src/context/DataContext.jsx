import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { LS_KEYS } from '../config/constants.js';
import {
  MOCK_EMPLOYEES, MOCK_ATTENDANCE, MOCK_TASKS,
  MOCK_SHIFTS, MOCK_MESSAGES, MOCK_REQUESTS, MOCK_PAYROLL,
} from '../data/mockData.js';

export const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [employees, setEmployees] = useLocalStorage(LS_KEYS.EMPLOYEES, MOCK_EMPLOYEES);
  const [attendance, setAttendance] = useLocalStorage(LS_KEYS.ATTENDANCE, MOCK_ATTENDANCE);
  const [tasks, setTasks] = useLocalStorage(LS_KEYS.TASKS, MOCK_TASKS);
  const [shifts, setShifts] = useLocalStorage(LS_KEYS.SHIFTS, MOCK_SHIFTS);
  const [messages, setMessages] = useLocalStorage(LS_KEYS.MESSAGES, MOCK_MESSAGES);
  const [requests, setRequests] = useLocalStorage(LS_KEYS.REQUESTS, MOCK_REQUESTS);
  const [payroll, setPayroll] = useLocalStorage(LS_KEYS.PAYROLL, MOCK_PAYROLL);

  return (
    <DataContext.Provider value={{
      employees, setEmployees,
      attendance, setAttendance,
      tasks, setTasks,
      shifts, setShifts,
      messages, setMessages,
      requests, setRequests,
      payroll, setPayroll,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData harus digunakan di dalam DataProvider');
  return context;
}
