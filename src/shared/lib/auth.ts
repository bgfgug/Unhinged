import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type UserRole = 'reception' | 'technician' | 'pathologist' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  roles: UserRole[];
}

type Permission =
  | 'orders:view'
  | 'orders:create'
  | 'orders:cancel'
  | 'samples:view'
  | 'samples:collect'
  | 'samples:receive'
  | 'samples:process'
  | 'results:view'
  | 'results:enter'
  | 'results:verify'
  | 'reports:view'
  | 'reports:verify'
  | 'reports:release'
  | 'tests:view'
  | 'tests:manage'
  | 'audit:view'
  | 'dashboard:view';

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  reception: [
    'orders:view', 'orders:create', 'orders:cancel',
    'samples:view',
    'dashboard:view',
  ],
  technician: [
    'orders:view',
    'samples:view', 'samples:collect', 'samples:receive', 'samples:process',
    'results:view', 'results:enter',
    'dashboard:view',
  ],
  pathologist: [
    'orders:view',
    'samples:view',
    'results:view', 'results:enter', 'results:verify',
    'reports:view', 'reports:verify', 'reports:release',
    'audit:view',
    'dashboard:view',
  ],
  admin: [
    'orders:view', 'orders:create', 'orders:cancel',
    'samples:view', 'samples:collect', 'samples:receive', 'samples:process',
    'results:view', 'results:enter', 'results:verify',
    'reports:view', 'reports:verify', 'reports:release',
    'tests:view', 'tests:manage',
    'audit:view',
    'dashboard:view',
  ],
};

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (user: AuthUser, token: string) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Default demo user for MSW mode
const DEFAULT_USER: AuthUser = {
  id: 'usr-001',
  name: 'Dr. Lab Admin',
  email: 'admin@hospital.lab',
  roles: ['admin'],
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(DEFAULT_USER);

  const login = useCallback((newUser: AuthUser, token: string) => {
    localStorage.setItem('auth_token', token);
    setUser(newUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('auth_token');
    setUser(null);
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    setUser((prev) =>
      prev ? { ...prev, roles: [role] } : null
    );
  }, []);

  return React.createElement(
    AuthContext.Provider,
    { value: { user, isAuthenticated: !!user, login, logout, switchRole } },
    children
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function usePermissions() {
  const { user } = useAuth();
  const can = useCallback(
    (permission: Permission): boolean => {
      if (!user) return false;
      return user.roles.some((role) => ROLE_PERMISSIONS[role]?.includes(permission));
    },
    [user]
  );
  return { can };
}
