import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Art, type ArtTone } from "@/components/ui/Art";

export function CollectionCard({ href, title, description, tone = "moss" }: { href: string; title: string; description?: string; tone?: ArtTone }) {
  return (
    <Link href={href} className="group flex flex-col">
      <div className="relative overflow-hidden rounded-md">
        <Art kind="abstract" tone={tone} aspect="aspect-[3/4]" className="transition-transform duration-[var(--duration-slow)] group-hover:scale-[1.03]" />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-body-md font-medium text-ink">{title}</h3>
          {description && <p className="text-body-sm text-ink-muted">{description}</p>}
        </div>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </div>
    </Link>
  );
}

export function EditorialCard({
  href,
  title,
  dek,
  readingMinutes,
  tone = "clay",
}: {
  href: string;
  title: string;
  dek: string;
  readingMinutes?: number;
  tone?: ArtTone;
}) {
  return (
    <Link href={href} className="group flex flex-col">
      <Art kind="lifestyle" tone={tone} aspect="aspect-[4/3]" className="overflow-hidden rounded-md" />
      <div className="mt-3">
        {readingMinutes && <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">{readingMinutes} min read</p>}
        <h3 className="mt-1 text-body-md font-medium text-ink group-hover:underline">{title}</h3>
        <p className="mt-1 text-body-sm text-ink-muted">{dek}</p>
      </div>
    </Link>
  );
}
