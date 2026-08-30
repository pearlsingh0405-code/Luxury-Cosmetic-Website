"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { getOrder } from "@/lib/orders";
import { useCurrency } from "@/lib/currency";
import type { Order } from "@/lib/types";

export function ConfirmationContent({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  const { format } = useCurrency();

  useEffect(() => {
    setOrder(getOrder(orderId) ?? null);
  }, [orderId]);

  if (order === undefined) return null;

  if (order === null) {
    return (
      <div className="container-page py-16 text-center">
        <p className="text-body-md text-ink">We couldn&apos;t find that order in this browser.</p>
        <Button href="/account/orders" variant="secondary" className="mt-4">
          View your orders
        </Button>
      </div>
    );
  }

  const eta = new Date(Date.now() + (order.shippingMethod === "express" ? 1 : 4) * 86400000);

  return (
    <div className="container-page max-w-2xl py-12">
      <div className="flex items-center gap-3">
        <CheckCircle2 className="h-8 w-8 text-positive" aria-hidden />
        <div>
          <h1 className="text-display-md text-ink">Order confirmed</h1>
          <p className="text-body-sm text-ink-muted">Order {order.orderNumber}</p>
        </div>
      </div>

      <p className="mt-4 text-body-sm text-ink-muted">
        A confirmation has been sent to {order.email || order.phone}. Estimated delivery{" "}
        <strong className="text-ink">{eta.toLocaleDateString("en-IN", { day: "numeric", month: "long" })}</strong>. Tracking details will follow once your order ships.
      </p>

      {order.paymentStatus === "partial" && (
        <p className="mt-3 rounded-md bg-caution-bg px-3 py-2.5 text-body-xs text-caution">
          {format(order.codAdvancePaid!)} was charged now to confirm this cash-on-delivery order. The remaining {format({ amount: order.grandTotal.amount - order.codAdvancePaid!.amount, currency: order.currency })} is due on delivery.
        </p>
      )}

      <div className="mt-8 rounded-md border border-line-subtle p-5">
        <h2 className="text-body-sm font-medium text-ink">Order summary</h2>
        <ul className="mt-3 divide-y divide-line-subtle">
          {order.lines.map((line) => (
            <li key={line.id} className="flex items-center justify-between py-2.5 text-body-sm">
              <span>
                {line.title} <span className="text-ink-muted">· {line.variantTitle} × {line.quantity}</span>
              </span>
              <Price price={{ amount: line.unitPrice.amount * line.quantity, currency: line.unitPrice.currency }} size="sm" />
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-1.5 border-t border-line-subtle pt-3 text-body-sm">
          <div className="flex justify-between">
            <dt className="text-ink-muted">Shipping to</dt>
            <dd className="text-right">
              {order.shippingAddress.name}, {order.shippingAddress.city} {order.shippingAddress.pincode}
            </dd>
          </div>
          <div className="flex justify-between text-body-md font-medium text-ink">
            <dt>Total</dt>
            <dd>{format(order.grandTotal)}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/account/orders">View order</Button>
        <Button href="/shop" variant="secondary">
          Continue shopping
        </Button>
      </div>

      <p className="mt-8 text-body-xs text-ink-muted">
        Your account is ready — manage this and future orders anytime from{" "}
        <Link href="/account" className="underline">
          your account
        </Link>
        .
      </p>
    </div>
  );
}
