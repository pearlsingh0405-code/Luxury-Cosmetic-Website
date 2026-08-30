import type { Metadata } from "next";
import { brand } from "@/lib/data/site-settings";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/legal/privacy" } };

export default function PrivacyPage() {
  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Privacy policy</h1>
      <p className="mt-2 text-body-xs text-ink-muted">Last updated 14 January 2026 · Written to align with India&apos;s DPDP Act, 2023, with GDPR-readiness. This page is a template — have it reviewed by counsel before launch.</p>

      <div className="prose mt-8 space-y-6 text-body-md text-ink-muted">
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">What we collect</h2>
          <p>
            Contact details (email, phone), delivery addresses, order and payment-status history (never full card numbers — see
            below), and, if you choose to share them, skin-profile preferences to personalise recommendations.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">Why we collect it</h2>
          <p>
            Purpose-limited: to fulfil orders, secure your account (one-time-code sign-in), provide support, and — only with your
            separate, unbundled consent — send marketing by email, SMS, or WhatsApp. Consent text, timestamp, and source are recorded
            for every marketing opt-in.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">Payments</h2>
          <p>
            Card details are captured directly by our payment processor&apos;s PCI-DSS-compliant hosted fields — they never reach our
            servers. Saved cards are stored as network tokens, never as full card numbers.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">Your rights</h2>
          <p>
            Under the DPDP Act you can access, correct, or erase your data, and withdraw consent at any time — as easily as you gave
            it. Use Account → Profile → Your data, or contact our Data Protection Officer, {brand.dpo.name} ({brand.dpo.email}).
            We respond within the statutory window.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">Cookies &amp; tracking</h2>
          <p>
            See our <a href="/legal/cookies" className="underline">cookie policy</a> for the categories we use and how to manage
            consent. No non-essential cookie or tag fires before you choose &ldquo;Accept&rdquo; in the consent banner.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">Data breach notification</h2>
          <p>We maintain a documented incident-response procedure and will notify affected users and the relevant authority as required by law in the event of a breach.</p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">Retention</h2>
          <p>Transaction records are retained for the period required by tax and consumer-protection law even after an account deletion request; all other personal data is deleted or anonymised once its purpose is fulfilled.</p>
        </section>
      </div>
    </div>
  );
}
