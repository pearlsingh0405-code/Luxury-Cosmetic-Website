"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/lib/cart-store";
import { useToast } from "@/lib/toast";
import { useCurrency } from "@/lib/currency";
import { products } from "@/lib/data/products";
import type { Product } from "@/lib/types";

const RECENTLY_VIEWED_KEY = "vernal_recently_viewed";

export function CrossSell({ product }: { product: Product }) {
  const routine = products.filter((p) => p.id !== product.id).sort((a, b) => (a.routineStep ?? 99) - (b.routineStep ?? 99));
  const youMayAlsoLike = products.filter((p) => p.id !== product.id && p.concerns.some((c) => product.concerns.includes(c))).slice(0, 3);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
      const slugs: string[] = raw ? JSON.parse(raw) : [];
      const next = [product.slug, ...slugs.filter((s) => s !== product.slug)].slice(0, 6);
      window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
      setRecentlyViewed(
        next
          .filter((s) => s !== product.slug)
          .map((s) => products.find((p) => p.slug === s))
          .filter(Boolean) as Product[]
      );
    } catch {
      // localStorage unavailable — skip recently-viewed
    }
  }, [product.slug]);

  return (
    <div className="mt-16 space-y-16">
      <Rail heading="Complete the routine" subheading="Steps 1–4, in order." products={routine} listId="complete-routine" />
      <FrequentlyBoughtTogether product={product} companions={routine.slice(0, 2)} />
      {youMayAlsoLike.length > 0 && <Rail heading="You may also like" products={youMayAlsoLike} listId="you-may-also-like" />}
      {recentlyViewed.length > 0 && <Rail heading="Recently viewed" products={recentlyViewed} listId="recently-viewed" />}
    </div>
  );
}

function Rail({ heading, subheading, products, listId }: { heading: string; subheading?: string; products: Product[]; listId: string }) {
  if (products.length === 0) return null;
  return (
    <section>
      <h2 className="text-display-sm text-ink">{heading}</h2>
      {subheading && <p className="mt-1 text-body-sm text-ink-muted">{subheading}</p>}
      <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} listId={listId} />
        ))}
      </div>
    </section>
  );
}

function FrequentlyBoughtTogether({ product, companions }: { product: Product; companions: Product[] }) {
  const { addLine } = useCart();
  const { push } = useToast();
  const { format } = useCurrency();
  const bundle = [product, ...companions];
  const total = bundle.reduce((sum, p) => sum + p.variants[0].price.amount, 0);
  const discounted = Math.round(total * 0.95);

  function addBundle() {
    bundle.forEach((p) => addLine(p.variants[0].id, p.slug, 1, "upsell"));
    push("Bundle added to bag");
  }

  if (companions.length === 0) return null;

  return (
    <section>
      <h2 className="text-display-sm text-ink">Frequently bought together</h2>
      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-md border border-line-subtle p-5">
        {bundle.map((p, i) => (
          <div key={p.id} className="flex items-center gap-3">
            <Link href={`/products/${p.slug}`} className="text-body-sm font-medium text-ink hover:underline">
              {p.title}
            </Link>
            {i < bundle.length - 1 && <span className="text-ink-muted">+</span>}
          </div>
        ))}
        <div className="ml-auto flex items-center gap-3">
          <div className="text-right">
            <p className="text-body-xs text-ink-muted line-through">{format({ amount: total, currency: "INR" })}</p>
            <p className="text-body-md font-utility text-ink">{format({ amount: discounted, currency: "INR" })}</p>
          </div>
          <Button onClick={addBundle}>Add bundle to bag</Button>
        </div>
      </div>
    </section>
  );
}
