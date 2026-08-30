"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/account", label: "Dashboard" },
  { href: "/account/orders", label: "Orders" },
  { href: "/account/subscriptions", label: "Subscriptions" },
  { href: "/account/addresses", label: "Addresses" },
  { href: "/account/payment-methods", label: "Payment methods" },
  { href: "/account/profile", label: "Profile" },
  { href: "/account/wishlist", label: "Wishlist" },
  { href: "/account/rewards", label: "Rewards" },
  { href: "/account/returns", label: "Returns" },
];

export function AccountNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut, identifier } = useAuth();

  async function handleSignOut() {
    await signOut();
    router.push("/");
  }

  return (
    <nav aria-label="Account" className="w-full shrink-0 print:hidden lg:w-52">
      {identifier && <p className="mb-4 truncate text-body-xs text-ink-muted">Signed in as {identifier}</p>}
      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                className={cn(
                  "block whitespace-nowrap rounded-md px-3 py-2 text-body-sm",
                  active ? "bg-accent text-white" : "text-ink hover:bg-surface-sunken"
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <button onClick={handleSignOut} className="mt-4 flex items-center gap-1.5 rounded-md px-3 py-2 text-body-sm text-ink-muted hover:bg-surface-sunken">
        <LogOut className="h-3.5 w-3.5" aria-hidden />
        Sign out
      </button>
    </nav>
  );
}
