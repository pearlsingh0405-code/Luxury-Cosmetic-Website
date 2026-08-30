import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Plain twMerge doesn't know our custom design tokens, so it can't tell
// text-body-sm (a font-size) apart from text-ink-on-accent (a color) and
// silently drops one as a "conflicting" duplicate — e.g. Button's
// `text-ink-on-accent` (white-on-accent) was being dropped in favour of a
// later `text-body-sm`, leaving primary buttons with unreadable near-black
// text on the moss background (caught by an axe color-contrast scan).
// Registering our tokens into the right classGroups fixes the
// classification instead of guessing.
const FONT_SIZE_TOKENS = ["display-2xl", "display-xl", "display-lg", "display-md", "display-sm", "body-lg", "body-md", "body-sm", "body-xs", "label", "caption", "price"];
const COLOR_TOKENS = [
  "surface", "surface-raised", "surface-sunken",
  "ink", "ink-muted", "ink-on-accent",
  "line", "line-subtle",
  "accent", "accent-deep", "accent-clay",
  "positive", "positive-bg", "caution", "caution-bg", "critical", "critical-bg",
  "brand-moss", "brand-clay", "brand-bone", "brand-gold", "brand-ink",
  "neutral-50", "neutral-100", "neutral-200", "neutral-300", "neutral-400", "neutral-500", "neutral-600", "neutral-700", "neutral-800", "neutral-900",
];

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: FONT_SIZE_TOKENS }],
      "text-color": [{ text: COLOR_TOKENS }],
      "bg-color": [{ bg: COLOR_TOKENS }],
      "border-color": [{ border: COLOR_TOKENS }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}

export function formatMoney(minorUnits: number, currency: string, locale = "en-IN") {
  const amount = minorUnits / 100;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: currency === "INR" ? "symbol" : "narrowSymbol",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function formatDateRange(start: Date, end: Date, locale = "en-IN") {
  const opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  const f = new Intl.DateTimeFormat(locale, opts);
  return `${f.format(start)} – ${f.format(end)}`;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
