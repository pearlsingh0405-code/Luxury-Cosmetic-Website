import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sustainability", alternates: { canonical: "/about/sustainability" } };

export default function SustainabilityPage() {
  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Packaging &amp; sustainability</h1>
      <div className="mt-6 space-y-6 text-body-md text-ink-muted">
        <p>
          Every primary package — bottle, jar, or tube — is glass or recyclable plastic, documented on its own product page under
          Sustainability, alongside whether a refill is available.
        </p>
        <p>
          We&apos;re building toward a refill programme across the core routine; the Renewal Serum, Barrier Cream, and Clay
          Cleanser already ship refill-ready. Outer cartons are FSC-certified.
        </p>
        <p>
          This is a working commitment, not a finished one. We&apos;d rather publish the current state honestly than round up.
        </p>
      </div>
    </div>
  );
}
