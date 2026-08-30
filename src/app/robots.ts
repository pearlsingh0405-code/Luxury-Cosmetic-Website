import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/checkout", "/checkout/*", "/account", "/account/*", "/cart", "/search", "/styleguide", "/api/*"],
    },
    sitemap: "https://vernal.example/sitemap.xml",
  };
}
