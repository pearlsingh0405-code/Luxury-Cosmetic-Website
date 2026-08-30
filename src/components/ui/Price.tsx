"use client";

import { useCurrency } from "@/lib/currency";
import type { Money } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Price({
  price,
  compareAt,
  unitLabel,
  size = "md",
  className,
}: {
  price: Money;
  compareAt?: Money;
  unitLabel?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { format } = useCurrency();
  const onOffer = compareAt && compareAt.amount > price.amount;

  const sizeClass = size === "lg" ? "text-display-sm" : size === "sm" ? "text-body-sm" : "text-price";

  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-2 font-utility", className)}>
      <span className={cn(sizeClass, onOffer ? "text-critical" : "text-ink")}>{format(price)}</span>
      {onOffer && <span className="text-body-sm text-ink-muted line-through">{format(compareAt)}</span>}
      {unitLabel && <span className="text-body-xs text-ink-muted">{unitLabel}</span>}
    </span>
  );
}
