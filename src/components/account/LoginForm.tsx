"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/Misc";
import { useAuth } from "@/lib/auth-store";

export function LoginForm({ next }: { next?: string }) {
  const { requestCode, verifyCode, refresh } = useAuth();
  const [step, setStep] = useState<"identifier" | "code">("identifier");
  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState("");
  const [devCode, setDevCode] = useState<string | undefined>();
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  async function handleRequestCode(e: React.FormEvent) {
    e.preventDefault();
    setError(undefined);
    setLoading(true);
    const result = await requestCode(identifier.trim());
    setLoading(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setDevCode(result.devCode);
    setStep("code");
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setError(undefined);
    setLoading(true);
    const result = await verifyCode(identifier.trim(), code.trim());
    setLoading(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    await refresh();
    // Hard navigation, not router.push: the client route cache may hold a
    // pre-login redirect-to-login response for this URL (e.g. prefetched
    // while signed out), which a soft push can replay instead of
    // re-checking proxy.ts against the just-set session cookie.
    window.location.href = next && next.startsWith("/") ? next : "/account";
  }

  if (step === "identifier") {
    return (
      <form onSubmit={handleRequestCode} className="mt-6 space-y-4">
        <Input
          label="Email or phone number"
          type="text"
          autoComplete="username"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="you@example.com or 98765 43210"
          required
        />
        {error && <AlertBanner tone="critical">{error}</AlertBanner>}
        <Button type="submit" fullWidth size="lg" loading={loading}>
          Send code
        </Button>
        <p className="text-body-xs text-ink-muted">
          By continuing you agree to our{" "}
          <a href="/legal/terms" className="underline">
            terms
          </a>{" "}
          and{" "}
          <a href="/legal/privacy" className="underline">
            privacy policy
          </a>
          .
        </p>
      </form>
    );
  }

  return (
    <form onSubmit={handleVerify} className="mt-6 space-y-4">
      <p className="text-body-sm text-ink">
        We sent a 6-digit code to <strong>{identifier}</strong>.
      </p>
      {devCode && (
        <AlertBanner tone="info">
          Demo mode — no SMS/email provider is connected. Your code is <strong className="font-utility">{devCode}</strong>.
        </AlertBanner>
      )}
      <Input
        label="6-digit code"
        inputMode="numeric"
        autoComplete="one-time-code"
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
        placeholder="123456"
        required
      />
      {error && <AlertBanner tone="critical">{error}</AlertBanner>}
      <Button type="submit" fullWidth size="lg" loading={loading} disabled={code.length !== 6}>
        Verify & continue
      </Button>
      <button type="button" onClick={() => setStep("identifier")} className="block text-body-xs text-ink-muted underline">
        Use a different email or phone
      </button>
    </form>
  );
}
