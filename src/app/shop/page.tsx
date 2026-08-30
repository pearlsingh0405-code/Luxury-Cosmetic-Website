import type { Metadata } from "next";
import { PlpPage } from "@/components/plp/PlpPage";
import { products } from "@/lib/data/products";
import type { PlpSearchParams } from "@/lib/plp";

export const metadata: Metadata = {
  title: "Shop all",
  description: "The full Vernal catalogue — cleansers, serums, moisturisers, and SPF, formulated to work as one routine.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<PlpSearchParams> }) {
  const params = await searchParams;
  return (
    <PlpPage
      title="Shop all"
      intro="Every Vernal formulation, in one place — four steps, each one built to make the next work better."
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Shop all" }]}
      baseProducts={products}
      searchParams={params}
      listId="shop-all"
    />
  );
}
