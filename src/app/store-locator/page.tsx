import type { Metadata } from "next";
import { ComingSoon } from "@/components/account/ComingSoon";

export const metadata: Metadata = { title: "Store locator", robots: { index: false }, alternates: { canonical: "/store-locator" } };

export default function StoreLocatorPage() {
  return (
    <div className="container-page max-w-xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Store locator</h1>
      <p className="mt-3 text-body-md text-ink-muted">Vernal is online-only today. Physical retail is Phase 3 (Section 2.3) of the roadmap.</p>
      <div className="mt-6">
        <ComingSoon title="Store locator — Phase 3" description="Once Vernal is available in physical retail, find nearby stockists here." />
      </div>
    </div>
  );
}
