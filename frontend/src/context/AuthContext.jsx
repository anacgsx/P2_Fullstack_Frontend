import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);
const TOKEN_KEY = 'p2_token';
const USER_KEY = 'p2_user';

function getStoredUser() {
  try {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(getStoredUser);
  const [loading, setLoading] = useState(false);

  const saveSession = useCallback((session) => {
    localStorage.setItem(TOKEN_KEY, session.token);
    localStorage.setItem(USER_KEY, JSON.stringify(session.user));
    setToken(session.token);
    setUser(session.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const login = useCallback(async (credentials) => {
    setLoading(true);
    try {
      const session = await authService.login(credentials);
      saveSession(session);
      return session;
    } finally {
      setLoading(false);
    }
  }, [saveSession]);

  const register = useCallback(async (payload) => {
    setLoading(true);
    try {
      const session = await authService.register(payload);
      saveSession(session);
      return session;
    } finally {
      setLoading(false);
    }
  }, [saveSession]);

  useEffect(() => {
    const handleUnauthorized = () => logout();
    window.addEventListener('p2:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('p2:unauthorized', handleUnauthorized);
  }, [logout]);

  const value = useMemo(() => ({
    token,
    user,
    loading,
    isAuthenticated: Boolean(token),
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout
  }), [token, user, loading, login, register, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth deve ser usado dentro de AuthProvider.');
  return context;
}
