import type { Metadata } from "next";
import { ComingSoon } from "@/components/account/ComingSoon";

export const metadata: Metadata = { title: "Gift cards", alternates: { canonical: "/gift-cards" } };

export default function GiftCardsPage() {
  return (
    <div className="container-page max-w-xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Digital gift cards</h1>
      <p className="mt-3 text-body-md text-ink-muted">Purchasable, scheduled-delivery gift cards are arriving in Phase 2 (FR-PAY-08).</p>
      <div className="mt-6">
        <ComingSoon title="Gift cards — arriving in Phase 2" description="Buy a digital gift card with a scheduled delivery date and personal message; redeemable at checkout, with partial redemption support." />
      </div>
    </div>
  );
}
