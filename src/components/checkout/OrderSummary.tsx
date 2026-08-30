"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Art } from "@/components/ui/Art";
import { useCurrency } from "@/lib/currency";
import { findVariantById } from "@/lib/data/products";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";
import type { Money } from "@/lib/types";

export function OrderSummary({ shipping, tax, grandTotal }: { shipping: number; tax: number; grandTotal: number }) {
  const cart = useCart();
  const { format } = useCurrency();
  const [expanded, setExpanded] = useState(false);
  const currency = cart.subtotal.currency;
  const asMoney = (amount: number): Money => ({ amount, currency });

  return (
    <div className="rounded-md border border-line-subtle bg-surface-raised">
      <button onClick={() => setExpanded((e) => !e)} className="flex w-full items-center justify-between gap-3 p-5 lg:hidden" aria-expanded={expanded}>
        <span className="text-body-sm text-ink">
          {expanded ? "Hide order summary" : "Show order summary"} · {cart.itemCount} item{cart.itemCount === 1 ? "" : "s"}
        </span>
        <span className="flex items-center gap-2">
          <span className="text-body-md font-medium text-ink">{format(asMoney(grandTotal))}</span>
          <ChevronDown className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")} aria-hidden />
        </span>
      </button>

      <div className={cn("p-5 lg:block", expanded ? "block" : "hidden")}>
        <ul className="space-y-4">
          {cart.lines.map((line) => {
            const found = findVariantById(line.variantId);
            if (!found) return null;
            const { product, variant } = found;
            return (
              <li key={line.id} className="flex gap-3">
                <div className="relative">
                  <Art kind="bottle-dropper" tone="moss" aspect="aspect-square" grain={false} className="w-14 rounded-md" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] text-white">{line.quantity}</span>
                </div>
                <div className="flex-1">
                  <p className="text-body-sm text-ink">{product.title}</p>
                  <p className="text-body-xs text-ink-muted">{variant.title}</p>
                </div>
                <p className="text-body-sm text-ink">{format(asMoney(variant.price.amount * line.quantity))}</p>
              </li>
            );
          })}
        </ul>

        <dl className="mt-5 space-y-2 border-t border-line-subtle pt-4 text-body-sm">
          <div className="flex justify-between">
            <dt className="text-ink-muted">Subtotal</dt>
            <dd>{format(cart.subtotal)}</dd>
          </div>
          {cart.discountTotal.amount > 0 && (
            <div className="flex justify-between text-positive">
              <dt>Discount {cart.promo && `(${cart.promo.code})`}</dt>
              <dd>-{format(cart.discountTotal)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-ink-muted">Shipping</dt>
            <dd>{shipping === 0 ? "Free" : format(asMoney(shipping))}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-muted">GST (included)</dt>
            <dd>{format(asMoney(tax))}</dd>
          </div>
          <div className="flex justify-between border-t border-line-subtle pt-2.5 text-body-md font-medium text-ink">
            <dt>Total</dt>
            <dd>{format(asMoney(grandTotal))}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
