"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import type { MegaMenuItem } from "@/lib/data/navigation";

export function MobileNav({ open, onClose, items }: { open: boolean; onClose: () => void; items: MegaMenuItem[] }) {
  const [active, setActive] = useState<MegaMenuItem | null>(null);

  function close() {
    onClose();
    setActive(null);
  }

  return (
    <Drawer open={open} onClose={close} title="Menu" side="left">
      {active ? (
        <div className="p-5">
          <button onClick={() => setActive(null)} className="mb-4 flex items-center gap-1 text-body-sm text-ink-muted">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Back
          </button>
          <p className="mb-3 text-body-md font-medium text-ink">{active.label}</p>
          <div className="space-y-6">
            {active.columns!.map((col) => (
              <div key={col.heading}>
                <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">{col.heading}</p>
                <ul className="mt-2.5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} onClick={close} className="text-body-md text-ink">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <ul className="p-5">
          {items.map((item) => (
            <li key={item.label} className="border-b border-line-subtle">
              {item.columns ? (
                <button onClick={() => setActive(item)} className="flex w-full items-center justify-between py-4 text-body-md text-ink">
                  {item.label}
                  <ChevronRight className="h-4 w-4 text-ink-muted" aria-hidden />
                </button>
              ) : (
                <Link href={item.href} onClick={close} className="block py-4 text-body-md text-ink">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}
