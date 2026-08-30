import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({ value, count, size = "md" }: { value: number; count?: number; size?: "sm" | "md" }) {
  const starSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <span role="img" className="inline-flex items-center gap-1.5" aria-label={`Rated ${value.toFixed(1)} out of 5${count !== undefined ? ` from ${count} reviews` : ""}`}>
      <span className="inline-flex" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= Math.round(value);
          return <Star key={i} className={cn(starSize, filled ? "fill-accent text-accent" : "fill-none text-line")} strokeWidth={1.5} />;
        })}
      </span>
      {count !== undefined && <span className="text-body-xs text-ink-muted">({count})</span>}
    </span>
  );
}
