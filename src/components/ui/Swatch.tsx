import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function Swatch({
  hex,
  selected,
  disabled,
  label,
  onClick,
}: {
  hex: string;
  selected?: boolean;
  disabled?: boolean;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      aria-label={disabled ? `${label} — out of stock` : label}
      title={label}
      className={cn(
        "relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-shadow",
        selected ? "border-ink" : "border-transparent",
        disabled && "opacity-40"
      )}
    >
      <span className="h-7 w-7 rounded-full border border-black/10" style={{ backgroundColor: hex }} />
      {selected && <Check className="absolute h-3.5 w-3.5 text-white drop-shadow-[0_0_1.5px_rgba(0,0,0,0.9)]" aria-hidden />}
      {disabled && <span className="absolute inset-0 rounded-full bg-white/50" aria-hidden />}
    </button>
  );
}
