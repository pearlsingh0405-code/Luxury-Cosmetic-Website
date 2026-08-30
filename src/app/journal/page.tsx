import type { Metadata } from "next";
import { EditorialCard } from "@/components/ui/Cards";
import { articles } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "Journal",
  description: "Formulation notes, ingredient science, and routine philosophy from Vernal.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <h1 className="text-display-lg text-ink">Journal</h1>
      <p className="mt-2 max-w-xl text-body-md text-ink-muted">Formulation notes, ingredient science, and the thinking behind the routine.</p>
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <EditorialCard key={a.slug} href={`/journal/${a.slug}`} title={a.title} dek={a.dek} readingMinutes={a.readingMinutes} />
        ))}
      </div>
    </div>
  );
}
