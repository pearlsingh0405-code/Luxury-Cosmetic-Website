"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { searchAll, trendingSearches, type SearchResult } from "@/lib/search";
import { track } from "@/lib/analytics";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  useEffect(() => {
    if (open) {
      setQuery("");
      setResults([]);
      const t = window.setTimeout(() => inputRef.current?.focus(), 50);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const r = searchAll(query);
      setResults(r);
      if (query.trim()) track("search", { query, results_count: r.length });
      if (query.trim() && r.length === 0) track("zero_results", { query });
    }, 180);
    return () => window.clearTimeout(id);
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[85]">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} aria-hidden />
      <div role="dialog" aria-modal="true" aria-label="Search" className="absolute inset-x-0 top-0 max-h-[85vh] overflow-y-auto bg-surface-raised shadow-token-lg">
        <div className="container-page flex items-center gap-3 border-b border-line-subtle py-5">
          <Search className="h-5 w-5 shrink-0 text-ink-muted" aria-hidden />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, ingredients, journal…"
            className="flex-1 border-0 bg-transparent text-display-sm text-ink outline-none placeholder:text-ink-muted"
          />
          <button onClick={onClose} aria-label="Close search" className="rounded-md p-2 text-ink hover:bg-surface-sunken">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="container-page py-8" aria-live="polite">
          {query.trim() === "" ? (
            <div>
              <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Trending searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {trendingSearches.map((t) => (
                  <button key={t} onClick={() => setQuery(t)} className="rounded-full border border-line px-3.5 py-1.5 text-body-sm text-ink hover:border-accent">
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-body-md text-ink">No results for &ldquo;{query}&rdquo;</p>
              <p className="mt-1 text-body-sm text-ink-muted">Try checking the spelling, or browse bestsellers instead.</p>
              <Link href="/collections/bestsellers" onClick={onClose} className="mt-4 inline-block text-body-sm font-medium text-accent hover:underline">
                Shop bestsellers
              </Link>
            </div>
          ) : (
            <ul id={listId} role="listbox" className="divide-y divide-line-subtle">
              {results.map((r) => (
                <li key={r.href} role="option" aria-selected="false">
                  <Link href={r.href} onClick={onClose} className="flex items-center justify-between gap-3 py-3.5">
                    <span className="text-body-md text-ink">{r.title}</span>
                    {r.meta && <span className="text-body-xs text-ink-muted">{r.meta}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
