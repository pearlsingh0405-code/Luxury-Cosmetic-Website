import type { Review } from "@/lib/types";

// FR-PDP-08 (Reviews block) is Phase 2 [P1] — this is a light, static
// version (no submission form, moderation queue, or attribute sliders) so
// the PDP isn't a dead end while the real review provider (Okendo/Yotpo/
// Judge.me per BRD Section 22.1) is integrated.
export const reviews: Review[] = [
  {
    id: "rev_1",
    productId: "prod_renewal_serum",
    customerName: "Meera S.",
    rating: 5,
    title: "Finally, a vitamin C that doesn't turn orange",
    body: "I've gone through three vitamin C serums that oxidised within a month. This one is still doing its job at week 10. Genuinely visible brightening, no irritation.",
    verifiedPurchase: true,
    skinType: "combination",
    ageRange: "25-34",
    helpfulCount: 34,
    createdAt: "2026-02-10",
  },
  {
    id: "rev_2",
    productId: "prod_renewal_serum",
    customerName: "Arjun K.",
    rating: 4,
    title: "Gentle, but give it time",
    body: "Didn't irritate my sensitive skin like retinol did. Took about a month to see real change in texture, which tracks with what they publish.",
    verifiedPurchase: true,
    skinType: "sensitive",
    ageRange: "35-44",
    helpfulCount: 12,
    createdAt: "2026-01-28",
  },
  {
    id: "rev_3",
    productId: "prod_barrier_cream",
    customerName: "Priya N.",
    rating: 5,
    title: "My barrier actually recovered",
    body: "Used this after over-exfoliating for months. The redness and tightness genuinely calmed down within two weeks.",
    verifiedPurchase: true,
    skinType: "dry",
    ageRange: "25-34",
    helpfulCount: 41,
    createdAt: "2026-02-02",
  },
  {
    id: "rev_4",
    productId: "prod_clay_cleanser",
    customerName: "Divya R.",
    rating: 5,
    title: "No more tight, squeaky skin",
    body: "This is the first cleanser that actually leaves my skin feeling normal, not stripped.",
    verifiedPurchase: true,
    skinType: "normal",
    ageRange: "18-24",
    helpfulCount: 19,
    createdAt: "2026-01-15",
  },
  {
    id: "rev_5",
    productId: "prod_mineral_spf",
    customerName: "Fatima A.",
    rating: 5,
    title: "No cast on deep skin, finally",
    body: "Every mineral sunscreen I've tried leaves grey. This blends in completely within a minute.",
    verifiedPurchase: true,
    skinType: "combination",
    ageRange: "25-34",
    helpfulCount: 58,
    createdAt: "2026-02-14",
  },
];

export function reviewsForProduct(productId: string) {
  return reviews.filter((r) => r.productId === productId);
}
