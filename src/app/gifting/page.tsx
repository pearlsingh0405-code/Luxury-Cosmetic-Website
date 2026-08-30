import type { Metadata } from "next";
import { Art } from "@/components/ui/Art";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Gifting",
  description: "Gift-ready Vernal sets, with wrap, a personal note, and price-free packing slips.",
  alternates: { canonical: "/gifting" },
};

export default function GiftingPage() {
  return (
    <div>
      <div className="relative flex min-h-[22rem] items-end overflow-hidden">
        <Art kind="lifestyle" tone="clay" aspect="aspect-auto" className="absolute inset-0 h-full w-full" grain={false} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" aria-hidden />
        <div className="container-page relative z-10 pb-10 text-white">
          <h1 className="max-w-lg text-display-xl">A gift that looks like it took effort</h1>
          <p className="mt-2 max-w-md text-body-md text-white/85">Add gift wrap and a note at checkout — the receipt never shows a price.</p>
        </div>
      </div>

      <div className="container-page py-10 sm:py-12">
        <h2 className="text-display-sm text-ink">Gift-ready favourites</h2>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} listId="gifting" />
          ))}
        </div>
        <p className="mt-8 max-w-xl text-body-sm text-ink-muted">
          At checkout, mark your order as a gift to add wrap, a note up to 200 characters, and hide prices on the packing slip.
          Shipping to an address other than your own is supported.
        </p>
      </div>
    </div>
  );
}
