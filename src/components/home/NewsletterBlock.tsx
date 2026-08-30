"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";

export function NewsletterBlock({ heading, body }: { heading: string; body: string }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    track("newsletter_signup", { source: "homepage_block" });
    setSubmitted(true);
  }

  return (
    <section className="bg-brand-moss py-14 text-white sm:py-20">
      <div className="container-page text-center">
        <h2 className="mx-auto max-w-md text-display-md">{heading}</h2>
        <p className="mx-auto mt-3 max-w-sm text-body-sm text-white/80">{body}</p>
        {submitted ? (
          <p role="status" className="mt-6 text-body-sm">
            You&apos;re on the list — check your inbox for a welcome offer.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-6 flex max-w-sm items-end gap-2 text-left">
            <div className="flex-1 [&_label]:text-white/70 [&_input]:bg-white [&_input]:text-ink">
              <Input label="Email address" hideLabel type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <Button type="submit" variant="secondary" className="border-white text-white hover:bg-white/10">
              Join
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
