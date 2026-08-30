import type { Metadata } from "next";
import Link from "next/link";
import { helpTopics } from "@/lib/data/navigation";
import { brand } from "@/lib/data/site-settings";

export const metadata: Metadata = { title: "Help centre", alternates: { canonical: "/help" } };

export default function HelpPage() {
  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Help centre</h1>
      <p className="mt-2 text-body-md text-ink-muted">
        Can&apos;t find what you need? Email {brand.supportEmail} or call {brand.supportPhone} — we reply within a business day.
      </p>
      <ul className="mt-8 divide-y divide-line-subtle">
        {helpTopics.map((t) => (
          <li key={t.slug}>
            <Link href={`/help/${t.slug}`} className="block py-4 text-body-md text-ink hover:text-accent">
              {t.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
