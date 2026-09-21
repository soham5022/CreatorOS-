import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/db/supabase';

interface AuthUser {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  login: (email: string) => Promise<void>;
  signup: (email: string, name: string) => Promise<void>;
  logout: () => void;
  completeOnboarding: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('creatoros_user');
    return saved ? JSON.parse(saved) : { id: 'usr_aarav', email: 'aarav@creatoros.app', name: 'Aarav Mehta' };
  });

  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    return localStorage.getItem('creatoros_onboarded') === 'true';
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('creatoros_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('creatoros_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('creatoros_onboarded', isOnboarded ? 'true' : 'false');
  }, [isOnboarded]);

  const login = async (email: string) => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signInWithOtp({ email });
    }
    const mockUser = { id: `usr_${Date.now()}`, email, name: email.split('@')[0] || 'Creator' };
    setUser(mockUser);
  };

  const signup = async (email: string, name: string) => {
    const newUser = { id: `usr_${Date.now()}`, email, name };
    setUser(newUser);
    setIsOnboarded(false);
  };

  const logout = () => {
    if (isSupabaseConfigured()) {
      supabase.auth.signOut();
    }
    setUser(null);
  };

  const completeOnboarding = () => {
    setIsOnboarded(true);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isOnboarded,
        login,
        signup,
        logout,
        completeOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
