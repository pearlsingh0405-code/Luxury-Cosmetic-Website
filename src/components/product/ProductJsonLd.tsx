import { reviewsForProduct } from "@/lib/data/reviews";
import type { Product, Variant } from "@/lib/types";

const AVAILABILITY: Record<string, string> = {
  in_stock: "https://schema.org/InStock",
  low_stock: "https://schema.org/LimitedAvailability",
  out_of_stock: "https://schema.org/OutOfStock",
  preorder: "https://schema.org/PreOrder",
};

export function ProductJsonLd({ product, variant }: { product: Product; variant: Variant }) {
  const productReviews = reviewsForProduct(product.id);

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.seo.description,
    sku: variant.sku,
    brand: { "@type": "Brand", name: "Vernal" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating.average,
      reviewCount: product.rating.count,
    },
    review: productReviews.map((r) => ({
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: r.rating },
      author: { "@type": "Person", name: r.customerName },
      reviewBody: r.body,
      datePublished: r.createdAt,
    })),
    offers: {
      "@type": "Offer",
      priceCurrency: variant.price.currency,
      price: (variant.price.amount / 100).toFixed(2),
      availability: AVAILABILITY[variant.stockState],
      url: `https://vernal.example/products/${product.slug}`,
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://vernal.example/" },
      { "@type": "ListItem", position: 2, name: "Shop all", item: "https://vernal.example/shop" },
      { "@type": "ListItem", position: 3, name: product.title, item: `https://vernal.example/products/${product.slug}` },
    ],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      {/* eslint-disable react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
    </>
  );
}
