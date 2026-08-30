// Mock OTP identity provider — FR-AUTH-01 / FR-AUTH-06.
//
// KNOWN LIMITATION: this keeps state in an in-memory Map on the server
// process. That is correct for local dev and a single long-lived server,
// but will NOT work across multiple serverless instances in production —
// swap this module for a Redis- or DB-backed store (and the "send" step
// for a real SMS/email provider call) before launch. The adapter boundary
// is deliberately this one file.

type OtpRecord = {
  code: string;
  expiresAt: number;
  attempts: number;
  lockedUntil?: number;
  sendTimestamps: number[];
};

const store = new Map<string, OtpRecord>();

const CODE_TTL_MS = 5 * 60 * 1000;
const MAX_SENDS_PER_HOUR = 5;
const MAX_VERIFY_ATTEMPTS = 5;
const LOCKOUT_MS = 10 * 60 * 1000;

function generateCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function requestOtp(identifier: string): { ok: true; devCode: string; expiresInSeconds: number } | { ok: false; reason: "rate_limited"; retryAfterSeconds: number } {
  const now = Date.now();
  const existing = store.get(identifier);
  const recentSends = (existing?.sendTimestamps ?? []).filter((t) => now - t < 60 * 60 * 1000);

  if (recentSends.length >= MAX_SENDS_PER_HOUR) {
    const oldest = Math.min(...recentSends);
    return { ok: false, reason: "rate_limited", retryAfterSeconds: Math.ceil((60 * 60 * 1000 - (now - oldest)) / 1000) };
  }

  const code = generateCode();
  store.set(identifier, {
    code,
    expiresAt: now + CODE_TTL_MS,
    attempts: 0,
    sendTimestamps: [...recentSends, now],
  });

  return { ok: true, devCode: code, expiresInSeconds: CODE_TTL_MS / 1000 };
}

export function verifyOtp(identifier: string, code: string): { ok: true } | { ok: false; reason: "expired" | "locked" | "incorrect" | "not_found"; attemptsRemaining?: number; retryAfterSeconds?: number } {
  const now = Date.now();
  const record = store.get(identifier);
  if (!record) return { ok: false, reason: "not_found" };

  if (record.lockedUntil && record.lockedUntil > now) {
    return { ok: false, reason: "locked", retryAfterSeconds: Math.ceil((record.lockedUntil - now) / 1000) };
  }

  if (record.expiresAt < now) {
    return { ok: false, reason: "expired" };
  }

  if (record.code !== code) {
    record.attempts += 1;
    if (record.attempts >= MAX_VERIFY_ATTEMPTS) {
      record.lockedUntil = now + LOCKOUT_MS;
      return { ok: false, reason: "locked", retryAfterSeconds: LOCKOUT_MS / 1000 };
    }
    return { ok: false, reason: "incorrect", attemptsRemaining: MAX_VERIFY_ATTEMPTS - record.attempts };
  }

  store.delete(identifier);
  return { ok: true };
}
