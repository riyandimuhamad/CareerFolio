/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../lib/api';

// Status login admin diambil dari server (cookie httpOnly). Browser tidak menyimpan rahasia apa pun.
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [state, setState] = useState({ checked: false, isAuthenticated: false, storage: null });

  const refresh = useCallback(async () => {
    try {
      const s = await api.admin.session();
      setState({ checked: true, isAuthenticated: true, storage: s.storage });
    } catch {
      setState({ checked: true, isAuthenticated: false, storage: null });
    }
  }, []);

  // Sesi hanya dicek di area admin, supaya pengunjung biasa tidak memicu permintaan ke server.
  const { pathname } = useLocation();
  const needsCheck = !state.checked && /^\/(admin|login)/.test(pathname);

  useEffect(() => {
    if (!needsCheck) return;
    let alive = true;
    api.admin
      .session()
      .then((s) => alive && setState({ checked: true, isAuthenticated: true, storage: s.storage }))
      .catch(() => alive && setState({ checked: true, isAuthenticated: false, storage: null }));
    return () => {
      alive = false;
    };
  }, [needsCheck]);

  const login = async (password) => {
    await api.admin.login(password);
    await refresh();
  };

  const logout = async () => {
    await api.admin.logout().catch(() => {});
    setState({ checked: true, isAuthenticated: false, storage: null });
  };

  const expire = useCallback(() => setState({ checked: true, isAuthenticated: false, storage: null }), []);

  return (
    <AuthContext.Provider value={{ ...state, loading: !state.checked, login, logout, expire }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
