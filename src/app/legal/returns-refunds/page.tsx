import type { Metadata } from "next";

export const metadata: Metadata = { title: "Returns & refunds policy", alternates: { canonical: "/legal/returns-refunds" } };

export default function ReturnsRefundsPage() {
  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Returns &amp; refunds policy</h1>
      <div className="mt-6 space-y-6 text-body-md text-ink-muted">
        <p>
          You may return most items within <strong className="text-ink">30 days of delivery</strong>, unused or lightly used, in
          their original packaging where possible. Start a return from Account → Orders → Start a return.
        </p>
        <div>
          <h2 className="mb-2 text-body-md font-medium text-ink">Who pays return shipping</h2>
          <p>
            Free for shade mismatches, damaged items, or anything arriving different from what was ordered — covered by our
            shade-match guarantee. For a change of mind, a return-shipping fee may be deducted from your refund; this is always
            shown before you confirm the return.
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-body-md font-medium text-ink">Refund timelines</h2>
          <p>
            Once the item reaches our facility (or a self-serve approval is granted for trusted cases), refunds process within
            5–7 business days to your original payment method. Store credit, where offered, is available instantly and carries a
            small bonus incentive.
          </p>
        </div>
        <div>
          <h2 className="mb-2 text-body-md font-medium text-ink">Exchanges</h2>
          <p>Shade or size exchanges are offered as an alternative to a refund wherever stock allows.</p>
        </div>
        <div>
          <h2 className="mb-2 text-body-md font-medium text-ink">What can&apos;t be returned</h2>
          <p>For hygiene reasons, opened cleansers and any product with a broken freshness seal cannot be returned unless faulty or damaged in transit.</p>
        </div>
      </div>
    </div>
  );
}
