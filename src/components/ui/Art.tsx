import { cn } from "@/lib/utils";

/**
 * Generative placeholder imagery.
 *
 * FR-CN-01 gates every product on a real photography asset set (packshot,
 * texture macro, on-skin, lifestyle) before publish. That photography does
 * not exist yet — it is a content-production dependency, not an engineering
 * one. This component stands in for it so every layout, crop, and aspect
 * ratio is already correct: swap `<Art .../>` for `<ResponsiveImage
 * src={cms asset} .../>` per instance once real assets land, no layout work
 * required.
 */

export type ArtTone = "moss" | "clay" | "bone" | "gold" | "ink" | "sand";
export type ArtKind =
  | "bottle-dropper"
  | "jar"
  | "pump-bottle"
  | "tube"
  | "texture"
  | "lifestyle"
  | "spin"
  | "ingredient"
  | "abstract";

const TONE_STOPS: Record<ArtTone, [string, string]> = {
  moss: ["#4c5c49", "#2a3529"],
  clay: ["#c98764", "#a85a3d"],
  bone: ["#f4f0e8", "#dcd3c0"],
  gold: ["#c4a568", "#a98a4e"],
  ink: ["#3a362e", "#1e1c18"],
  sand: ["#e9e2d3", "#c3b8a0"],
};

function Vessel({ kind, fg }: { kind: ArtKind; fg: string }) {
  switch (kind) {
    case "bottle-dropper":
      return (
        <g stroke={fg} strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <rect x="42" y="30" width="16" height="10" rx="2" />
          <path d="M46 40h8l3 8H43z" />
          <rect x="38" y="48" width="24" height="42" rx="4" />
          <line x1="38" y1="62" x2="62" y2="62" />
        </g>
      );
    case "pump-bottle":
      return (
        <g stroke={fg} strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d="M46 24h10v8h-10z" />
          <path d="M44 32h14l2 6H42z" />
          <rect x="34" y="38" width="32" height="52" rx="5" />
          <line x1="34" y1="56" x2="66" y2="56" />
        </g>
      );
    case "jar":
      return (
        <g stroke={fg} strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <rect x="32" y="34" width="36" height="12" rx="2" />
          <rect x="30" y="46" width="40" height="40" rx="6" />
        </g>
      );
    case "tube":
      return (
        <g stroke={fg} strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 26h20l-4 14H44z" />
          <path d="M44 40h12v34c0 8-6 12-6 12s-6-4-6-12z" />
        </g>
      );
    case "ingredient":
      return (
        <g stroke={fg} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M50 22c10 8 16 20 12 34-3 11-13 18-12 22-9-2-18-12-18-24 0-14 10-24 18-32Z" />
          <path d="M50 30v44" />
        </g>
      );
    default:
      return (
        <g stroke={fg} strokeWidth="1.2" fill="none">
          <circle cx="50" cy="55" r="22" />
          <path d="M30 55h40M50 35v40" strokeWidth="0.6" />
        </g>
      );
  }
}

export function Art({
  kind = "abstract",
  tone = "moss",
  label,
  className,
  aspect = "aspect-[4/5]",
  grain = true,
}: {
  kind?: ArtKind;
  tone?: ArtTone;
  label?: string;
  className?: string;
  aspect?: string;
  grain?: boolean;
}) {
  const [from, to] = TONE_STOPS[tone];
  const fg = tone === "bone" || tone === "sand" ? "#4a4230" : "#f4f0e8";
  const gradId = `g-${tone}-${kind}`;

  return (
    <div
      className={cn(aspect, "relative overflow-hidden bg-neutral-200", className)}
      role="img"
      aria-label={label ?? `${tone} ${kind.replace("-", " ")} placeholder image`}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#${gradId})`} />
        {kind === "texture" ? (
          <g opacity="0.5">
            {Array.from({ length: 60 }).map((_, i) => (
              <circle
                key={i}
                cx={(i * 37) % 100}
                cy={(i * 53) % 100}
                r={0.6 + ((i * 13) % 10) / 10}
                fill={fg}
                opacity={0.15 + ((i * 7) % 10) / 40}
              />
            ))}
          </g>
        ) : kind === "lifestyle" ? (
          <g opacity="0.35">
            <ellipse cx="30" cy="70" rx="34" ry="20" fill={fg} />
            <ellipse cx="75" cy="30" rx="26" ry="16" fill={fg} />
          </g>
        ) : (
          <Vessel kind={kind} fg={fg} />
        )}
      </svg>
      {grain && <div className="pointer-events-none absolute inset-0 bg-black/[0.03]" />}
      {label && (
        <span className="absolute bottom-2 left-2 rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-utility uppercase tracking-[0.08em] text-white backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
}
