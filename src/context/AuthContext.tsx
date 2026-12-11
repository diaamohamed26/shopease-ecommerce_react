import { createContext, useContext, useState, type ReactNode } from 'react';

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => void;
  logout: () => void;
  register: (name: string, email: string, password: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('shopease_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email: string, password: string) => {
    if (!email || !password) throw new Error('Enter your email and password');

    const account = { name: email.split('@')[0], email };
    setUser(account);
    localStorage.setItem('shopease_user', JSON.stringify(account));
  };

  const register = (name: string, email: string, password: string) => {
    if (!name || !email || !password) throw new Error('Complete all fields');

    const account = { name, email };
    setUser(account);
    localStorage.setItem('shopease_user', JSON.stringify(account));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('shopease_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('AuthProvider is missing');
  return context;
}
