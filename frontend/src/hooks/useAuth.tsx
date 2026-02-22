import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { api } from '@/services/api';
import { User } from '@/types';

type AuthCtxType = {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  login: (tokenOrPin: string, isPin?: boolean) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthCtxType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const userData = await api.getCurrentUser();
        setUser(userData);
        setIsAuthenticated(true);
      } catch {
        api.clearToken();
      }
    }
    setIsLoading(false);
  };

  const login = async (tokenOrPin: string, isPin = false) => {
    const response = isPin 
      ? await api.verifyTokenOrPin(undefined, tokenOrPin)
      : await api.verifyTokenOrPin(tokenOrPin);
    api.setToken(response.token);
    const userData = await api.getCurrentUser();
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    api.clearToken();
    setUser(null);
    setIsAuthenticated(false);
  };

  const value: AuthCtxType = {
    isAuthenticated,
    isLoading,
    user,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
