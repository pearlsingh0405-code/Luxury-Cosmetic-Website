import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlpPage } from "@/components/plp/PlpPage";
import { collections, getCollectionBySlug } from "@/lib/data/collections";
import { products } from "@/lib/data/products";
import type { PlpSearchParams } from "@/lib/plp";

export async function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return {};
  return { title: collection.seo.title, description: collection.seo.description, alternates: { canonical: `/collections/${slug}` } };
}

export default async function CollectionPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<PlpSearchParams> }) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const sp = await searchParams;
  const baseProducts = products.filter((p) => collection.productIds.includes(p.id));

  return (
    <PlpPage
      title={collection.title}
      intro={collection.description}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Collections" }, { label: collection.title }]}
      baseProducts={baseProducts}
      searchParams={sp}
      listId={`collection-${slug}`}
    />
  );
}
