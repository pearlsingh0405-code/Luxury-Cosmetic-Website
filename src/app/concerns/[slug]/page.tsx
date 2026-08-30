import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Misc";
import { Art } from "@/components/ui/Art";
import { ProductCard } from "@/components/product/ProductCard";
import { concerns, getConcernBySlug, getIngredientBySlug } from "@/lib/data/content";
import { products } from "@/lib/data/products";

export async function generateStaticParams() {
  return concerns.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const concern = getConcernBySlug(slug);
  if (!concern) return {};
  return { title: concern.title, description: concern.intro, alternates: { canonical: `/concerns/${slug}` } };
}

export default async function ConcernPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const concern = getConcernBySlug(slug);
  if (!concern) notFound();

  const relatedProducts = products.filter((p) => concern.productSlugs.includes(p.slug));
  const relatedIngredients = concern.relatedIngredientSlugs.map(getIngredientBySlug).filter(Boolean);

  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: concern.title }]} />
      <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:items-center">
        <div>
          <h1 className="text-display-lg text-ink">{concern.title}</h1>
          <p className="mt-3 max-w-md text-body-md text-ink-muted">{concern.intro}</p>
        </div>
        <Art kind="lifestyle" tone="clay" aspect="aspect-[4/3]" className="rounded-md" />
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-display-sm text-ink">Recommended for this concern</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} listId={`concern-${slug}`} />
            ))}
          </div>
        </div>
      )}

      {relatedIngredients.length > 0 && (
        <div className="mt-12">
          <h2 className="text-display-sm text-ink">Ingredients that help</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {relatedIngredients.map((ing) => (
              <Link key={ing!.slug} href={`/ingredients/${ing!.slug}`} className="rounded-full border border-line px-4 py-2 text-body-sm text-ink hover:border-accent">
                {ing!.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
