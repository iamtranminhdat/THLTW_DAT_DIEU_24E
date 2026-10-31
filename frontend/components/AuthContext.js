"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import api from "@/lib/axios";

const AuthContext = createContext(null);

function saveSession(data) {
  window.localStorage.setItem("auth_token", data.access_token);
  window.localStorage.setItem("auth_user", JSON.stringify(data.user));
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `auth_token=${encodeURIComponent(data.access_token)}; Path=/; SameSite=Lax${secure}`;
}

function clearSession() {
  window.localStorage.removeItem("auth_token");
  window.localStorage.removeItem("auth_user");
  document.cookie = "auth_token=; Path=/; Max-Age=0; SameSite=Lax";
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = window.localStorage.getItem("auth_token");
    if (!token) {
      setReady(true);
      return;
    }

    api.get("/user")
      .then(({ data }) => {
        setUser(data);
        window.localStorage.setItem("auth_user", JSON.stringify(data));
      })
      .catch(clearSession)
      .finally(() => setReady(true));
  }, []);

  const login = useCallback(async (credentials, audience = "customer") => {
    const endpoint = audience === "admin" ? "/auth/admin/login" : "/auth/login";
    const { data } = await api.post(endpoint, credentials);
    saveSession(data);
    setUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(async (details) => {
    const { data } = await api.post("/auth/register", details);
    saveSession(data);
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // Clear the local session even if the API is temporarily unavailable.
    } finally {
      clearSession();
      setUser(null);
    }
  }, []);

  const updateUser = useCallback((updatedUser) => {
    setUser(updatedUser);
    window.localStorage.setItem("auth_user", JSON.stringify(updatedUser));
  }, []);

  const value = useMemo(() => ({ user, ready, login, register, logout, updateUser }), [user, ready, login, register, logout, updateUser]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth phải được dùng bên trong AuthProvider.");
  return context;
}
