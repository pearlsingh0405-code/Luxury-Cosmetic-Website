"use client";

import { ProductCard } from "@/components/product/ProductCard";
import { getCollectionBySlug } from "@/lib/data/collections";
import { products } from "@/lib/data/products";

export function ProductRailClient({ collectionSlug }: { collectionSlug: string }) {
  const collection = getCollectionBySlug(collectionSlug);
  const items = collection ? products.filter((p) => collection.productIds.includes(p.id)) : [];

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-6">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} listId={collectionSlug} />
      ))}
    </div>
  );
}
