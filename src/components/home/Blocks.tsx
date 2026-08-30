import Link from "next/link";
import { Art } from "@/components/ui/Art";
import { Button } from "@/components/ui/Button";
import { EditorialCard, CollectionCard } from "@/components/ui/Cards";
import { ProductRailClient } from "@/components/home/ProductRailClient";
import { NewsletterBlock } from "@/components/home/NewsletterBlock";
import { articles } from "@/lib/data/content";
import { getIngredientBySlug } from "@/lib/data/content";
import type { HomeBlock } from "@/lib/data/homepage";

export function Hero({ block }: { block: Extract<HomeBlock, { type: "hero" }> }) {
  return (
    <section className="relative -mt-[var(--header-height)]">
      <div className="relative flex min-h-[42rem] items-end overflow-hidden sm:min-h-[46rem]">
        <Art kind="lifestyle" tone={block.tone} aspect="aspect-auto" className="absolute inset-0 h-full w-full" grain={false} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25" aria-hidden />
        <div className="container-page relative z-10 pb-16 pt-[var(--header-height)] text-white sm:pb-24">
          <h1 className="max-w-2xl text-display-2xl">{block.headline}</h1>
          <p className="mt-4 max-w-md text-body-lg text-white/85">{block.subcopy}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={block.ctaHref} size="lg">
              {block.ctaLabel}
            </Button>
            {block.secondaryLabel && block.secondaryHref && (
              <Button href={block.secondaryHref} variant="secondary" size="lg" className="border-white/60 text-white hover:bg-white/10">
                {block.secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ValueProps({ block }: { block: Extract<HomeBlock, { type: "value_props" }> }) {
  return (
    <section className="container-page grid grid-cols-2 gap-6 py-12 sm:grid-cols-4 sm:py-16">
      {block.items.map((item) => (
        <div key={item.label}>
          <p className="text-body-sm font-medium text-ink">{item.label}</p>
          <p className="mt-1 text-body-xs text-ink-muted">{item.description}</p>
        </div>
      ))}
    </section>
  );
}

export function ProductRail({ block }: { block: Extract<HomeBlock, { type: "product_rail" }> }) {
  return (
    <section className="container-page py-12 sm:py-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-display-md text-ink">{block.heading}</h2>
          {block.subheading && <p className="mt-1 text-body-sm text-ink-muted">{block.subheading}</p>}
        </div>
        <Link href={block.viewAllHref} className="hidden shrink-0 text-body-sm font-medium text-accent hover:underline sm:block">
          View all
        </Link>
      </div>
      <ProductRailClient collectionSlug={block.collectionSlug} />
      <Link href={block.viewAllHref} className="mt-6 block text-body-sm font-medium text-accent hover:underline sm:hidden">
        View all
      </Link>
    </section>
  );
}

export function SplitFeature({ block }: { block: Extract<HomeBlock, { type: "split_feature" }> }) {
  return (
    <section className="container-page py-12 sm:py-16">
      <div className={`grid gap-8 sm:grid-cols-2 sm:gap-12 ${block.imageSide === "left" ? "" : ""}`}>
        <div className={block.imageSide === "left" ? "sm:order-1" : "sm:order-2"}>
          <Art kind="bottle-dropper" tone={block.tone} aspect="aspect-[4/5]" className="rounded-md" />
        </div>
        <div className={`flex flex-col justify-center ${block.imageSide === "left" ? "sm:order-2" : "sm:order-1"}`}>
          <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">{block.eyebrow}</p>
          <h2 className="mt-2 text-display-md text-ink">{block.heading}</h2>
          <p className="mt-4 max-w-md text-body-md text-ink-muted">{block.body}</p>
          <Button href={block.ctaHref} variant="secondary" className="mt-6 w-fit">
            {block.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}

export function RoutineBuilder({ block }: { block: Extract<HomeBlock, { type: "routine_builder" }> }) {
  const steps = [
    { n: "01", label: "Cleanse", slug: "clay-cleanser", tone: "sand" as const },
    { n: "02", label: "Treat", slug: "renewal-serum", tone: "moss" as const },
    { n: "03", label: "Repair", slug: "barrier-cream", tone: "clay" as const },
    { n: "04", label: "Protect", slug: "mineral-spf", tone: "gold" as const },
  ];
  return (
    <section className="bg-surface-sunken py-12 sm:py-16">
      <div className="container-page">
        <h2 className="text-display-md text-ink">{block.heading}</h2>
        <p className="mt-2 max-w-lg text-body-sm text-ink-muted">{block.body}</p>
        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {steps.map((s) => (
            <Link key={s.slug} href={`/products/${s.slug}`} className="group">
              <Art kind="bottle-dropper" tone={s.tone} aspect="aspect-square" className="rounded-md" />
              <p className="mt-2.5 font-utility text-body-xs text-ink-muted">{s.n}</p>
              <p className="text-body-sm font-medium text-ink group-hover:underline">{s.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IngredientSpotlight({ block }: { block: Extract<HomeBlock, { type: "ingredient_spotlight" }> }) {
  const ingredient = getIngredientBySlug(block.ingredientSlug);
  return (
    <section className="container-page py-12 sm:py-16">
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-12">
        <Art kind="ingredient" tone={block.tone} aspect="aspect-[4/5]" className="rounded-md" />
        <div className="flex flex-col justify-center">
          <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Ingredient spotlight</p>
          <h2 className="mt-2 text-display-md text-ink">{block.heading}</h2>
          <p className="mt-4 max-w-md text-body-md text-ink-muted">{block.body}</p>
          {ingredient && (
            <Button href={`/ingredients/${ingredient.slug}`} variant="secondary" className="mt-6 w-fit">
              Read the science
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export function EditorialRail({ block }: { block: Extract<HomeBlock, { type: "editorial_rail" }> }) {
  const items = block.articleSlugs.map((slug) => articles.find((a) => a.slug === slug)).filter(Boolean) as typeof articles;
  return (
    <section className="container-page py-12 sm:py-16">
      <h2 className="mb-6 text-display-md text-ink">{block.heading}</h2>
      <div className="grid gap-8 sm:grid-cols-2">
        {items.map((a) => (
          <EditorialCard key={a.slug} href={`/journal/${a.slug}`} title={a.title} dek={a.dek} readingMinutes={a.readingMinutes} />
        ))}
      </div>
    </section>
  );
}

export function Testimonial({ block }: { block: Extract<HomeBlock, { type: "testimonial" }> }) {
  return (
    <section className="container-page py-12 text-center sm:py-16">
      <blockquote className="mx-auto max-w-2xl text-display-sm text-ink">&ldquo;{block.quote}&rdquo;</blockquote>
      <p className="mt-4 text-body-sm text-ink-muted">{block.attribution}</p>
    </section>
  );
}

export function CategoryGrid({ block }: { block: Extract<HomeBlock, { type: "category_grid" }> }) {
  return (
    <section className="container-page py-12 sm:py-16">
      <h2 className="mb-6 text-display-md text-ink">{block.heading}</h2>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
        {block.tiles.map((t) => (
          <CollectionCard key={t.href} href={t.href} title={t.label} tone={t.tone} />
        ))}
      </div>
    </section>
  );
}

export function Newsletter({ block }: { block: Extract<HomeBlock, { type: "newsletter" }> }) {
  return <NewsletterBlock heading={block.heading} body={block.body} />;
}
