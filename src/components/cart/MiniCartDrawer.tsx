"use client";

import Link from "next/link";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { Art } from "@/components/ui/Art";
import { Price } from "@/components/ui/Price";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { EmptyState } from "@/components/ui/Misc";
import { useCart, FREE_SHIPPING_THRESHOLD_INR_MINOR } from "@/lib/cart-store";
import { useCurrency } from "@/lib/currency";
import { findVariantById } from "@/lib/data/products";
import { X } from "lucide-react";

export function MiniCartDrawer() {
  const { isOpen, closeCart, lines, updateQuantity, removeLine, subtotal, freeShippingRemaining } = useCart();
  const { format } = useCurrency();

  const progressPct = Math.min(100, Math.round(((FREE_SHIPPING_THRESHOLD_INR_MINOR - freeShippingRemaining) / FREE_SHIPPING_THRESHOLD_INR_MINOR) * 100));

  return (
    <Drawer
      open={isOpen}
      onClose={closeCart}
      title="Your bag"
      footer={
        lines.length > 0 ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-body-md">
              <span className="text-ink-muted">Subtotal</span>
              <Price price={subtotal} />
            </div>
            <p className="text-body-xs text-ink-muted">Shipping and taxes calculated at checkout.</p>
            <Button href="/checkout" fullWidth onClick={closeCart}>
              Checkout
            </Button>
            <Button href="/cart" variant="secondary" fullWidth onClick={closeCart}>
              View bag
            </Button>
          </div>
        ) : undefined
      }
    >
      {lines.length === 0 ? (
        <EmptyState title="Your bag is empty" description="Add something you'll actually reach for." action={<Button href="/shop" onClick={closeCart}>Shop the routine</Button>} />
      ) : (
        <div className="p-5">
          {freeShippingRemaining > 0 ? (
            <div className="mb-5">
              <p className="text-body-xs text-ink-muted">
                Add <strong className="text-ink">{format({ amount: freeShippingRemaining, currency: subtotal.currency })}</strong> more for free shipping
              </p>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          ) : (
            <p className="mb-5 text-body-xs text-positive">You&apos;ve unlocked free shipping</p>
          )}

          <ul className="space-y-5">
            {lines.map((line) => {
              const found = findVariantById(line.variantId);
              if (!found) return null;
              const { product, variant } = found;
              return (
                <li key={line.id} className="flex gap-3">
                  <Link href={`/products/${product.slug}`} onClick={closeCart} className="shrink-0">
                    <Art kind="bottle-dropper" tone="moss" aspect="aspect-square" className="w-20 rounded-md" />
                  </Link>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link href={`/products/${product.slug}`} onClick={closeCart} className="text-body-sm font-medium text-ink hover:underline">
                          {product.title}
                        </Link>
                        <p className="text-body-xs text-ink-muted">{variant.title}</p>
                      </div>
                      <button onClick={() => removeLine(line.id)} aria-label={`Remove ${product.title} from bag`} className="text-ink-muted hover:text-ink">
                        <X className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <QuantityStepper quantity={line.quantity} onChange={(q) => updateQuantity(line.id, q)} max={variant.inventory} label={`${product.title} quantity`} className="h-9" />
                      <Price price={{ amount: variant.price.amount * line.quantity, currency: variant.price.currency }} size="sm" />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Drawer>
  );
}
