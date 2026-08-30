import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cancellation policy", alternates: { canonical: "/legal/cancellation" } };

export default function CancellationPage() {
  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Cancellation policy</h1>
      <div className="mt-6 space-y-6 text-body-md text-ink-muted">
        <p>
          You can cancel any order yourself, free of charge, any time before it enters the <strong className="text-ink">packed</strong>{" "}
          stage — from Account → Orders → Cancel order. Once packed, cancellation is no longer available and the order follows our{" "}
          <a href="/legal/returns-refunds" className="underline">
            returns process
          </a>{" "}
          instead.
        </p>
        <p>No cancellation charges apply unless explicitly disclosed to you before you place the order.</p>
        <p>A cancelled order that was already charged is refunded to the original payment method within 5–7 business days.</p>
      </div>
    </div>
  );
}
