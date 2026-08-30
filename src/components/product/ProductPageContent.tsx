import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Misc";
import { Gallery } from "@/components/product/Gallery";
import { BuyBox } from "@/components/product/BuyBox";
import { PdpSections } from "@/components/product/PdpSections";
import { ReviewsSection } from "@/components/product/ReviewsSection";
import { CrossSell } from "@/components/product/CrossSell";
import { ProductJsonLd } from "@/components/product/ProductJsonLd";
import { getProductBySlug, getVariant } from "@/lib/data/products";
import type { ArtKind } from "@/components/ui/Art";

const VESSEL_KIND: Record<string, ArtKind> = {
  "renewal-serum": "bottle-dropper",
  "barrier-cream": "jar",
  "clay-cleanser": "pump-bottle",
  "mineral-spf": "tube",
};

export function ProductPageContent({ slug, variantSize }: { slug: string; variantSize?: string }) {
  const product = getProductBySlug(slug);
  if (!product) notFound();
  if (variantSize && !product.variants.some((v) => v.size === variantSize)) notFound();

  const initialVariant = variantSize ? product.variants.find((v) => v.size === variantSize) : undefined;
  const variant = initialVariant ?? getVariant(product, product.defaultVariantId);
  const vesselKind = VESSEL_KIND[product.slug] ?? "bottle-dropper";

  return (
    <div className="container-page py-8 sm:py-12">
      <ProductJsonLd product={product} variant={variant} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Shop all", href: "/shop" }, { label: product.title }]} />

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Gallery media={product.media} vesselKind={vesselKind} />
        <BuyBox product={product} initialVariantId={variant.id} />
      </div>

      <PdpSections product={product} />
      <ReviewsSection product={product} />
      <CrossSell product={product} />
    </div>
  );
}
