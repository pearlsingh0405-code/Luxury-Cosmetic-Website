"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { Art } from "@/components/ui/Art";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { StarRating } from "@/components/ui/StarRating";
import { useCart } from "@/lib/cart-store";
import { useToast } from "@/lib/toast";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/types";

export function ProductCard({ product, listId = "plp" }: { product: Product; listId?: string }) {
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const { addLine } = useCart();
  const { push } = useToast();
  const primary = product.media.find((m) => m.type === "packshot") ?? product.media[0];
  const secondary = product.media.find((m) => m.type === "texture" || m.type === "on_skin");
  const defaultVariant = product.variants.find((v) => v.id === product.defaultVariantId) ?? product.variants[0];
  const hasMultipleVariants = product.variants.length > 1;

  function handleQuickAdd() {
    if (hasMultipleVariants) {
      setQuickAddOpen((o) => !o);
      return;
    }
    addLine(defaultVariant.id, product.slug, 1, "quickadd");
    push(`Added ${product.title} to bag`);
  }

  function addVariant(variantId: string) {
    addLine(variantId, product.slug, 1, "quickadd");
    push(`Added ${product.title} to bag`);
    setQuickAddOpen(false);
  }

  return (
    <div className="group relative flex flex-col">
      <div className="relative">
        <Link
          href={`/products/${product.slug}`}
          onClick={() => track("select_item", { list_id: listId, item: product.id })}
          className="relative block overflow-hidden rounded-md bg-neutral-100"
        >
          <Art kind="bottle-dropper" tone={(primary?.tone as never) ?? "moss"} className={cn("transition-opacity duration-[var(--duration-base)]", secondary && "group-hover:opacity-0")} />
          {secondary && (
            <Art kind="texture" tone={(secondary.tone as never) ?? "clay"} className="absolute inset-0 opacity-0 transition-opacity duration-[var(--duration-base)] group-hover:opacity-100" />
          )}
        </Link>
        <button
          type="button"
          aria-label={`Save ${product.title} to wishlist`}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow-token-sm transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Heart className="h-4 w-4" aria-hidden />
        </button>
        {product.badges?.[0] && (
          <Badge tone={product.badges[0] === "bestseller" ? "gold" : "accent"} className="absolute left-2 top-2">
            {product.badges[0] === "bestseller" ? "Bestseller" : product.badges[0] === "new" ? "New" : "Limited"}
          </Badge>
        )}
        {defaultVariant.stockState === "out_of_stock" && (
          <Badge tone="neutral" className="absolute bottom-2 left-2">
            Out of stock
          </Badge>
        )}
      </div>

      <div className="mt-3 flex flex-1 flex-col gap-1.5">
        <Link href={`/products/${product.slug}`} className="text-body-md font-medium text-ink hover:underline">
          {product.title}
        </Link>
        <p className="text-body-sm text-ink-muted">
          {product.subtitle.split("·")[0].trim()} · {defaultVariant.size}
        </p>
        <StarRating value={product.rating.average} count={product.rating.count} size="sm" />
        <div className="mt-1 flex items-center justify-between gap-2">
          <Price price={defaultVariant.price} compareAt={defaultVariant.compareAtPrice} size="sm" />
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-expanded={hasMultipleVariants ? quickAddOpen : undefined}
            className="flex h-9 items-center gap-1 rounded-full border border-line px-3 text-body-xs font-medium text-ink hover:border-accent hover:text-accent"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden />
            Quick add
          </button>
        </div>
        {quickAddOpen && (
          <div className="mt-1 flex flex-wrap gap-1.5 rounded-md border border-line-subtle bg-surface-sunken p-2">
            {product.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => addVariant(v.id)}
                disabled={v.stockState === "out_of_stock"}
                className="rounded-full border border-line bg-surface-raised px-3 py-1 text-body-xs text-ink hover:border-accent disabled:opacity-40"
              >
                {v.title}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
