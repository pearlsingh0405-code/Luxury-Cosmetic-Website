"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, User, Heart, ShoppingBag } from "lucide-react";
import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { primaryNav } from "@/lib/data/navigation";
import { brand } from "@/lib/data/site-settings";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount, openCart } = useCart();
  const [bump, setBump] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    if (itemCount === 0) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 260);
    return () => window.clearTimeout(t);
  }, [itemCount]);

  useEffect(() => {
    function onSlash(e: KeyboardEvent) {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    document.addEventListener("keydown", onSlash);
    return () => document.removeEventListener("keydown", onSlash);
  }, []);

  const transparent = isHome && !scrolled;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 flex h-[var(--header-height)] items-center transition-colors duration-[var(--duration-base)] print:hidden",
          transparent ? "bg-transparent text-white" : "border-b border-line-subtle bg-surface-raised text-ink"
        )}
      >
        <div className="container-page flex w-full items-center justify-between gap-4">
          <div className="flex items-center gap-3 lg:hidden">
            <button onClick={() => setMobileOpen(true)} aria-label="Open menu" className="rounded-md p-2">
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <Link href="/" className={cn("font-display text-display-sm tracking-[0.02em]", transparent ? "text-white" : "text-ink")}>
            {brand.name}
          </Link>

          <MegaMenu items={primaryNav} dark={transparent} />

          <div className="flex items-center gap-1">
            <button onClick={() => setSearchOpen(true)} aria-label="Search (press / to open)" className="rounded-md p-2.5 hover:bg-black/5">
              <Search className="h-5 w-5" aria-hidden />
            </button>
            <Link href="/account" aria-label="Account" className="hidden rounded-md p-2.5 hover:bg-black/5 sm:block">
              <User className="h-5 w-5" aria-hidden />
            </Link>
            <Link href="/account/wishlist" aria-label="Wishlist" className="hidden rounded-md p-2.5 hover:bg-black/5 sm:block">
              <Heart className="h-5 w-5" aria-hidden />
            </Link>
            <button onClick={openCart} aria-label={`Bag, ${itemCount} item${itemCount === 1 ? "" : "s"}`} className="relative rounded-md p-2.5 hover:bg-black/5">
              <ShoppingBag className={cn("h-5 w-5 transition-transform", bump && "scale-125")} aria-hidden />
              {itemCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-clay text-[10px] font-utility text-white">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} items={primaryNav} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
