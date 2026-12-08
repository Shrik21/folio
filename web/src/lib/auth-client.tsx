"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api, safeReturnTo } from "./api";
import type { AuthUser } from "./types";

type Status = "loading" | "authenticated" | "unauthenticated" | "error";

type AuthState = {
  status: Status;
  user: AuthUser | null;
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

async function loadSession(): Promise<{ status: Exclude<Status, "loading">; user: AuthUser | null }> {
  try {
    const session = await api.session();
    if (session.authenticated && session.user) {
      return { status: "authenticated", user: session.user };
    }
    return { status: "unauthenticated", user: null };
  } catch {
    return { status: "error", user: null };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const [user, setUser] = useState<AuthUser | null>(null);

  const refresh = async () => {
    const next = await loadSession();
    setUser(next.user);
    setStatus(next.status);
  };

  useEffect(() => {
    let cancelled = false;
    loadSession().then((next) => {
      if (cancelled) return;
      setUser(next.user);
      setStatus(next.status);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const signOut = async () => {
    await api.logout();
    try {
      sessionStorage.removeItem("folio-onboarding");
      for (let index = sessionStorage.length - 1; index >= 0; index--) {
        const key = sessionStorage.key(index);
        if (key?.startsWith("folio-resume-update-v1:")) sessionStorage.removeItem(key);
      }
    } catch {
      /* ignore */
    }
    window.location.href = "/login"; // full navigation after cookie logout
  };

  return <AuthContext.Provider value={{ status, user, refresh, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used within AuthProvider");
  return value;
}

export function startSignIn(provider: "google" | "github", returnTo: string) {
  window.location.href = `/api/auth/${provider}/start?returnTo=${encodeURIComponent(safeReturnTo(returnTo))}`;
}
