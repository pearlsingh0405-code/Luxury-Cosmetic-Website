"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/Misc";

const REASONS = [
  { value: "wrong_shade", label: "Wrong shade" },
  { value: "reaction", label: "Reaction / sensitivity" },
  { value: "damaged", label: "Arrived damaged" },
  { value: "not_as_described", label: "Not as described" },
  { value: "changed_mind", label: "Changed my mind" },
  { value: "late_delivery", label: "Arrived too late" },
];

function NewReturnForm() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const [reason, setReason] = useState(REASONS[0].value);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="max-w-md rounded-md border border-line-subtle p-6 text-center">
        <CheckCircle2 className="mx-auto h-8 w-8 text-positive" aria-hidden />
        <p className="mt-3 text-body-md font-medium text-ink">Return request received</p>
        <p className="mt-1 text-body-sm text-ink-muted">We&apos;ll email your return label or reverse-pickup slot within 24 hours. Refunds process within 5–7 days of the item reaching us.</p>
        <Button href="/account/returns" variant="secondary" className="mt-4">
          Back to returns
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md space-y-4">
      <h2 className="text-body-md font-medium text-ink">Start a return</h2>
      {orderId && <p className="text-body-sm text-ink-muted">For order reference {orderId.slice(0, 8)}…</p>}
      <Select label="Reason" value={reason} onChange={(e) => setReason(e.target.value)}>
        {REASONS.map((r) => (
          <option key={r.value} value={r.value}>
            {r.label}
          </option>
        ))}
      </Select>
      {reason === "wrong_shade" && <AlertBanner tone="info">Shade-related returns are covered by our shade-match guarantee — free exchange, no restocking fee.</AlertBanner>}
      <div>
        <label htmlFor="return-notes" className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">
          Notes (optional)
        </label>
        <textarea id="return-notes" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1.5 w-full rounded-md border border-line bg-surface-raised p-3 text-body-sm text-ink" />
      </div>
      <Button type="submit">Submit return request</Button>
    </form>
  );
}

export default function NewReturnPage() {
  return (
    <Suspense fallback={null}>
      <NewReturnForm />
    </Suspense>
  );
}
