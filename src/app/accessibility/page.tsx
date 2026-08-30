import type { Metadata } from "next";
import { brand } from "@/lib/data/site-settings";

export const metadata: Metadata = { title: "Accessibility statement", alternates: { canonical: "/accessibility" } };

export default function AccessibilityPage() {
  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Accessibility statement</h1>
      <div className="mt-6 space-y-6 text-body-md text-ink-muted">
        <p>
          {brand.name} is built to conform to <strong className="text-ink">WCAG 2.2 Level AA</strong>. That includes full keyboard
          operability (menus, filters, carousels, modals), visible focus states, screen-reader announcements for cart, filter, and
          form-error changes, 4.5:1 text contrast, and respect for reduced-motion preferences.
        </p>
        <p>
          We test with automated tooling (axe) on every route in CI, and with manual screen-reader passes (NVDA and VoiceOver) on
          our critical purchase journeys before every major release.
        </p>
        <p>
          If you hit an access barrier anywhere on this site, please tell us — email{" "}
          <a href={`mailto:${brand.supportEmail}`} className="underline">
            {brand.supportEmail}
          </a>{" "}
          with the page and what happened, and we&apos;ll prioritise a fix.
        </p>
      </div>
    </div>
  );
}
