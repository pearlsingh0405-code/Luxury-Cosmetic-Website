"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Art } from "@/components/ui/Art";
import { cn } from "@/lib/utils";
import type { MegaMenuItem } from "@/lib/data/navigation";

export function MegaMenu({ items, dark }: { items: MegaMenuItem[]; dark: boolean }) {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const closeTimeout = useRef<number | undefined>(undefined);

  function openNow(label: string) {
    window.clearTimeout(closeTimeout.current);
    setOpenLabel(label);
  }
  function closeSoon() {
    closeTimeout.current = window.setTimeout(() => setOpenLabel(null), 120);
  }

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-7">
        {items.map((item) => {
          const hasMenu = !!item.columns;
          const isOpen = openLabel === item.label;
          return (
            <li key={item.label} className="relative" onMouseEnter={() => hasMenu && openNow(item.label)} onMouseLeave={() => hasMenu && closeSoon()}>
              <Link
                href={item.href}
                aria-expanded={hasMenu ? isOpen : undefined}
                aria-haspopup={hasMenu ? "true" : undefined}
                onFocus={() => hasMenu && openNow(item.label)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setOpenLabel(null);
                    (e.currentTarget as HTMLElement).blur();
                  }
                }}
                className={cn("flex items-center gap-1 py-2 text-body-sm font-medium transition-colors", dark ? "text-white hover:text-white/80" : "text-ink hover:text-accent")}
              >
                {item.label}
                {hasMenu && <ChevronDown className="h-3.5 w-3.5" aria-hidden />}
              </Link>
              {hasMenu && isOpen && (
                <div
                  className="absolute left-1/2 top-full w-[42rem] -translate-x-1/2 rounded-md border border-line-subtle bg-surface-raised p-6 shadow-token-lg"
                  onMouseEnter={() => openNow(item.label)}
                  onMouseLeave={closeSoon}
                >
                  <div className="grid grid-cols-4 gap-6">
                    {item.columns!.map((col) => (
                      <div key={col.heading}>
                        <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">{col.heading}</p>
                        <ul className="mt-3 space-y-2.5">
                          {col.links.map((link) => (
                            <li key={link.href}>
                              <Link href={link.href} onClick={() => setOpenLabel(null)} className="text-body-sm text-ink hover:text-accent">
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {item.featured && (
                      <Link href={item.featured.href} onClick={() => setOpenLabel(null)} className="group block">
                        <Art kind="lifestyle" tone={item.featured.tone} aspect="aspect-[4/5]" className="rounded-md" />
                        <p className="mt-2 text-body-sm font-medium text-ink group-hover:underline">{item.featured.title}</p>
                        <p className="text-body-xs text-ink-muted">{item.featured.subtitle}</p>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
