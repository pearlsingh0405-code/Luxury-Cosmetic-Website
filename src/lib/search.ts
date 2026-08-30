import { products } from "@/lib/data/products";
import { articles, ingredientEntries, concerns } from "@/lib/data/content";

// FR-SRCH-03: editable synonym dictionary. In production this would be a
// merch-editable table (see lib/search README note); hard-coded here since
// there is no CMS/search-index backend wired up.
const SYNONYMS: Record<string, string[]> = {
  moisturizer: ["moisturiser", "cream", "barrier cream"],
  moisturiser: ["moisturizer", "cream", "barrier cream"],
  sunscreen: ["spf", "sunblock", "mineral veil"],
  spf: ["sunscreen", "sunblock"],
  cleanser: ["face wash", "cleanse"],
  vitamin: ["vitamin c", "ascorbate"],
  retinol: ["bakuchiol", "retinoid alternative"],
};

function expand(query: string): string[] {
  const q = query.toLowerCase().trim();
  const extra = SYNONYMS[q] ?? [];
  return [q, ...extra];
}

export type SearchResult = {
  type: "product" | "collection" | "article" | "ingredient" | "concern";
  title: string;
  href: string;
  meta?: string;
};

export function searchAll(query: string): SearchResult[] {
  if (!query.trim()) return [];
  const terms = expand(query);
  const matches = (haystack: string) => terms.some((t) => haystack.toLowerCase().includes(t));

  const results: SearchResult[] = [];

  for (const p of products) {
    if (matches(p.title) || matches(p.subtitle) || p.concerns.some(matches) || p.ingredientRefs.some((i) => matches(i.name))) {
      results.push({ type: "product", title: p.title, href: `/products/${p.slug}`, meta: p.subtitle });
    }
  }
  for (const a of articles) {
    if (matches(a.title) || a.tags.some(matches)) results.push({ type: "article", title: a.title, href: `/journal/${a.slug}`, meta: "Journal" });
  }
  for (const i of ingredientEntries) {
    if (matches(i.name)) results.push({ type: "ingredient", title: i.name, href: `/ingredients/${i.slug}`, meta: "Ingredient" });
  }
  for (const c of concerns) {
    if (matches(c.title)) results.push({ type: "concern", title: c.title, href: `/concerns/${c.slug}`, meta: "Concern" });
  }

  return results;
}

export const trendingSearches = ["Vitamin C serum", "Barrier cream", "SPF 50", "Bakuchiol"];
