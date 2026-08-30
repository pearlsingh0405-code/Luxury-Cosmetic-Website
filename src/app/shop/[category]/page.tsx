import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlpPage } from "@/components/plp/PlpPage";
import { productsForCategory } from "@/lib/plp";
import type { PlpSearchParams } from "@/lib/plp";

const CATEGORY_TITLES: Record<string, string> = { skincare: "Skincare" };

export async function generateStaticParams() {
  return Object.keys(CATEGORY_TITLES).map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const title = CATEGORY_TITLES[category];
  if (!title) return {};
  return { title, alternates: { canonical: `/shop/${category}` } };
}

export default async function ShopCategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<PlpSearchParams>;
}) {
  const { category } = await params;
  const title = CATEGORY_TITLES[category];
  if (!title) notFound();

  const sp = await searchParams;
  return (
    <PlpPage
      title={title}
      intro={`Vernal ${title.toLowerCase()} — formulated as one system, sold as individual steps.`}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Shop all", href: "/shop" }, { label: title }]}
      baseProducts={productsForCategory(category)}
      searchParams={sp}
      listId={`shop-${category}`}
    />
  );
}
