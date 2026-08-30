import type { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { collections } from "@/lib/data/collections";
import { articles, ingredientEntries, concerns } from "@/lib/data/content";

const BASE_URL = "https://vernal.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/shop/skincare",
    "/shop/skincare/cleansers",
    "/shop/skincare/serums",
    "/shop/skincare/moisturisers",
    "/shop/skincare/spf",
    "/ingredients",
    "/journal",
    "/gifting",
    "/gift-cards",
    "/about",
    "/about/ingredients-policy",
    "/about/sustainability",
    "/help",
    "/contact",
    "/track",
    "/legal/terms",
    "/legal/privacy",
    "/legal/cookies",
    "/legal/shipping",
    "/legal/returns-refunds",
    "/legal/cancellation",
    "/accessibility",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: (path === "" ? "daily" : "weekly") as "daily" | "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  const productRoutes = products.map((p) => ({
    url: `${BASE_URL}/products/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const collectionRoutes = collections.map((c) => ({
    url: `${BASE_URL}/collections/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const articleRoutes = articles.map((a) => ({
    url: `${BASE_URL}/journal/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const ingredientRoutes = ingredientEntries.map((i) => ({
    url: `${BASE_URL}/ingredients/${i.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const concernRoutes = concerns.map((c) => ({
    url: `${BASE_URL}/concerns/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...productRoutes, ...collectionRoutes, ...articleRoutes, ...ingredientRoutes, ...concernRoutes];
}
