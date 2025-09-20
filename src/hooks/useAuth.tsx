import React, { createContext, useContext, useEffect, useState } from 'react';

export type AuthUser = {
  name?: string;
  email: string;
  phone: string;
};

type AuthContextType = {
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
  showLogin: boolean;
  openLogin: () => void;
  closeLogin: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('sweetcraft_user');
    if (saved) {
      try { setUser(JSON.parse(saved)); } catch {}
    }
  }, []);

  const login = (u: AuthUser) => {
    setUser(u);
    localStorage.setItem('sweetcraft_user', JSON.stringify(u));
    setShowLogin(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sweetcraft_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, showLogin, openLogin: () => setShowLogin(true), closeLogin: () => setShowLogin(false) }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
