import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  quantity,
  onChange,
  min = 1,
  max = 10,
  label = "Quantity",
  className,
}: {
  quantity: number;
  onChange: (q: number) => void;
  min?: number;
  max?: number;
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex h-11 items-center rounded-md border border-line", className)} role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className="flex h-full w-10 items-center justify-center text-ink hover:bg-surface-sunken disabled:text-neutral-400"
      >
        <Minus className="h-3.5 w-3.5" aria-hidden />
      </button>
      <span className="w-8 text-center text-body-sm font-utility tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className="flex h-full w-10 items-center justify-center text-ink hover:bg-surface-sunken disabled:text-neutral-400"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden />
      </button>
    </div>
  );
}
