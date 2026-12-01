import { createContext, useContext, useEffect, useState } from "react";

type User = { name: string; email: string };
type AuthContextValue = { user: User | null; login: (email: string, password: string) => boolean; logout: () => void };
const AuthContext = createContext<AuthContextValue | null>(null);
const KEY = "arrecife-user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => { try { return JSON.parse(localStorage.getItem(KEY) ?? "null") as User | null; } catch { return null; } });
  useEffect(() => user ? localStorage.setItem(KEY, JSON.stringify(user)) : localStorage.removeItem(KEY), [user]);
  const login = (email: string, password: string) => { if (!email || password.length < 6) return false; setUser({ name: email.split("@")[0], email }); return true; };
  return <AuthContext.Provider value={{ user, login, logout: () => setUser(null) }}>{children}</AuthContext.Provider>;
}
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error("useAuth must be used within AuthProvider"); return value; }
