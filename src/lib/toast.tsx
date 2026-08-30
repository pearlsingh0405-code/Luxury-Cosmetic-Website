"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Toast = { id: string; message: string; tone: "positive" | "info" | "critical" };
type ToastContextValue = { push: (message: string, tone?: Toast["tone"]) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = useCallback((message: string, tone: Toast["tone"] = "positive") => {
    const id = crypto.randomUUID();
    setToasts((t) => [...t, { id, message, tone }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }, []);

  const dismiss = (id: string) => setToasts((t) => t.filter((x) => x.id !== id));

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-[90] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:items-end sm:px-6"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={cn(
              "pointer-events-auto flex w-full max-w-sm items-start gap-2.5 rounded-md border bg-surface-raised px-4 py-3 shadow-token-lg",
              t.tone === "positive" && "border-positive/30",
              t.tone === "critical" && "border-critical/30",
              t.tone === "info" && "border-line-subtle"
            )}
          >
            {t.tone === "positive" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-positive" aria-hidden />}
            {t.tone === "critical" && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-critical" aria-hidden />}
            {t.tone === "info" && <Info className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden />}
            <p className="flex-1 text-body-sm text-ink">{t.message}</p>
            <button onClick={() => dismiss(t.id)} aria-label="Dismiss notification" className="text-ink-muted hover:text-ink">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
