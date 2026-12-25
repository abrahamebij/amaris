"use client";

import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { getFirebase } from "@/lib/firebase";

type AuthValue = {
  user: User | null;
  loading: boolean;
  signIn: () => Promise<User | null>;
  logOut: () => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      return onAuthStateChanged(getFirebase().auth, (next) => {
        setUser(next);
        setLoading(false);
      });
    } catch (error) {
      console.error("Firebase is not configured", error);
      // Deferred so the effect doesn’t update state synchronously.
      queueMicrotask(() => setLoading(false));
    }
  }, []);

  async function signIn() {
    try {
      const result = await signInWithPopup(
        getFirebase().auth,
        new GoogleAuthProvider(),
      );
      return result.user;
    } catch (error) {
      console.error("Sign-in failed", error);
      return null;
    }
  }

  const logOut = () => signOut(getFirebase().auth);

  return (
    <AuthContext.Provider value={{ user, loading, signIn, logOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
