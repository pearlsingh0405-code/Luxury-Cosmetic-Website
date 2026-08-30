"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/Misc";
import { searchAll } from "@/lib/search";

export function SearchResultsContent({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const results = searchAll(query);

  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Search</h1>
      <div className="relative mt-6">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden />
        <Input label="Search" hideLabel value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, ingredients, journal…" className="pl-10" />
      </div>

      {query.trim() === "" ? (
        <p className="mt-8 text-body-sm text-ink-muted">Start typing to search the catalogue, ingredient index, and journal.</p>
      ) : results.length === 0 ? (
        <div className="mt-8">
          <EmptyState title={`No results for "${query}"`} description="Try a different spelling, or browse bestsellers." />
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-line-subtle">
          {results.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="flex items-center justify-between gap-3 py-3.5">
                <span className="text-body-md text-ink">{r.title}</span>
                {r.meta && <span className="text-body-xs text-ink-muted">{r.meta}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
