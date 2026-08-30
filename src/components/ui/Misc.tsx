import Link from "next/link";
import { ChevronRight, ChevronLeft, PackageSearch } from "lucide-react";
import { cn } from "@/lib/utils";

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-body-xs text-ink-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden />}
            {item.href && i !== items.length - 1 ? (
              <Link href={item.href} className="hover:text-ink hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current={i === items.length - 1 ? "page" : undefined} className={i === items.length - 1 ? "text-ink" : undefined}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (p: number) => void }) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 py-8">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-line disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden />
      </button>
      <span className="text-body-sm text-ink-muted">
        Page {page} of {totalPages}
      </span>
      <button
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        aria-label="Next page"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-line disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" aria-hidden />
      </button>
    </nav>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-md bg-neutral-200", className)} aria-hidden />;
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <PackageSearch className="h-10 w-10 text-ink-muted" aria-hidden />
      <div className="space-y-1.5">
        <p className="text-body-md font-medium text-ink">{title}</p>
        {description && <p className="text-body-sm text-ink-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function AlertBanner({
  tone = "info",
  children,
}: {
  tone?: "info" | "positive" | "caution" | "critical";
  children: React.ReactNode;
}) {
  const toneClasses = {
    info: "bg-surface-sunken text-ink",
    positive: "bg-positive-bg text-positive",
    caution: "bg-caution-bg text-caution",
    critical: "bg-critical-bg text-critical",
  }[tone];
  return (
    <div role={tone === "critical" ? "alert" : "status"} className={cn("rounded-md px-4 py-3 text-body-sm", toneClasses)}>
      {children}
    </div>
  );
}
