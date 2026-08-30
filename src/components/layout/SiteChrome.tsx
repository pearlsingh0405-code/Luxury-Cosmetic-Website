"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { brand } from "@/lib/data/site-settings";

// FR-CHK-02: checkout gets minimal chrome — no primary nav, no footer
// links beyond legal/help, no popups. Logo links back to the bag, not away.
function CheckoutHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line-subtle bg-surface-raised">
      <div className="container-page flex h-[var(--header-height)] items-center justify-between">
        <Link href="/cart" className="font-display text-display-sm text-ink">
          {brand.name}
        </Link>
        <p className="flex items-center gap-2 text-body-xs text-ink-muted">
          <ShieldCheck className="h-4 w-4" aria-hidden />
          Secure checkout
        </p>
      </div>
    </header>
  );
}

function CheckoutFooter() {
  return (
    <footer className="border-t border-line-subtle py-6">
      <div className="container-page flex flex-wrap gap-x-4 gap-y-1 text-body-xs text-ink-muted">
        <Link href="/legal/terms" className="hover:underline">
          Terms
        </Link>
        <Link href="/legal/privacy" className="hover:underline">
          Privacy
        </Link>
        <Link href="/help" className="hover:underline">
          Help
        </Link>
      </div>
    </footer>
  );
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isCheckout = pathname?.startsWith("/checkout");

  if (isCheckout) {
    return (
      <>
        <CheckoutHeader />
        <main id="main-content" className="flex-1 bg-surface-sunken">
          {children}
        </main>
        <CheckoutFooter />
      </>
    );
  }

  return (
    <>
      <AnnouncementBar />
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
