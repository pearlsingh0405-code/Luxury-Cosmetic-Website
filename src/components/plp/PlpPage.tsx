import { Suspense } from "react";
import { Breadcrumb } from "@/components/ui/Misc";
import { DesktopFilterSidebar, PlpControls } from "@/components/plp/PlpControls";
import { ProductGrid } from "@/components/plp/ProductGrid";
import { filterAndSortProducts, facetOptions, productsForCategory, type PlpSearchParams } from "@/lib/plp";
import type { Product } from "@/lib/types";

export function PlpPage({
  title,
  intro,
  breadcrumb,
  baseProducts,
  searchParams,
  listId,
}: {
  title: string;
  intro?: string;
  breadcrumb: { label: string; href?: string }[];
  baseProducts?: Product[];
  searchParams: PlpSearchParams;
  listId: string;
}) {
  const base = baseProducts ?? productsForCategory();
  const results = filterAndSortProducts(base, searchParams);
  const { concerns } = facetOptions(base);

  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumb items={breadcrumb} />
      <h1 className="mt-3 text-display-lg text-ink">{title}</h1>
      {intro && <p className="mt-2 max-w-xl text-body-md text-ink-muted">{intro}</p>}

      <Suspense fallback={null}>
        <div className="mt-8 flex gap-10">
          <DesktopFilterSidebar concerns={concerns} />
          <div className="min-w-0 flex-1">
            <PlpControls concerns={concerns} resultCount={results.length} />
            <ProductGrid products={results} listId={listId} />
          </div>
        </div>
      </Suspense>

      {/* FR-PLP-06: SEO copy renders below the grid, never above it */}
      {intro && (
        <div className="mt-16 max-w-2xl border-t border-line-subtle pt-8 text-body-sm text-ink-muted">
          <p>{intro}</p>
        </div>
      )}
    </div>
  );
}
