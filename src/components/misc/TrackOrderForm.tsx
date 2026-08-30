"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/Misc";
import { getOrders } from "@/lib/orders";
import { cn } from "@/lib/utils";
import type { Order } from "@/lib/types";

const TIMELINE: Order["status"][] = ["confirmed", "processing", "packed", "shipped", "out_for_delivery", "delivered"];

export function TrackOrderForm({ initialOrderNumber }: { initialOrderNumber: string }) {
  const [orderNumber, setOrderNumber] = useState(initialOrderNumber);
  const [contact, setContact] = useState("");
  const [result, setResult] = useState<Order | null | undefined>(undefined);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const order = getOrders().find(
      (o) => o.orderNumber.toLowerCase() === orderNumber.trim().toLowerCase() && (o.email === contact.trim() || o.phone === contact.trim())
    );
    setResult(order ?? null);
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input label="Order number" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} placeholder="VRN-12345" required />
        <Input label="Email or phone" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Used at checkout" required />
        <Button type="submit">Track order</Button>
      </form>

      {result === null && (
        <AlertBanner tone="critical">
          We couldn&apos;t find a matching order. Double-check the order number and contact details, or{" "}
          <a href="/contact" className="underline">
            contact support
          </a>
          .
        </AlertBanner>
      )}

      {result && (
        <div className="mt-6 rounded-md border border-line-subtle p-5">
          <p className="text-body-sm font-medium text-ink">{result.orderNumber}</p>
          <ol className="mt-4 space-y-2">
            {TIMELINE.map((s, i) => {
              const currentIndex = TIMELINE.indexOf(result.status);
              return (
                <li key={s} className={cn("flex items-center gap-2 text-body-sm", i <= currentIndex ? "text-ink" : "text-ink-muted")}>
                  {i <= currentIndex ? <CheckCircle2 className="h-4 w-4 text-positive" aria-hidden /> : <Circle className="h-4 w-4" aria-hidden />}
                  {s.replace(/_/g, " ")}
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
