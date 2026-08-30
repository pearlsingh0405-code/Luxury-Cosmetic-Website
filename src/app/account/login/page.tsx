import type { Metadata } from "next";
import { LoginForm } from "@/components/account/LoginForm";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-sm">
        <h1 className="text-display-md text-ink">Sign in</h1>
        <p className="mt-2 text-body-sm text-ink-muted">
          We use a one-time code — no password to remember. Enter your email or phone to continue.
        </p>
        <LoginForm next={next} />
      </div>
    </div>
  );
}
