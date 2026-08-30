import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/ui/Art";
import { ingredientEntries } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "Ingredient index",
  description: "Every hero ingredient across the Vernal range — what it is, what it does, and which products contain it.",
  alternates: { canonical: "/ingredients" },
};

export default function IngredientsIndexPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Ingredient index</h1>
      <p className="mt-2 max-w-xl text-body-md text-ink-muted">What&apos;s actually in the bottle, and why it&apos;s there.</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ingredientEntries.map((i) => (
          <li key={i.slug}>
            <Link href={`/ingredients/${i.slug}`} className="group flex items-center gap-4">
              <Art kind="ingredient" tone="moss" aspect="aspect-square" grain={false} className="w-16 shrink-0 rounded-md" />
              <div>
                <p className="text-body-sm font-medium text-ink group-hover:underline">{i.name}</p>
                <p className="text-body-xs text-ink-muted">{i.category}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
