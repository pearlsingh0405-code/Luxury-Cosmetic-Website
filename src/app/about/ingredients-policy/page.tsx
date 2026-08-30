import type { Metadata } from "next";

export const metadata: Metadata = { title: "Ingredient policy", alternates: { canonical: "/about/ingredients-policy" } };

const BANNED = [
  "Parabens", "Sulfates (SLS/SLES)", "Phthalates", "Formaldehyde & formaldehyde-releasers", "Mineral oil",
  "Synthetic fragrance (undisclosed)", "Triclosan", "Hydroquinone", "Oxybenzone & octinoxate",
];

export default function IngredientsPolicyPage() {
  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Ingredient &amp; formulation policy</h1>
      <div className="mt-6 space-y-6 text-body-md text-ink-muted">
        <p>
          Every formula is built from a positive list of actives with published, dated clinical or consumer-panel support — not
          the other way around. If we can&apos;t substantiate a claim to the standard shown on each product page, we don&apos;t
          make the claim.
        </p>
        <p>We formulate without the following, across the entire range:</p>
        <ul className="grid grid-cols-2 gap-2 text-body-sm">
          {BANNED.map((b) => (
            <li key={b} className="rounded-md bg-surface-sunken px-3 py-2 text-ink">
              {b}
            </li>
          ))}
        </ul>
        <p>
          Full INCI lists, in descending order of concentration as required by Indian and international cosmetic regulation, are
          published on every product page — never abbreviated, never omitted.
        </p>
        <p>
          We do not test on animals, at any stage, in any market we sell into. Where a market requires animal testing for
          registration, we do not sell there.
        </p>
      </div>
    </div>
  );
}
