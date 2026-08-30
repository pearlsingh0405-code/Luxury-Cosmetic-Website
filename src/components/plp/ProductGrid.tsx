"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { EmptyState } from "@/components/ui/Misc";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/lib/types";

export function ProductGrid({ products, listId }: { products: Product[]; listId: string }) {
  if (products.length === 0) {
    return (
      <EmptyState
        title="No products match those filters"
        description="Try removing a filter, or browse the full routine instead."
        action={<Button href="/collections/the-full-routine">Shop the full routine</Button>}
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-3 lg:gap-x-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} listId={listId} />
      ))}
    </div>
  );
}
