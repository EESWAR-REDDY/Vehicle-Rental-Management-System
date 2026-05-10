import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const STORAGE_AUTH = 'driveeasy_auth';
const STORAGE_USERS = 'driveeasy_users';

const ADMIN_EMAIL = 'admin@driveeasy.com';
const ADMIN_PASS = 'Admin@123';

const AuthContext = createContext(null);

function loadStoredAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_AUTH);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function loadUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_USERS);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
}

/** Demo authentication with localStorage-backed users and a fixed admin account. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadStoredAuth());
  /** Bumps when signup/login changes registry — consumers can refresh derived lists. */
  const [accountVersion, setAccountVersion] = useState(0);

  const persistAuth = useCallback((next) => {
    setUser(next);
    if (next) localStorage.setItem(STORAGE_AUTH, JSON.stringify(next));
    else localStorage.removeItem(STORAGE_AUTH);
  }, []);

  const login = useCallback((email, password) => {
    const normalized = email.trim().toLowerCase();
    if (normalized === ADMIN_EMAIL && password === ADMIN_PASS) {
      const admin = { id: 'admin-1', name: 'Operations Admin', email: ADMIN_EMAIL, role: 'admin' };
      persistAuth(admin);
      setAccountVersion((v) => v + 1);
      return { ok: true };
    }
    const users = loadUsers();
    const found = users.find((u) => u.email.toLowerCase() === normalized);
    if (!found || found.password !== password) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    persistAuth({
      id: found.id,
      name: found.name,
      email: found.email,
      role: 'user',
    });
    return { ok: true };
  }, [persistAuth]);

  const signup = useCallback((name, email, password) => {
    const users = loadUsers();
    const normalized = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalized) || normalized === ADMIN_EMAIL) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const id = `user-${Date.now()}`;
    users.push({
      id,
      name: name.trim(),
      email: normalized,
      password,
      joinedAt: new Date().toISOString(),
    });
    saveUsers(users);
    persistAuth({ id, name: name.trim(), email: normalized, role: 'user' });
    setAccountVersion((v) => v + 1);
    return { ok: true };
  }, [persistAuth]);

  const logout = useCallback(() => {
    persistAuth(null);
  }, [persistAuth]);

  const updateProfile = useCallback(
    (patch) => {
      if (!user || user.role === 'admin') return;
      const users = loadUsers();
      const idx = users.findIndex((u) => u.id === user.id);
      if (idx === -1) return;
      users[idx] = { ...users[idx], ...patch };
      saveUsers(users);
      persistAuth({ ...user, name: patch.name ?? user.name, email: patch.email ?? user.email });
    },
    [user, persistAuth],
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin',
      accountVersion,
      login,
      signup,
      logout,
      updateProfile,
    }),
    [user, accountVersion, login, signup, logout, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export { ADMIN_EMAIL };
