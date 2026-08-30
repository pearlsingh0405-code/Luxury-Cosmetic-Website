import { cn } from "@/lib/utils";

type Tone = "neutral" | "accent" | "positive" | "caution" | "critical" | "gold";

const toneClasses: Record<Tone, string> = {
  neutral: "bg-surface-sunken text-ink-muted",
  accent: "bg-accent text-ink-on-accent",
  positive: "bg-positive-bg text-positive",
  caution: "bg-caution-bg text-caution",
  critical: "bg-critical-bg text-critical",
  gold: "bg-brand-gold/15 text-[#7a5f2f]",
};

export function Badge({ tone = "neutral", children, className }: { tone?: Tone; children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-label font-utility uppercase tracking-[0.06em]",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
