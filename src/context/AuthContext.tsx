import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  username: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  register: (username: string, password: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = "demo-auth-user";
const LOCAL_STORAGE_USERS = "demo-auth-users";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (username: string, password: string) => {
    const users = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USERS) || "[]");
    const found = users.find((u: any) => u.username === username && u.password === password);
    if (found) {
      setUser({ username });
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ username }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const register = (username: string, password: string) => {
    let users = JSON.parse(localStorage.getItem(LOCAL_STORAGE_USERS) || "[]");
    if (users.find((u: any) => u.username === username)) return false;
    users.push({ username, password });
    localStorage.setItem(LOCAL_STORAGE_USERS, JSON.stringify(users));
    setUser({ username });
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ username }));
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
