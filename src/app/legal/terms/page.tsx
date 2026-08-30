import type { Metadata } from "next";
import { brand } from "@/lib/data/site-settings";

export const metadata: Metadata = { title: "Terms of service", alternates: { canonical: "/legal/terms" } };

export default function TermsPage() {
  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Terms of service</h1>
      <p className="mt-2 text-body-xs text-ink-muted">Last updated 14 January 2026 · This page is a template — have it reviewed by counsel before launch.</p>

      <div className="prose mt-8 space-y-6 text-body-md text-ink-muted">
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">1. Who we are</h2>
          <p>
            This website is operated by {brand.legalName} ({brand.name}), registered at {brand.registeredAddress} (GSTIN {brand.gstin},
            CIN {brand.cin}). By using this site or placing an order, you agree to these terms.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">2. Orders &amp; acceptance</h2>
          <p>
            An order is an offer to purchase; we accept it when we send an order confirmation. We may decline or cancel an order —
            including for suspected fraud, pricing or stock errors — and will refund any amount already charged.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">3. Pricing &amp; taxes</h2>
          <p>All prices are displayed inclusive of applicable GST for Indian customers. MRP is shown where required by law.</p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">4. Accounts</h2>
          <p>
            You are responsible for activity under your account. Sign-in uses a one-time code sent to your email or phone; keep that
            channel secure. See our <a href="/legal/privacy" className="underline">privacy policy</a> for how we handle your data.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">5. Product claims</h2>
          <p>
            Cosmetic claims on this site are substantiated by the clinical or consumer-panel evidence disclosed alongside each claim.
            Our products are cosmetics, not drugs, and are not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">6. Returns, shipping &amp; cancellation</h2>
          <p>
            See our <a href="/legal/returns-refunds" className="underline">returns &amp; refunds</a>,{" "}
            <a href="/legal/shipping" className="underline">shipping</a>, and{" "}
            <a href="/legal/cancellation" className="underline">cancellation</a> policies. No cancellation charges apply unless
            disclosed at the time of order.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">7. Limitation of liability</h2>
          <p>
            To the extent permitted by law, our liability for any claim relating to an order is limited to the amount paid for that
            order. Nothing in these terms limits liability that cannot be limited under Indian law.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-body-md font-medium text-ink">8. Governing law &amp; grievance redressal</h2>
          <p>
            These terms are governed by the laws of India. Complaints may be raised with our Grievance Officer — details on our{" "}
            <a href="/contact" className="underline">contact page</a> — who will acknowledge within {brand.grievanceOfficer.ackSlaHours}{" "}
            hours and resolve within {brand.grievanceOfficer.resolutionSlaDays} days, per the Consumer Protection (E-Commerce) Rules,
            2020.
          </p>
        </section>
      </div>
    </div>
  );
}
