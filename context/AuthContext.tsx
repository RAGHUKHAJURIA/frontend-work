'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface User {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
});

// ─── Mock user (used when Firebase is not configured) ─────────────────────────

const MOCK_USER: User = {
  uid: 'mock-user-001',
  displayName: 'Priya Sharma',
  email: 'priya@example.com',
  photoURL: null,
};

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to restore session from localStorage (mock persistence)
    try {
      const saved = localStorage.getItem('nayanta_mock_user');
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch {
      // ignore
    }

    // Attempt real Firebase auth if available
    const tryFirebase = async () => {
      try {
        const { getAuth, onAuthStateChanged } = await import('firebase/auth');
        const { auth } = await import('@/lib/firebase');
        onAuthStateChanged(auth, (firebaseUser) => {
          if (firebaseUser) {
            const mapped: User = {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName,
              email: firebaseUser.email,
              photoURL: firebaseUser.photoURL,
            };
            setUser(mapped);
          } else {
            // Fall back to mock user so dev can navigate freely
            setUser(MOCK_USER);
          }
          setLoading(false);
        });
      } catch {
        // Firebase not configured — use mock user automatically
        setUser(MOCK_USER);
        setLoading(false);
      }
    };

    tryFirebase();
  }, []);

  const login = async () => {
    try {
      const { getAuth, GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');
      const { auth } = await import('@/lib/firebase');
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch {
      // Firebase not available — use mock user
      setUser(MOCK_USER);
      localStorage.setItem('nayanta_mock_user', JSON.stringify(MOCK_USER));
    }
  };

  const logout = async () => {
    try {
      const { getAuth, signOut } = await import('firebase/auth');
      const { auth } = await import('@/lib/firebase');
      await signOut(auth);
    } catch {
      // ignore
    }
    setUser(null);
    localStorage.removeItem('nayanta_mock_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}
