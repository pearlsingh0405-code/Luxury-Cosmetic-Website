import type { ArtTone } from "@/components/ui/Art";

export type HomeBlock =
  | { type: "hero"; headline: string; subcopy: string; ctaLabel: string; ctaHref: string; secondaryLabel?: string; secondaryHref?: string; tone: ArtTone }
  | { type: "value_props"; items: { label: string; description: string }[] }
  | { type: "product_rail"; heading: string; subheading?: string; source: "collection"; collectionSlug: string; viewAllHref: string }
  | { type: "split_feature"; eyebrow: string; heading: string; body: string; ctaLabel: string; ctaHref: string; tone: ArtTone; imageSide: "left" | "right" }
  | { type: "routine_builder"; heading: string; body: string }
  | { type: "ingredient_spotlight"; heading: string; body: string; ingredientSlug: string; tone: ArtTone }
  | { type: "editorial_rail"; heading: string; articleSlugs: string[] }
  | { type: "testimonial"; quote: string; attribution: string }
  | { type: "category_grid"; heading: string; tiles: { label: string; href: string; tone: ArtTone }[] }
  | { type: "newsletter"; heading: string; body: string };

export const homepageBlocks: HomeBlock[] = [
  {
    type: "hero",
    headline: "A discipline, not a routine.",
    subcopy: "Four formulations, built to work as one system — nature's actives, held to a scientist's standard of proof.",
    ctaLabel: "Shop the routine",
    ctaHref: "/collections/the-full-routine",
    secondaryLabel: "Take the quiz",
    secondaryHref: "/quiz",
    tone: "moss",
  },
  {
    type: "value_props",
    items: [
      { label: "Free shipping over ₹3,500", description: "Tracked delivery across India." },
      { label: "30-day returns", description: "No questions, no restocking fee." },
      { label: "Cruelty-free", description: "Never tested on animals, anywhere." },
      { label: "Full INCI, always", description: "Every ingredient, every concentration we can claim." },
    ],
  },
  {
    type: "product_rail",
    heading: "Bestsellers",
    subheading: "What our customers reorder without being asked to.",
    source: "collection",
    collectionSlug: "bestsellers",
    viewAllHref: "/collections/bestsellers",
  },
  {
    type: "split_feature",
    eyebrow: "The Renewal Serum",
    heading: "Vitamin C that doesn't oxidise by week three.",
    body: "A stable, oil-soluble vitamin C ester paired with 1% bakuchiol — formulated to actually hold its labelled concentration for the full 24-month shelf life, not just the first month.",
    ctaLabel: "Shop the serum",
    ctaHref: "/products/renewal-serum",
    tone: "clay",
    imageSide: "right",
  },
  {
    type: "routine_builder",
    heading: "The full routine, in order",
    body: "Cleanse, treat, repair, protect. Four steps, formulated to work as one system — each one exists to make the next one work better.",
  },
  {
    type: "ingredient_spotlight",
    heading: "Why bakuchiol, not retinol",
    body: "A plant-derived actin studied as a gentler alternative to retinol — supporting the same cell-turnover pathway without the photosensitivity that keeps retinoid users tied to night-only use.",
    ingredientSlug: "bakuchiol",
    tone: "gold",
  },
  {
    type: "category_grid",
    heading: "Shop by category",
    tiles: [
      { label: "Cleansers", href: "/shop/skincare/cleansers", tone: "sand" },
      { label: "Serums", href: "/shop/skincare/serums", tone: "moss" },
      { label: "Moisturisers", href: "/shop/skincare/moisturisers", tone: "clay" },
      { label: "SPF", href: "/shop/skincare/spf", tone: "gold" },
    ],
  },
  {
    type: "editorial_rail",
    heading: "From the journal",
    articleSlugs: ["the-case-for-a-four-step-routine", "reading-your-own-ingredient-list"],
  },
  {
    type: "testimonial",
    quote: "The first brand that's told me the study size behind a claim instead of just making one.",
    attribution: "Meera S., verified customer",
  },
  {
    type: "newsletter",
    heading: "Join the list",
    body: "Formulation notes, early access to new releases, and a welcome offer on your first order.",
  },
];
