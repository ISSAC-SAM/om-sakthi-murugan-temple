import { createContext, useContext, useState, type ReactNode } from 'react';
import { DEMO_ADMIN_CREDENTIALS } from '../data/adminMockData';
import type { AdminUserProfile } from '../types/admin';

const SESSION_STORAGE_KEY = 'osmt_demo_admin_auth';

interface AdminAuthContextValue {
  isAuthenticated: boolean;
  adminUser: AdminUserProfile | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

function readStoredAuthState(): boolean {
  try {
    return sessionStorage.getItem(SESSION_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(readStoredAuthState);

  const login = (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      normalizedEmail === DEMO_ADMIN_CREDENTIALS.email.toLowerCase() &&
      password === DEMO_ADMIN_CREDENTIALS.password
    ) {
      setIsAuthenticated(true);
      try {
        sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
      } catch {
        // Ignore storage errors in restricted environments
      }
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Invalid demo credentials. Please use the demo email and password shown below.',
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const adminUser: AdminUserProfile | null = isAuthenticated
    ? {
        name: DEMO_ADMIN_CREDENTIALS.displayName,
        email: DEMO_ADMIN_CREDENTIALS.email,
        roleLabel: DEMO_ADMIN_CREDENTIALS.roleLabel,
      }
    : null;

  return (
    <AdminAuthContext.Provider value={{ isAuthenticated, adminUser, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
