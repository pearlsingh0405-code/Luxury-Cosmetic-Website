"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { EmptyState } from "@/components/ui/Misc";
import { Button } from "@/components/ui/Button";
import { getOrders } from "@/lib/orders";
import type { Order } from "@/lib/types";

const STATUS_TONE: Record<Order["status"], "positive" | "caution" | "critical" | "neutral"> = {
  pending_payment: "caution",
  confirmed: "positive",
  processing: "positive",
  packed: "positive",
  shipped: "positive",
  out_for_delivery: "positive",
  delivered: "positive",
  cancelled: "critical",
  on_hold_review: "caution",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  if (orders === null) return null;

  if (orders.length === 0) {
    return <EmptyState title="No orders yet" description="Your order history will show up here." action={<Button href="/shop">Shop the routine</Button>} />;
  }

  return (
    <ul className="divide-y divide-line-subtle">
      {orders.map((order) => (
        <li key={order.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <Link href={`/account/orders/${order.id}`} className="text-body-sm font-medium text-ink hover:underline">
              {order.orderNumber}
            </Link>
            <p className="text-body-xs text-ink-muted">
              {new Date(order.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {order.lines.length} item{order.lines.length === 1 ? "" : "s"}
            </p>
          </div>
          <Badge tone={STATUS_TONE[order.status]}>{order.status.replace(/_/g, " ")}</Badge>
          <Price price={order.grandTotal} size="sm" />
          <Link href={`/account/orders/${order.id}`} className="text-body-sm font-medium text-accent hover:underline">
            View
          </Link>
        </li>
      ))}
    </ul>
  );
}
