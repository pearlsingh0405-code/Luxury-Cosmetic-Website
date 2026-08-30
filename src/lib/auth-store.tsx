"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { track } from "@/lib/analytics";

type AuthState = {
  status: "loading" | "authenticated" | "guest";
  identifier?: string;
  name?: string;
};

type SendResult = { ok: true; devCode?: string; expiresInSeconds: number } | { ok: false; message: string };
type VerifyResult = { ok: true } | { ok: false; message: string };

type AuthContextValue = AuthState & {
  requestCode: (identifier: string) => Promise<SendResult>;
  verifyCode: (identifier: string, code: string, name?: string) => Promise<VerifyResult>;
  signOut: () => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({ status: "loading" });

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      const data = await res.json();
      setState(data.authenticated ? { status: "authenticated", identifier: data.identifier, name: data.name } : { status: "guest" });
    } catch {
      setState({ status: "guest" });
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const requestCode = useCallback(async (identifier: string): Promise<SendResult> => {
    const res = await fetch("/api/auth/otp/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) return { ok: false, message: data.message ?? "Something went wrong. Try again." };
    return { ok: true, devCode: data.devCode, expiresInSeconds: data.expiresInSeconds };
  }, []);

  const verifyCode = useCallback(
    async (identifier: string, code: string, name?: string): Promise<VerifyResult> => {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, code, name }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) return { ok: false, message: data.message ?? "That code didn't work. Try again." };
      setState({ status: "authenticated", identifier: data.identifier, name });
      track(data.method === "email_otp" ? "login" : "login", { method: data.method });
      return { ok: true };
    },
    []
  );

  const signOut = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setState({ status: "guest" });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, requestCode, verifyCode, signOut, refresh }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
