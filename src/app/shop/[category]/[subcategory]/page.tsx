import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlpPage } from "@/components/plp/PlpPage";
import { productsForCategory } from "@/lib/plp";
import type { PlpSearchParams } from "@/lib/plp";

const SUBCATEGORY_TITLES: Record<string, string> = {
  cleansers: "Cleansers",
  serums: "Serums",
  moisturisers: "Moisturisers",
  spf: "SPF",
};

export async function generateStaticParams() {
  return Object.keys(SUBCATEGORY_TITLES).map((subcategory) => ({ category: "skincare", subcategory }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; subcategory: string }> }): Promise<Metadata> {
  const { subcategory } = await params;
  const title = SUBCATEGORY_TITLES[subcategory];
  if (!title) return {};
  return { title, alternates: { canonical: `/shop/skincare/${subcategory}` } };
}

export default async function ShopSubcategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string; subcategory: string }>;
  searchParams: Promise<PlpSearchParams>;
}) {
  const { category, subcategory } = await params;
  const title = SUBCATEGORY_TITLES[subcategory];
  if (!title || category !== "skincare") notFound();

  const sp = await searchParams;
  return (
    <PlpPage
      title={title}
      intro={`Vernal ${title.toLowerCase()}.`}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Shop all", href: "/shop" }, { label: "Skincare", href: "/shop/skincare" }, { label: title }]}
      baseProducts={productsForCategory(category, subcategory)}
      searchParams={sp}
      listId={`shop-${subcategory}`}
    />
  );
}
