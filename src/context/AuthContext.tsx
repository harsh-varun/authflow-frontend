import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/api";
import type { User, AuthStatus } from "../@types/User";

interface AuthContextType {
  user: User | null;
  status: AuthStatus;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  const checkSession = async () => {
    try {
      const { data } = await api.get("/users/me");
      setUser(data[0]);
      setStatus("authenticated");
    } catch {
      setUser(null);
      setStatus("unauthenticated");
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  const refreshSession = async () => {
    setStatus("loading");
    await checkSession();
  };

  const logout = async () => {
    try {
      // Call your backend logout endpoint
      await api.post("/auth/logout");

      // Clear client state
      setUser(null);
      setStatus("unauthenticated");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, status, logout, refreshSession }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};