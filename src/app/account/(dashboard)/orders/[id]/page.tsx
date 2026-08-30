"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, FileText } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";
import { Art } from "@/components/ui/Art";
import { useCart } from "@/lib/cart-store";
import { useToast } from "@/lib/toast";
import { getOrder } from "@/lib/orders";
import { findVariantById } from "@/lib/data/products";
import { cn } from "@/lib/utils";
import type { Order } from "@/lib/types";

const TIMELINE: Order["status"][] = ["confirmed", "processing", "packed", "shipped", "out_for_delivery", "delivered"];

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  const { addLine } = useCart();
  const { push } = useToast();

  useEffect(() => {
    setOrder(getOrder(id) ?? null);
  }, [id]);

  if (order === undefined) return null;
  if (order === null) return <p className="text-body-sm text-ink-muted">Order not found.</p>;

  const currentIndex = TIMELINE.indexOf(order.status);

  function reorder() {
    order!.lines.forEach((line) => {
      const found = findVariantById(line.variantId);
      if (found) addLine(found.variant.id, found.product.slug, line.quantity, "upsell");
    });
    push("Added items from this order to your bag");
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-body-md font-medium text-ink">{order.orderNumber}</h2>
          <p className="text-body-xs text-ink-muted">Placed {new Date(order.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={reorder} variant="secondary" size="sm">
            Reorder
          </Button>
          <Button href={`/account/returns/new?order=${order.id}`} variant="secondary" size="sm">
            Start a return
          </Button>
          <Button href={`/account/orders/${order.id}/invoice`} variant="ghost" size="sm">
            <FileText className="h-3.5 w-3.5" aria-hidden /> Invoice
          </Button>
        </div>
      </div>

      {!["cancelled", "on_hold_review"].includes(order.status) && (
        <ol className="flex flex-wrap gap-x-6 gap-y-3">
          {TIMELINE.map((s, i) => (
            <li key={s} className={cn("flex items-center gap-1.5 text-body-xs", i <= currentIndex ? "text-ink" : "text-ink-muted")}>
              {i <= currentIndex ? <CheckCircle2 className="h-3.5 w-3.5 text-positive" aria-hidden /> : <Circle className="h-3.5 w-3.5" aria-hidden />}
              {s.replace(/_/g, " ")}
            </li>
          ))}
        </ol>
      )}
      {order.status === "on_hold_review" && <Badge tone="caution">Under review — our team will confirm within 24 hours</Badge>}
      {order.status === "cancelled" && <Badge tone="critical">Cancelled</Badge>}

      <div>
        <h3 className="text-body-sm font-medium text-ink">Items</h3>
        <ul className="mt-3 divide-y divide-line-subtle">
          {order.lines.map((line) => (
            <li key={line.id} className="flex items-center gap-3 py-3">
              <Art kind="bottle-dropper" tone="moss" aspect="aspect-square" grain={false} className="w-14 rounded-md" />
              <div className="flex-1">
                <Link href={`/products/${line.productSlug}`} className="text-body-sm text-ink hover:underline">
                  {line.title}
                </Link>
                <p className="text-body-xs text-ink-muted">
                  {line.variantTitle} × {line.quantity}
                </p>
              </div>
              <Price price={{ amount: line.unitPrice.amount * line.quantity, currency: line.unitPrice.currency }} size="sm" />
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="text-body-sm font-medium text-ink">Shipping address</h3>
          <p className="mt-2 text-body-sm text-ink-muted">
            {order.shippingAddress.name}
            <br />
            {order.shippingAddress.line1}
            {order.shippingAddress.line2 && `, ${order.shippingAddress.line2}`}
            <br />
            {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.pincode}
            <br />
            {order.shippingAddress.phone}
          </p>
        </div>
        <div>
          <h3 className="text-body-sm font-medium text-ink">Payment</h3>
          <p className="mt-2 text-body-sm text-ink-muted capitalize">
            {order.paymentMethod} · {order.paymentStatus}
          </p>
          <dl className="mt-3 space-y-1.5 text-body-sm">
            <div className="flex justify-between">
              <dt className="text-ink-muted">Subtotal</dt>
              <dd>
                <Price price={order.subtotal} size="sm" />
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-muted">Shipping</dt>
              <dd>
                <Price price={order.shippingTotal} size="sm" />
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-muted">Tax</dt>
              <dd>
                <Price price={order.taxTotal} size="sm" />
              </dd>
            </div>
            <div className="flex justify-between font-medium text-ink">
              <dt>Total</dt>
              <dd>
                <Price price={order.grandTotal} size="sm" />
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <p className="text-body-xs text-ink-muted">
        Questions about this order?{" "}
        <Link href={`/contact?order=${order.orderNumber}`} className="text-accent underline underline-offset-2">
          Contact support
        </Link>
      </p>
    </div>
  );
}
