import { products } from "@/lib/data/products";
import type { Product } from "@/lib/types";

export type PlpSearchParams = {
  concern?: string | string[];
  skinType?: string | string[];
  sort?: string;
  price?: string;
  rating?: string;
  availability?: string;
  new?: string;
  offer?: string;
};

function toArray(v?: string | string[]) {
  if (!v) return [];
  return Array.isArray(v) ? v : v.split(",");
}

export function filterAndSortProducts(base: Product[], params: PlpSearchParams) {
  let list = [...base];

  const concerns = toArray(params.concern);
  if (concerns.length) list = list.filter((p) => concerns.some((c) => p.concerns.includes(c)));

  const skinTypes = toArray(params.skinType);
  if (skinTypes.length) list = list.filter((p) => skinTypes.some((s) => p.skinTypes.includes(s)));

  if (params.availability === "in_stock") {
    list = list.filter((p) => p.variants.some((v) => v.stockState !== "out_of_stock"));
  }
  if (params.new === "true") list = list.filter((p) => p.badges?.includes("new"));
  if (params.offer === "true") list = list.filter((p) => p.variants.some((v) => v.compareAtPrice && v.compareAtPrice.amount > v.price.amount));
  if (params.rating) {
    const min = Number(params.rating);
    list = list.filter((p) => p.rating.average >= min);
  }

  switch (params.sort) {
    case "best_selling":
      list.sort((a, b) => b.rating.count - a.rating.count);
      break;
    case "newest":
      list.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
      break;
    case "price_low":
      list.sort((a, b) => a.variants[0].price.amount - b.variants[0].price.amount);
      break;
    case "price_high":
      list.sort((a, b) => b.variants[0].price.amount - a.variants[0].price.amount);
      break;
    case "top_rated":
      list.sort((a, b) => b.rating.average - a.rating.average);
      break;
    default:
      // "featured" — merchandiser-controlled manual order; preserved as authored in lib/data/products.ts
      break;
  }

  return list;
}

export function facetOptions(base: Product[]) {
  const concerns = new Set<string>();
  const skinTypes = new Set<string>();
  for (const p of base) {
    p.concerns.forEach((c) => concerns.add(c));
    p.skinTypes.forEach((s) => skinTypes.add(s));
  }
  return { concerns: Array.from(concerns), skinTypes: Array.from(skinTypes) };
}

export function productsForCategory(category?: string, subcategory?: string) {
  return products.filter((p) => (category ? p.category === category : true) && (subcategory ? p.subcategory === subcategory : true));
}
