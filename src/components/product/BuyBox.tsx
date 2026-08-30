"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Share2, Truck, Bell } from "lucide-react";
import { Price } from "@/components/ui/Price";
import { StarRating } from "@/components/ui/StarRating";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Art } from "@/components/ui/Art";
import { useCart } from "@/lib/cart-store";
import { useCurrency } from "@/lib/currency";
import { useToast } from "@/lib/toast";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { Product, Variant } from "@/lib/types";

const SERVICEABLE_PINCODE_PREFIXES = ["1", "2", "3", "4", "5", "6", "7", "8"]; // demo: most pincodes serviceable
const NON_COD_PREFIXES = ["19"]; // demo: a slice of pincodes ineligible for COD

export function BuyBox({ product, initialVariantId }: { product: Product; initialVariantId?: string }) {
  const router = useRouter();
  const { addLine } = useCart();
  const { format } = useCurrency();
  const { push } = useToast();
  const [variantId, setVariantId] = useState(initialVariantId ?? product.defaultVariantId);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [pincodeResult, setPincodeResult] = useState<{ eta: string; cod: boolean } | null>(null);
  const [notifyRequested, setNotifyRequested] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting), { rootMargin: "-64px 0px 0px 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const variant = useMemo<Variant>(() => product.variants.find((v) => v.id === variantId) ?? product.variants[0], [product.variants, variantId]);

  function selectVariant(v: Variant) {
    setVariantId(v.id);
    track("select_variant", { item_id: product.id, variant_type: "size", variant_value: v.size });
    router.replace(`/products/${product.slug}/${v.size}`, { scroll: false });
  }

  function handleAddToBag() {
    addLine(variant.id, product.slug, quantity, "pdp");
    push(`Added ${product.title} (${variant.title}) to bag`);
  }

  function checkPincode(e: React.FormEvent) {
    e.preventDefault();
    if (pincode.length !== 6) return;
    const serviceable = SERVICEABLE_PINCODE_PREFIXES.includes(pincode[0]);
    const cod = serviceable && !NON_COD_PREFIXES.includes(pincode.slice(0, 2));
    setPincodeResult(serviceable ? { eta: "2–4 business days", cod } : { eta: "Not currently serviceable", cod: false });
  }

  async function handleShare() {
    const url = `${window.location.origin}/products/${product.slug}?utm_source=share&utm_medium=pdp`;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.title, url });
        return;
      } catch {
        // user cancelled — fall through to clipboard
      }
    }
    await navigator.clipboard.writeText(url);
    push("Link copied");
  }

  function requestBackInStock() {
    setNotifyRequested(true);
    track("back_in_stock_subscribed", { item_id: product.id, variant: variant.sku });
    push("We'll email you the moment this is back.");
  }

  const unitLabel = variant.unit !== "count" ? `${format({ amount: Math.round(variant.price.amount / parseInt(variant.size)), currency: variant.price.currency })}/${variant.unit}` : undefined;
  const outOfStock = variant.stockState === "out_of_stock";
  const lowStock = variant.stockState === "low_stock";

  return (
    <div>
      <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">{product.brandLine}</p>
      <h1 className="mt-1 text-display-lg text-ink">{product.title}</h1>
      <p className="mt-1.5 text-body-md text-ink-muted">{product.subtitle}</p>

      <a href="#reviews" className="mt-3 inline-block">
        <StarRating value={product.rating.average} count={product.rating.count} />
      </a>

      <div className="mt-4">
        <Price price={variant.price} compareAt={variant.compareAtPrice} unitLabel={unitLabel} size="lg" />
      </div>

      <div className="mt-6">
        <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">
          Size — <span className="text-ink">{variant.title}</span>
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Select size">
          {product.variants.map((v) => (
            <button
              key={v.id}
              role="radio"
              aria-checked={v.id === variant.id}
              disabled={v.stockState === "out_of_stock"}
              onClick={() => selectVariant(v)}
              className={cn(
                "rounded-full border px-4 py-2 text-body-sm transition-colors",
                v.id === variant.id ? "border-ink bg-ink text-white" : "border-line text-ink hover:border-ink",
                v.stockState === "out_of_stock" && "cursor-not-allowed opacity-40"
              )}
            >
              {v.title}
              {v.stockState === "out_of_stock" && " · Out of stock"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        {outOfStock ? (
          <Badge tone="neutral">Out of stock</Badge>
        ) : lowStock ? (
          <Badge tone="caution">Only {variant.inventory} left</Badge>
        ) : (
          <Badge tone="positive">In stock — dispatched within 24h</Badge>
        )}
      </div>

      <div className="mt-6 flex items-stretch gap-3">
        {!outOfStock && <QuantityStepper quantity={quantity} onChange={setQuantity} max={Math.min(10, variant.inventory)} />}
        {outOfStock ? (
          <Button onClick={requestBackInStock} disabled={notifyRequested} fullWidth size="lg">
            <Bell className="h-4 w-4" aria-hidden />
            {notifyRequested ? "We'll notify you" : "Notify me when back"}
          </Button>
        ) : (
          <Button onClick={handleAddToBag} fullWidth size="lg">
            Add to bag — {format({ amount: variant.price.amount * quantity, currency: variant.price.currency })}
          </Button>
        )}
      </div>
      <div ref={sentinelRef} aria-hidden />

      <div className="mt-3 flex gap-3">
        <Button variant="secondary" size="sm" className="flex-1">
          <Heart className="h-4 w-4" aria-hidden />
          Add to wishlist
        </Button>
        <Button variant="secondary" size="sm" onClick={handleShare} aria-label="Share this product">
          <Share2 className="h-4 w-4" aria-hidden />
        </Button>
      </div>

      <form onSubmit={checkPincode} className="mt-8 rounded-md border border-line-subtle p-4">
        <div className="flex items-center gap-2 text-body-sm font-medium text-ink">
          <Truck className="h-4 w-4" aria-hidden />
          Check delivery date & COD eligibility
        </div>
        <div className="mt-3 flex items-end gap-2">
          <Input label="Pincode" hideLabel value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Enter pincode" inputMode="numeric" />
          <Button type="submit" variant="secondary">
            Check
          </Button>
        </div>
        {pincodeResult && (
          <p className={cn("mt-2 text-body-xs", pincodeResult.eta.startsWith("Not") ? "text-critical" : "text-ink-muted")}>
            {pincodeResult.eta.startsWith("Not")
              ? "We don't currently deliver to this pincode."
              : `Delivery in ${pincodeResult.eta}. ${pincodeResult.cod ? "Cash on delivery available." : "Cash on delivery is not available for this pincode."}`}
          </p>
        )}
      </form>

      {showSticky && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-subtle bg-surface-raised/95 shadow-token-lg backdrop-blur-sm">
          <div className="container-page flex items-center gap-3 py-3">
            <Art kind="bottle-dropper" tone="moss" aspect="aspect-square" grain={false} className="w-11 shrink-0 rounded-md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-sm font-medium text-ink">{product.title}</p>
              <p className="text-body-xs text-ink-muted">{variant.title}</p>
            </div>
            <Price price={variant.price} size="sm" className="hidden sm:inline-flex" />
            {outOfStock ? (
              <Button onClick={requestBackInStock} disabled={notifyRequested} size="md">
                Notify me
              </Button>
            ) : (
              <Button onClick={handleAddToBag} size="md">
                Add to bag
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
