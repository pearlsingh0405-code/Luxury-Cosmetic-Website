"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { Badge } from "@/components/ui/Badge";
import { ProductCard } from "@/components/product/ProductCard";
import { useAuth } from "@/lib/auth-store";
import { getOrders } from "@/lib/orders";
import { getCollectionBySlug } from "@/lib/data/collections";
import { products } from "@/lib/data/products";
import type { Order } from "@/lib/types";

const ORDER_STATUS_LABEL: Record<Order["status"], string> = {
  pending_payment: "Payment pending",
  confirmed: "Confirmed",
  processing: "Processing",
  packed: "Packed",
  shipped: "Shipped",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
  on_hold_review: "Under review",
};

export default function AccountDashboardPage() {
  const { identifier, name } = useAuth();
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);

  useEffect(() => {
    const orders = getOrders();
    setLatestOrder(orders[0] ?? null);
  }, []);

  const bestsellers = getCollectionBySlug("bestsellers");
  const restockRail = products.filter((p) => bestsellers?.productIds.includes(p.id)).slice(0, 3);

  return (
    <div className="space-y-10">
      <div>
        <p className="text-body-md text-ink">Welcome back{name ? `, ${name}` : ""}.</p>
        <p className="text-body-sm text-ink-muted">{identifier}</p>
      </div>

      <section>
        <h2 className="text-body-md font-medium text-ink">Most recent order</h2>
        {latestOrder ? (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-line-subtle p-4">
            <div>
              <p className="text-body-sm text-ink">{latestOrder.orderNumber}</p>
              <p className="text-body-xs text-ink-muted">{new Date(latestOrder.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
            </div>
            <Badge tone="positive">{ORDER_STATUS_LABEL[latestOrder.status]}</Badge>
            <Price price={latestOrder.grandTotal} size="sm" />
            <Button href={`/account/orders/${latestOrder.id}`} variant="secondary" size="sm">
              View order
            </Button>
          </div>
        ) : (
          <p className="mt-3 text-body-sm text-ink-muted">
            No orders yet.{" "}
            <Link href="/shop" className="text-accent underline underline-offset-2">
              Start shopping
            </Link>
            .
          </p>
        )}
      </section>

      <section>
        <h2 className="text-body-md font-medium text-ink">Quick links</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button href="/account/orders" variant="secondary" size="sm">
            Order history
          </Button>
          <Button href="/account/addresses" variant="secondary" size="sm">
            Manage addresses
          </Button>
          <Button href="/account/profile" variant="secondary" size="sm">
            Communication preferences
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-body-md font-medium text-ink">Worth restocking</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {restockRail.map((p) => (
            <ProductCard key={p.id} product={p} listId="account-restock" />
          ))}
        </div>
      </section>
    </div>
  );
}
