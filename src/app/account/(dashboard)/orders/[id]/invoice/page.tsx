"use client";

import { use, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/data/site-settings";
import { getOrder } from "@/lib/orders";
import type { Order } from "@/lib/types";

function toWords(n: number): string {
  // Minimal amount-in-words for the rupee integer part — a real build uses
  // a proper library; this covers the demo's price range.
  const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  function under1000(x: number): string {
    if (x < 20) return ones[x];
    if (x < 100) return tens[Math.floor(x / 10)] + (x % 10 ? " " + ones[x % 10] : "");
    return ones[Math.floor(x / 100)] + " hundred" + (x % 100 ? " " + under1000(x % 100) : "");
  }
  if (n === 0) return "zero";
  let result = "";
  const crore = Math.floor(n / 10000000);
  n %= 10000000;
  const lakh = Math.floor(n / 100000);
  n %= 100000;
  const thousand = Math.floor(n / 1000);
  n %= 1000;
  if (crore) result += under1000(crore) + " crore ";
  if (lakh) result += under1000(lakh) + " lakh ";
  if (thousand) result += under1000(thousand) + " thousand ";
  if (n) result += under1000(n);
  return result.trim();
}

export default function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    setOrder(getOrder(id) ?? null);
  }, [id]);

  if (order === undefined) return null;
  if (order === null) return <p className="text-body-sm text-ink-muted">Order not found.</p>;

  const isDelhi = order.shippingAddress.state === "Delhi";
  const rupees = Math.floor(order.grandTotal.amount / 100);

  return (
    <div className="mx-auto max-w-2xl bg-surface-raised p-8 print:p-0">
      <div className="mb-6 flex justify-between print:hidden">
        <h2 className="text-body-md font-medium text-ink">Tax invoice</h2>
        <Button onClick={() => window.print()} size="sm">
          Print / save as PDF
        </Button>
      </div>

      <div className="border border-line-subtle p-6 text-body-sm">
        <div className="flex justify-between border-b border-line-subtle pb-4">
          <div>
            <p className="font-display text-display-sm text-ink">{brand.name}</p>
            <p className="mt-1 text-body-xs text-ink-muted">{brand.legalName}</p>
            <p className="text-body-xs text-ink-muted">{brand.registeredAddress}</p>
            <p className="text-body-xs text-ink-muted">GSTIN: {brand.gstin}</p>
          </div>
          <div className="text-right">
            <p className="text-body-md font-medium text-ink">Tax invoice</p>
            <p className="text-body-xs text-ink-muted">Invoice no. INV-{order.orderNumber}</p>
            <p className="text-body-xs text-ink-muted">{new Date(order.placedAt).toLocaleDateString("en-IN")}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-b border-line-subtle py-4">
          <div>
            <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Billed &amp; shipped to</p>
            <p className="mt-1">
              {order.shippingAddress.name}
              <br />
              {order.shippingAddress.line1}, {order.shippingAddress.city}
              <br />
              {order.shippingAddress.state} {order.shippingAddress.pincode}, India
            </p>
          </div>
          <div>
            <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Place of supply</p>
            <p className="mt-1">{order.shippingAddress.state}</p>
          </div>
        </div>

        <table className="w-full border-collapse py-4 text-left">
          <thead>
            <tr className="border-b border-line-subtle text-body-xs text-ink-muted">
              <th className="py-2">Item</th>
              <th className="py-2">HSN</th>
              <th className="py-2 text-right">Qty</th>
              <th className="py-2 text-right">Taxable value</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((line) => (
              <tr key={line.id} className="border-b border-line-subtle">
                <td className="py-2">
                  {line.title} — {line.variantTitle}
                </td>
                <td className="py-2">33049990</td>
                <td className="py-2 text-right">{line.quantity}</td>
                <td className="py-2 text-right">₹{((line.unitPrice.amount * line.quantity) / 100).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="ml-auto w-56 space-y-1.5 py-4 text-body-sm">
          <div className="flex justify-between">
            <span className="text-ink-muted">Taxable value</span>
            <span>₹{((order.subtotal.amount - order.discountTotal.amount) / 100).toFixed(2)}</span>
          </div>
          {isDelhi ? (
            <>
              <div className="flex justify-between">
                <span className="text-ink-muted">CGST (9%)</span>
                <span>₹{(order.taxTotal.amount / 2 / 100).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">SGST (9%)</span>
                <span>₹{(order.taxTotal.amount / 2 / 100).toFixed(2)}</span>
              </div>
            </>
          ) : (
            <div className="flex justify-between">
              <span className="text-ink-muted">IGST (18%)</span>
              <span>₹{(order.taxTotal.amount / 100).toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-ink-muted">Shipping</span>
            <span>₹{(order.shippingTotal.amount / 100).toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t border-line-subtle pt-1.5 font-medium text-ink">
            <span>Total</span>
            <span>₹{(order.grandTotal.amount / 100).toFixed(2)}</span>
          </div>
        </div>

        <p className="border-t border-line-subtle pt-3 text-body-xs text-ink-muted">Amount in words: Rupees {toWords(rupees)} only.</p>
        <p className="mt-4 text-body-xs text-ink-muted">This is a computer-generated invoice and does not require a signature.</p>
      </div>
    </div>
  );
}
