"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { brand, footerLinks } from "@/lib/data/site-settings";
import { track } from "@/lib/analytics";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    track("newsletter_signup", { source: "footer" });
    setSubmitted(true);
  }

  return (
    <footer className="border-t border-line-subtle bg-surface-sunken print:hidden">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-display-sm text-ink">{brand.name}</p>
          <p className="mt-2 max-w-xs text-body-sm text-ink-muted">{brand.descriptor}</p>
          <form onSubmit={handleSubmit} className="mt-5 max-w-sm">
            {submitted ? (
              <p role="status" className="text-body-sm text-positive">
                You&apos;re on the list. Watch for a welcome offer.
              </p>
            ) : (
              <div className="flex items-end gap-2">
                <Input
                  label="Email address"
                  hideLabel
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-surface-raised"
                />
                <Button type="submit" size="md">
                  Join
                </Button>
              </div>
            )}
            <p className="mt-2 text-body-xs text-ink-muted">
              By signing up you agree to receive marketing emails. See our{" "}
              <Link href="/legal/privacy" className="underline">
                privacy policy
              </Link>
              . Unsubscribe anytime.
            </p>
          </form>
          <a
            href={brand.social.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Vernal on Instagram"
            className="mt-5 inline-flex rounded-md p-2 text-ink-muted hover:bg-surface-raised hover:text-ink"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>

        <FooterColumn heading="Shop" links={footerLinks.shop} />
        <FooterColumn heading="Help" links={footerLinks.help} />
        <FooterColumn heading="Brand" links={footerLinks.brand} />
      </div>

      <div className="border-t border-line-subtle">
        <div className="container-page flex flex-col gap-4 py-6 text-body-xs text-ink-muted lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-1">
            <p>
              {brand.legalName} · GSTIN {brand.gstin} · CIN {brand.cin}
            </p>
            <p>{brand.registeredAddress}</p>
            <p>
              Customer care: <a href={`mailto:${brand.supportEmail}`} className="underline">{brand.supportEmail}</a> · {brand.supportPhone}
            </p>
            <p>
              Grievance Officer: {brand.grievanceOfficer.name} · {brand.grievanceOfficer.email} — acknowledgement within {brand.grievanceOfficer.ackSlaHours}h, resolution within {brand.grievanceOfficer.resolutionSlaDays} days.
            </p>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-4 gap-y-1">
            {footerLinks.legal.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-ink hover:underline">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="container-page flex flex-wrap items-center gap-2 pb-6 text-body-xs text-ink-muted">
          <span>We accept:</span>
          {["UPI", "Visa", "Mastercard", "RuPay", "Net banking", "COD"].map((m) => (
            <span key={m} className="rounded border border-line-subtle bg-surface-raised px-2 py-0.5">
              {m}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ heading, links }: { heading: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">{heading}</p>
      <ul className="mt-3 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-body-sm text-ink hover:text-accent">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
