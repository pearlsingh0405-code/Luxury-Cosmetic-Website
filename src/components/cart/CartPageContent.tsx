"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, RotateCcw, BadgeCheck, X } from "lucide-react";
import { Art } from "@/components/ui/Art";
import { Price } from "@/components/ui/Price";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { AlertBanner, EmptyState } from "@/components/ui/Misc";
import { useCart } from "@/lib/cart-store";
import { useCurrency } from "@/lib/currency";
import { findVariantById, products } from "@/lib/data/products";
import { track } from "@/lib/analytics";
import { ProductCard } from "@/components/product/ProductCard";

const TAX_RATE = 0.18; // 18% GST, simplified single-rate demo — real build applies HSN-specific CGST/SGST/IGST per FR-LEG-05

export function CartPageContent() {
  const cart = useCart();
  const { format } = useCurrency();
  const [promoCode, setPromoCode] = useState("");
  const [promoMessage, setPromoMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const tax = Math.round((cart.subtotal.amount - cart.discountTotal.amount) * TAX_RATE);
  const shipping = cart.freeShippingRemaining > 0 && cart.lines.length > 0 ? 9900 : 0;
  const grandTotal = cart.subtotal.amount - cart.discountTotal.amount + tax + shipping;

  function handlePromoSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = cart.applyPromo(promoCode);
    setPromoMessage({ ok: result.ok, text: result.message });
  }

  if (cart.lines.length === 0) {
    return (
      <div className="container-page py-16">
        <EmptyState title="Your bag is empty" description="Add something you'll actually reach for." action={<Button href="/shop">Shop the routine</Button>} />
      </div>
    );
  }

  const cartProductSlugs = new Set(cart.lines.map((l) => l.productSlug));
  const upsell = products.filter((p) => !cartProductSlugs.has(p.slug)).slice(0, 3);

  return (
    <div className="container-page py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Your bag</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div>
          {cart.lineIssues.length > 0 &&
            cart.lineIssues.map((issue) => (
              <AlertBanner key={issue.lineId} tone="caution">
                {issue.reason} It&apos;s still in your bag but won&apos;t be included at checkout.{" "}
                <button onClick={() => cart.removeLine(issue.lineId)} className="underline">
                  Remove it
                </button>
                .
              </AlertBanner>
            ))}

          <ul className="mt-4 divide-y divide-line-subtle">
            {cart.lines.map((line) => {
              const found = findVariantById(line.variantId);
              if (!found) return null;
              const { product, variant } = found;
              return (
                <li key={line.id} className="flex gap-4 py-6">
                  <Link href={`/products/${product.slug}`} className="shrink-0">
                    <Art kind="bottle-dropper" tone="moss" aspect="aspect-square" className="w-24 rounded-md sm:w-28" />
                  </Link>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link href={`/products/${product.slug}`} className="text-body-md font-medium text-ink hover:underline">
                          {product.title}
                        </Link>
                        <p className="text-body-sm text-ink-muted">{variant.title}</p>
                      </div>
                      <Price price={{ amount: variant.price.amount * line.quantity, currency: variant.price.currency }} />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <QuantityStepper quantity={line.quantity} onChange={(q) => cart.updateQuantity(line.id, q)} max={variant.inventory} label={`${product.title} quantity`} />
                      <button onClick={() => cart.removeLine(line.id)} className="text-body-xs text-ink-muted underline hover:text-ink">
                        Remove
                      </button>
                      <button className="text-body-xs text-ink-muted underline hover:text-ink">Save for later</button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 rounded-md border border-line-subtle p-5">
            <h2 className="text-body-sm font-medium text-ink">Gift options</h2>
            <div className="mt-3 space-y-3">
              <Checkbox label="This is a gift" checked={cart.giftOptions.isGift} onChange={(e) => cart.setGiftOptions({ isGift: e.target.checked })} />
              {cart.giftOptions.isGift && (
                <div className="space-y-3 pl-7">
                  <Checkbox label="Add gift wrap (+₹99)" checked={cart.giftOptions.wrap} onChange={(e) => cart.setGiftOptions({ wrap: e.target.checked })} />
                  <Checkbox label="Hide prices on the packing slip" checked={cart.giftOptions.hidePrices} onChange={(e) => cart.setGiftOptions({ hidePrices: e.target.checked })} />
                  <div className="max-w-sm">
                    <label htmlFor="gift-note" className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">
                      Gift note (200 characters)
                    </label>
                    <textarea
                      id="gift-note"
                      maxLength={200}
                      rows={3}
                      value={cart.giftOptions.note ?? ""}
                      onChange={(e) => cart.setGiftOptions({ note: e.target.value })}
                      className="mt-1.5 w-full rounded-md border border-line bg-surface-raised p-3 text-body-sm text-ink"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {upsell.length > 0 && (
            <div className="mt-10">
              <h2 className="text-display-sm text-ink">Add to your bag</h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {upsell.map((p) => (
                  <ProductCard key={p.id} product={p} listId="cart-upsell" />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-fit rounded-md border border-line-subtle p-6">
          <form onSubmit={handlePromoSubmit} className="flex items-end gap-2">
            <Input label="Promo code" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} placeholder="Promo code" />
            <Button type="submit" variant="secondary">
              Apply
            </Button>
          </form>
          {promoMessage && <p className={`mt-2 text-body-xs ${promoMessage.ok ? "text-positive" : "text-critical"}`}>{promoMessage.text}</p>}
          {cart.promo && (
            <div className="mt-2 flex items-center justify-between rounded-md bg-positive-bg px-3 py-2 text-body-xs text-positive">
              <span>{cart.promo.code} applied</span>
              <button onClick={cart.removePromo} aria-label="Remove promo code">
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          )}

          <dl className="mt-6 space-y-2.5 text-body-sm">
            <div className="flex justify-between">
              <dt className="text-ink-muted">Subtotal</dt>
              <dd>{format(cart.subtotal)}</dd>
            </div>
            {cart.discountTotal.amount > 0 && (
              <div className="flex justify-between text-positive">
                <dt>Discount</dt>
                <dd>-{format(cart.discountTotal)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink-muted">Shipping</dt>
              <dd>{shipping === 0 ? "Free" : format({ amount: shipping, currency: cart.subtotal.currency })}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-muted">Estimated GST (18%)</dt>
              <dd>{format({ amount: tax, currency: cart.subtotal.currency })}</dd>
            </div>
            <div className="flex justify-between border-t border-line-subtle pt-2.5 text-body-md font-medium text-ink">
              <dt>Total</dt>
              <dd>{format({ amount: grandTotal, currency: cart.subtotal.currency })}</dd>
            </div>
          </dl>

          <Button
            href="/checkout"
            fullWidth
            size="lg"
            className="mt-5"
            onClick={() => track("begin_checkout", { items: cart.lines.map((l) => l.variantId), value: cart.subtotal.amount, coupon: cart.promo?.code })}
          >
            Checkout
          </Button>

          <div className="mt-6 space-y-2.5 text-body-xs text-ink-muted">
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden /> Secure checkout, PCI-compliant payments
            </p>
            <p className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden /> 30-day returns window
            </p>
            <p className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden /> Authentic-product guarantee
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
