import type { Metadata } from "next";

export const metadata: Metadata = { title: "Cookie policy", alternates: { canonical: "/legal/cookies" } };

const CATEGORIES = [
  { name: "Essential", desc: "Required for the site to function — cart, checkout, sign-in. Cannot be switched off.", optional: false },
  { name: "Analytics", desc: "Helps us understand site usage (GA4). Only fires after you consent.", optional: true },
  { name: "Marketing", desc: "Powers ad measurement and retargeting (Meta Conversions API, Google Ads). Only fires after you consent.", optional: true },
  { name: "Personalisation", desc: "Remembers preferences like currency and recently viewed products.", optional: true },
];

export default function CookiesPage() {
  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Cookie policy</h1>
      <p className="mt-4 text-body-md text-ink-muted">
        We use Consent Mode: no non-essential cookie or tracking tag fires until you choose &ldquo;Accept&rdquo; in the banner, and
        &ldquo;Reject all&rdquo; is given equal visual weight. You can change your choice anytime from the link in our footer.
      </p>
      <ul className="mt-8 divide-y divide-line-subtle">
        {CATEGORIES.map((c) => (
          <li key={c.name} className="py-4">
            <p className="text-body-sm font-medium text-ink">
              {c.name} {!c.optional && <span className="text-ink-muted">(always on)</span>}
            </p>
            <p className="mt-1 text-body-sm text-ink-muted">{c.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
