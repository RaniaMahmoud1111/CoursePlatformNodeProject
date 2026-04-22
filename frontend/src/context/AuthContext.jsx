import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loginUser, registerUser } from "../services/authService";

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = "auth_user";
const TOKEN_STORAGE_KEY = "token";

export function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(() => {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (authUser) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authUser));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [authUser]);

  const persistSession = (payload) => {
    const user = payload?.user || null;
    const token = payload?.token || null;

    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    }
    setAuthUser(user);
  };

  const login = async (formData) => {
    setIsLoading(true);
    try {
      const payload = await loginUser(formData);
      persistSession(payload);
      return payload;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (formData) => {
    setIsLoading(true);
    try {
      const payload = await registerUser(formData);
      persistSession(payload);
      return payload;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setAuthUser(null);
  };

  const value = useMemo(
    () => ({
      authUser,
      setAuthUser,
      login,
      register,
      logout,
      isLoading,
      isAuthenticated: Boolean(authUser),
    }),
    [authUser, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
