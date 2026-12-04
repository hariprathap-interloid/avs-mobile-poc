import { login, LoginRequest } from "@/api/auth";
import {
  clearSession,
  getSession,
  saveSession,
  Session,
} from "@/lib/token-storage";
import { createContext, use, useEffect, useState } from "react";

type AuthContextValue = {
  session: Session | null;
  isLoading: boolean;
  signIn: (credentials: LoginRequest) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function restoreSession() {
      try {
        const existingSession = await getSession();
        if (isMounted) setSession(existingSession);
      } catch {
        if (isMounted) setSession(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    restoreSession();
    return () => {
      isMounted = false;
    };
  }, []);

  async function signIn(credentials: LoginRequest) {
    const response = await login(credentials);
    const newSession = await saveSession(response);
    setSession(newSession);
  }

  async function signOut(): Promise<void> {
    await clearSession();
    setSession(null);
  }
  return (
    <AuthContext.Provider value={{ session, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = use(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
