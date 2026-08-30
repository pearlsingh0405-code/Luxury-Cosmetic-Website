import type { Metadata } from "next";
import { ProductPageContent } from "@/components/product/ProductPageContent";
import { products, getProductBySlug } from "@/lib/data/products";

export async function generateStaticParams() {
  return products.flatMap((p) => p.variants.map((v) => ({ slug: p.slug, variant: v.size })));
}

// FR-SEO-04: variant URLs canonicalise to the parent product URL.
export async function generateMetadata({ params }: { params: Promise<{ slug: string; variant: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.seo.title,
    description: product.seo.description,
    alternates: { canonical: `/products/${slug}` },
  };
}

export default async function ProductVariantPage({ params }: { params: Promise<{ slug: string; variant: string }> }) {
  const { slug, variant } = await params;
  return <ProductPageContent slug={slug} variantSize={variant} />;
}
