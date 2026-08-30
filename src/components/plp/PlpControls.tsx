"use client";

import { useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { Select } from "@/components/ui/Select";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { track } from "@/lib/analytics";

const CONCERN_LABELS: Record<string, string> = {
  pigmentation: "Pigmentation",
  ageing: "Ageing",
  dullness: "Dullness",
  sensitivity: "Sensitivity",
  barrier: "Barrier",
  dryness: "Dryness",
  congestion: "Congestion",
  "sun protection": "Sun protection",
};

export function PlpControls({ concerns, resultCount }: { concerns: string[]; resultCount: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeConcerns = searchParams.get("concern")?.split(",").filter(Boolean) ?? [];
  const activeSort = searchParams.get("sort") ?? "featured";
  const activeCount = activeConcerns.length + (searchParams.get("new") ? 1 : 0) + (searchParams.get("offer") ? 1 : 0) + (searchParams.get("availability") ? 1 : 0);

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null || value === "") params.delete(key);
    else params.set(key, value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function toggleConcern(c: string) {
    const next = activeConcerns.includes(c) ? activeConcerns.filter((x) => x !== c) : [...activeConcerns, c];
    updateParam("concern", next.length ? next.join(",") : null);
    track("filter_applied", { filter_type: "concern", value: c, results_count: resultCount });
  }

  const filterBody = (
    <div className="space-y-6">
      <div>
        <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Concern</p>
        <div className="mt-3 space-y-2.5">
          {concerns.map((c) => (
            <Checkbox key={c} label={CONCERN_LABELS[c] ?? c} checked={activeConcerns.includes(c)} onChange={() => toggleConcern(c)} />
          ))}
        </div>
      </div>
      <div>
        <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Availability</p>
        <div className="mt-3">
          <Checkbox label="In stock only" checked={searchParams.get("availability") === "in_stock"} onChange={(e) => updateParam("availability", e.target.checked ? "in_stock" : null)} />
        </div>
      </div>
      <div>
        <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Highlight</p>
        <div className="mt-3 space-y-2.5">
          <Checkbox label="New" checked={searchParams.get("new") === "true"} onChange={(e) => updateParam("new", e.target.checked ? "true" : null)} />
          <Checkbox label="On offer" checked={searchParams.get("offer") === "true"} onChange={(e) => updateParam("offer", e.target.checked ? "true" : null)} />
        </div>
      </div>
      {activeCount > 0 && (
        <button
          onClick={() => router.push(pathname, { scroll: false })}
          className="text-body-sm font-medium text-accent hover:underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mb-6 flex items-center justify-between gap-4 border-b border-line-subtle pb-4">
      <button onClick={() => setFiltersOpen(true)} className="flex items-center gap-2 text-body-sm font-medium text-ink lg:hidden">
        <SlidersHorizontal className="h-4 w-4" aria-hidden />
        Filters {activeCount > 0 && `(${activeCount})`}
      </button>
      <div className="hidden lg:flex lg:flex-1">{/* desktop filters render inline via sidebar in parent */}</div>
      <p className="text-body-sm text-ink-muted">{resultCount} results</p>
      <Select label="Sort by" hideLabel value={activeSort} onChange={(e) => updateParam("sort", e.target.value === "featured" ? null : e.target.value)} className="w-auto min-w-[10rem]">
        <option value="featured">Featured</option>
        <option value="best_selling">Best selling</option>
        <option value="newest">Newest</option>
        <option value="price_low">Price: low to high</option>
        <option value="price_high">Price: high to low</option>
        <option value="top_rated">Top rated</option>
      </Select>

      <Drawer open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filters" side="bottom" footer={<Button fullWidth onClick={() => setFiltersOpen(false)}>Show {resultCount} results</Button>}>
        <div className="p-5">{filterBody}</div>
      </Drawer>
    </div>
  );
}

export function DesktopFilterSidebar({ concerns }: { concerns: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeConcerns = searchParams.get("concern")?.split(",").filter(Boolean) ?? [];

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null || value === "") params.delete(key);
    else params.set(key, value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function toggleConcern(c: string) {
    const next = activeConcerns.includes(c) ? activeConcerns.filter((x) => x !== c) : [...activeConcerns, c];
    updateParam("concern", next.length ? next.join(",") : null);
  }

  return (
    <aside className="hidden w-56 shrink-0 lg:block">
      <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Concern</p>
      <div className="mt-3 space-y-2.5">
        {concerns.map((c) => (
          <Checkbox key={c} label={CONCERN_LABELS[c] ?? c} checked={activeConcerns.includes(c)} onChange={() => toggleConcern(c)} />
        ))}
      </div>
      <p className="mt-6 text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Availability</p>
      <div className="mt-3">
        <Checkbox label="In stock only" checked={searchParams.get("availability") === "in_stock"} onChange={(e) => updateParam("availability", e.target.checked ? "in_stock" : null)} />
      </div>
      <p className="mt-6 text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Highlight</p>
      <div className="mt-3 space-y-2.5">
        <Checkbox label="New" checked={searchParams.get("new") === "true"} onChange={(e) => updateParam("new", e.target.checked ? "true" : null)} />
        <Checkbox label="On offer" checked={searchParams.get("offer") === "true"} onChange={(e) => updateParam("offer", e.target.checked ? "true" : null)} />
      </div>
      {(activeConcerns.length > 0 || searchParams.get("new") || searchParams.get("offer") || searchParams.get("availability")) && (
        <button onClick={() => router.push(pathname, { scroll: false })} className="mt-6 flex items-center gap-1 text-body-sm font-medium text-accent hover:underline">
          <X className="h-3.5 w-3.5" aria-hidden /> Clear all
        </button>
      )}
    </aside>
  );
}
