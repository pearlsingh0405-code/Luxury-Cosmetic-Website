"use client";

import { useEffect, useState } from "react";
import { CreditCard, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Misc";
import { useToast } from "@/lib/toast";
import { getPaymentMethods, deletePaymentMethod, setDefaultPaymentMethod, type SavedPaymentMethod } from "@/lib/account-data";

export default function PaymentMethodsPage() {
  const [methods, setMethods] = useState<SavedPaymentMethod[]>([]);
  const { push } = useToast();

  useEffect(() => {
    setMethods(getPaymentMethods());
  }, []);

  return (
    <div>
      <h2 className="mb-1 text-body-md font-medium text-ink">Payment methods</h2>
      <p className="mb-4 text-body-sm text-ink-muted">Saved as network tokens via our payment processor — we never store your full card number.</p>
      {methods.length === 0 ? (
        <EmptyState title="No saved cards" description="Cards you save at checkout will appear here." />
      ) : (
        <ul className="space-y-3">
          {methods.map((m) => (
            <li key={m.id} className="flex items-center justify-between rounded-md border border-line-subtle p-4">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-ink-muted" aria-hidden />
                <div>
                  <p className="text-body-sm text-ink">
                    {m.brand} •••• {m.last4}
                  </p>
                  <p className="text-body-xs text-ink-muted">Expires {m.expiry}</p>
                </div>
                {m.isDefault && <Badge tone="accent">Default</Badge>}
              </div>
              <div className="flex gap-3">
                {!m.isDefault && (
                  <button
                    onClick={() => {
                      setMethods(setDefaultPaymentMethod(m.id));
                      push("Default payment method updated");
                    }}
                    className="text-body-xs text-accent hover:underline"
                  >
                    Set default
                  </button>
                )}
                <button
                  onClick={() => {
                    setMethods(deletePaymentMethod(m.id));
                    push("Card removed");
                  }}
                  className="flex items-center gap-1 text-body-xs text-critical hover:underline"
                >
                  <Trash2 className="h-3 w-3" aria-hidden /> Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Button href="/checkout" variant="secondary" size="sm" className="mt-4">
        Add a card at checkout
      </Button>
    </div>
  );
}
