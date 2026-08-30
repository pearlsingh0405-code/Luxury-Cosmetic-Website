import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Misc";
import { Art } from "@/components/ui/Art";
import { ProductCard } from "@/components/product/ProductCard";
import { ingredientEntries, getIngredientBySlug } from "@/lib/data/content";
import { products } from "@/lib/data/products";

export async function generateStaticParams() {
  return ingredientEntries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ingredient = getIngredientBySlug(slug);
  if (!ingredient) return {};
  return { title: ingredient.name, description: ingredient.summary, alternates: { canonical: `/ingredients/${slug}` } };
}

export default async function IngredientDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ingredient = getIngredientBySlug(slug);
  if (!ingredient) notFound();

  const relatedProducts = products.filter((p) => ingredient.productSlugs.includes(p.slug));

  return (
    <div className="container-page max-w-3xl py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Ingredients", href: "/ingredients" }, { label: ingredient.name }]} />
      <div className="mt-6 grid gap-8 sm:grid-cols-[10rem_1fr]">
        <Art kind="ingredient" tone="moss" aspect="aspect-square" className="rounded-md" />
        <div>
          <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">{ingredient.category}</p>
          <h1 className="mt-1 text-display-lg text-ink">{ingredient.name}</h1>
          <p className="mt-2 text-body-md text-ink-muted">{ingredient.summary}</p>
        </div>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-body-sm font-medium text-ink">What it is</h2>
          <p className="mt-2 text-body-sm text-ink-muted">{ingredient.whatItIs}</p>
        </div>
        <div>
          <h2 className="text-body-sm font-medium text-ink">What it does</h2>
          <p className="mt-2 text-body-sm text-ink-muted">{ingredient.whatItDoes}</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-body-sm font-medium text-ink">Good to know</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-body-sm text-ink-muted">
          {ingredient.goodToKnow.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="text-display-sm text-ink">Products with {ingredient.name}</h2>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} listId={`ingredient-${slug}`} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
