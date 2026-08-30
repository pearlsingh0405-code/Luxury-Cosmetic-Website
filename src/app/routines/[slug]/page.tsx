import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Misc";
import { Art } from "@/components/ui/Art";
import { Price } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";
import { products } from "@/lib/data/products";
import type { ArtTone } from "@/components/ui/Art";

const ROUTINES: Record<string, { title: string; intro: string; steps: { slug: string; note: string; tone: ArtTone }[] }> = {
  "morning-repair": {
    title: "The morning repair routine",
    intro: "Four steps, in order — cleanse, treat, repair, protect. Each one exists to make the next work better.",
    steps: [
      { slug: "clay-cleanser", note: "Start with a pH-balanced cleanse so the actives that follow aren't fighting stripped skin.", tone: "sand" },
      { slug: "renewal-serum", note: "Vitamin C and bakuchiol go on clean, dry skin, before anything else.", tone: "moss" },
      { slug: "barrier-cream", note: "Seal it in and keep the barrier comfortable through the day.", tone: "clay" },
      { slug: "mineral-spf", note: "The non-negotiable last step — protects everything the first three did.", tone: "gold" },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(ROUTINES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const routine = ROUTINES[slug];
  if (!routine) return {};
  return { title: routine.title, description: routine.intro, alternates: { canonical: `/routines/${slug}` } };
}

export default async function RoutinePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const routine = ROUTINES[slug];
  if (!routine) notFound();

  return (
    <div className="container-page max-w-3xl py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Routines" }, { label: routine.title }]} />
      <h1 className="mt-4 text-display-lg text-ink">{routine.title}</h1>
      <p className="mt-3 max-w-lg text-body-md text-ink-muted">{routine.intro}</p>

      <ol className="mt-10 space-y-8">
        {routine.steps.map((step, i) => {
          const product = products.find((p) => p.slug === step.slug);
          if (!product) return null;
          const variant = product.variants.find((v) => v.id === product.defaultVariantId) ?? product.variants[0];
          return (
            <li key={step.slug} className="flex gap-5">
              <Art kind="bottle-dropper" tone={step.tone} aspect="aspect-square" className="w-28 shrink-0 rounded-md" />
              <div>
                <p className="font-utility text-body-xs text-ink-muted">Step {i + 1}</p>
                <Link href={`/products/${product.slug}`} className="text-body-md font-medium text-ink hover:underline">
                  {product.title}
                </Link>
                <p className="mt-1 text-body-sm text-ink-muted">{step.note}</p>
                <div className="mt-2 flex items-center gap-3">
                  <Price price={variant.price} size="sm" />
                  <Button href={`/products/${product.slug}`} variant="secondary" size="sm">
                    Shop
                  </Button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <Button href="/collections/the-full-routine" size="lg" className="mt-10">
        Shop the full routine
      </Button>
    </div>
  );
}
