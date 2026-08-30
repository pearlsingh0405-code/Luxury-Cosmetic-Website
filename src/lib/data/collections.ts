import type { Collection } from "@/lib/types";
import { products } from "@/lib/data/products";

export const collections: Collection[] = [
  {
    id: "col_bestsellers",
    slug: "bestsellers",
    title: "Bestsellers",
    description: "The routine our customers reorder without being asked to.",
    heroImage: "collections/bestsellers",
    seo: { title: "Bestsellers | Vernal", description: "Our most-reordered skincare, chosen by repeat customers." },
    productIds: products.filter((p) => p.badges?.includes("bestseller")).map((p) => p.id),
  },
  {
    id: "col_new",
    slug: "new",
    title: "New arrivals",
    description: "The latest formulations to complete the routine.",
    heroImage: "collections/new",
    seo: { title: "New Arrivals | Vernal", description: "Newest releases from Vernal's formulation lab." },
    productIds: products.filter((p) => p.badges?.includes("new")).map((p) => p.id),
  },
  {
    id: "col_full_routine",
    slug: "the-full-routine",
    title: "The full routine",
    description: "Cleanse, treat, repair, protect — four steps, formulated to work as one system.",
    heroImage: "collections/routine",
    seo: { title: "The Full Routine | Vernal", description: "The complete four-step Vernal routine, bundled." },
    productIds: products.map((p) => p.id),
  },
];

export function getCollectionBySlug(slug: string) {
  return collections.find((c) => c.slug === slug);
}
