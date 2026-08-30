"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { announcement } from "@/lib/data/site-settings";

const DISMISS_KEY = "vernal_announcement_dismissed_until";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(true); // default hidden until we confirm not-dismissed, avoids flash
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const until = Number(window.localStorage.getItem(DISMISS_KEY) ?? 0);
    setDismissed(until > Date.now());
  }, []);

  useEffect(() => {
    if (dismissed) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % announcement.messages.length), 5000);
    return () => window.clearInterval(id);
  }, [dismissed]);

  function dismiss() {
    const until = Date.now() + announcement.dismissForDays * 24 * 60 * 60 * 1000;
    window.localStorage.setItem(DISMISS_KEY, String(until));
    setDismissed(true);
  }

  if (dismissed) return null;
  const current = announcement.messages[index];

  return (
    <div className="relative flex h-[var(--announcement-height)] items-center justify-center bg-brand-ink px-10 text-center text-body-xs text-white print:hidden">
      <Link href={current.href} className="hover:underline">
        {current.text}
      </Link>
      <button
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-white/10"
      >
        <X className="h-3.5 w-3.5" aria-hidden />
      </button>
    </div>
  );
}
