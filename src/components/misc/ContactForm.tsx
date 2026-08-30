"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

function Form() {
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [orderRef] = useState(searchParams.get("order") ?? "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex items-center gap-3 rounded-md bg-positive-bg p-4 text-positive">
        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
        <p className="text-body-sm">Message sent — we&apos;ll reply within a business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Your name" required />
      <Input label="Email" type="email" required />
      <Select label="Topic" defaultValue="order">
        <option value="order">An order</option>
        <option value="product">Product question</option>
        <option value="returns">Returns</option>
        <option value="other">Something else</option>
      </Select>
      {orderRef && <Input label="Order reference" defaultValue={orderRef} />}
      <div>
        <label htmlFor="contact-message" className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">
          Message
        </label>
        <textarea id="contact-message" required rows={5} className="mt-1.5 w-full rounded-md border border-line bg-surface-raised p-3 text-body-sm text-ink" />
      </div>
      <Button type="submit">Send message</Button>
    </form>
  );
}

export function ContactForm() {
  return (
    <Suspense fallback={null}>
      <Form />
    </Suspense>
  );
}
