import { cookies } from "next/headers";

// KNOWN LIMITATION: session token is an unsigned base64 JSON payload for
// demo purposes only. Replace with a signed/opaque session per FR-AUTH-07
// (rotating refresh token, HTTP-only/Secure/SameSite=Lax — the cookie
// attributes below are already set correctly) before production use.

export const SESSION_COOKIE = "vernal_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days, "remember me" ceiling per FR-AUTH-07

export type Session = {
  identifier: string;
  method: "email_otp" | "phone_otp";
  name?: string;
  createdAt: number;
};

export async function createSession(session: Session) {
  const store = await cookies();
  store.set(SESSION_COOKIE, Buffer.from(JSON.stringify(session)).toString("base64url"), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function getSession(): Promise<Session | null> {
  const store = await cookies();
  const raw = store.get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(raw, "base64url").toString("utf-8")) as Session;
  } catch {
    return null;
  }
}

export async function destroySession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}
