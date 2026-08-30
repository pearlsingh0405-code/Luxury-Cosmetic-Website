import { StarRating } from "@/components/ui/StarRating";
import { Badge } from "@/components/ui/Badge";
import type { Product } from "@/lib/types";
import { reviewsForProduct } from "@/lib/data/reviews";

export function ReviewsSection({ product }: { product: Product }) {
  const productReviews = reviewsForProduct(product.id);

  return (
    <section id="reviews" className="mt-16 scroll-mt-24 border-t border-line-subtle pt-12">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-display-sm text-ink">Reviews</h2>
        <StarRating value={product.rating.average} count={product.rating.count} />
      </div>

      {productReviews.length === 0 ? (
        <p className="mt-6 text-body-sm text-ink-muted">No written reviews yet — be the first to share yours after your order arrives.</p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {productReviews.map((r) => (
            <li key={r.id} className="border-b border-line-subtle pb-6">
              <div className="flex items-center gap-2">
                <StarRating value={r.rating} size="sm" />
                {r.verifiedPurchase && <Badge tone="positive">Verified purchase</Badge>}
              </div>
              <p className="mt-2 text-body-sm font-medium text-ink">{r.title}</p>
              <p className="mt-1 text-body-sm text-ink-muted">{r.body}</p>
              <p className="mt-2 text-body-xs text-ink-muted">
                {r.customerName} · {r.skinType && `${r.skinType} skin · `}
                {new Date(r.createdAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
