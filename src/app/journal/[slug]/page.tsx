import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/Misc";
import { Art } from "@/components/ui/Art";
import { articles, getArticleBySlug } from "@/lib/data/content";
import { getProductBySlug } from "@/lib/data/products";

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return { title: article.title, description: article.dek, alternates: { canonical: `/journal/${slug}` } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.dek,
    author: { "@type": "Organization", name: article.author },
    datePublished: article.publishedAt,
  };

  return (
    <article className="container-page max-w-2xl py-8 sm:py-12">
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Journal", href: "/journal" }, { label: article.title }]} />
      <p className="mt-4 text-body-xs text-ink-muted">
        {article.readingMinutes} min read · {new Date(article.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
      </p>
      <h1 className="mt-2 text-display-lg text-ink">{article.title}</h1>
      <p className="mt-3 text-body-lg text-ink-muted">{article.dek}</p>

      <Art kind="lifestyle" tone="clay" aspect="aspect-[16/9]" className="mt-8 rounded-md" />

      <div className="prose-content mt-8 space-y-6 text-body-md text-ink">
        {article.body.map((section, i) => (
          <div key={i}>
            {section.heading && <h2 className="mb-3 text-display-sm text-ink">{section.heading}</h2>}
            {section.paragraphs.map((p, j) => (
              <p key={j} className="mb-4 leading-relaxed">
                {p}
              </p>
            ))}
            {section.productSlugs && (
              <div className="flex flex-wrap gap-2">
                {section.productSlugs.map((slug) => {
                  const product = getProductBySlug(slug);
                  if (!product) return null;
                  return (
                    <Link key={slug} href={`/products/${slug}`} className="rounded-full border border-line px-3.5 py-1.5 text-body-xs text-ink hover:border-accent">
                      Shop {product.title}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </article>
  );
}
