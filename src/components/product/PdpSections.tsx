import Link from "next/link";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Art } from "@/components/ui/Art";
import { brand } from "@/lib/data/site-settings";
import type { Product } from "@/lib/types";

export function PdpSections({ product }: { product: Product }) {
  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_22rem]">
      <div>
        <Accordion>
          <AccordionItem title="Description" defaultOpen>
            <p>{product.description}</p>
          </AccordionItem>

          <AccordionItem title="Key ingredients">
            <div className="space-y-6">
              {product.heroIngredients.map((ing) => (
                <div key={ing.slug} className="flex gap-4">
                  <Art kind="ingredient" tone="moss" aspect="aspect-square" grain={false} className="w-16 shrink-0 rounded-md" />
                  <div>
                    <p className="text-body-sm font-medium text-ink">
                      {ing.name} {ing.concentration && <span className="text-ink-muted">· {ing.concentration}</span>}
                    </p>
                    <p className="mt-1">
                      <strong className="text-ink">What it is: </strong>
                      {ing.what}
                    </p>
                    <p className="mt-1">
                      <strong className="text-ink">What it does: </strong>
                      {ing.does}
                    </p>
                    <Link href={`/ingredients/${ing.slug}`} className="mt-1 inline-block text-accent hover:underline">
                      Read more
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </AccordionItem>

          <AccordionItem title="Full ingredients (INCI)">
            <p className="mb-3">In descending order of concentration, as required by law.</p>
            <p className="font-utility text-body-xs leading-relaxed">{product.inci.join(", ")}.</p>
          </AccordionItem>

          <AccordionItem title="How to use">
            <ol className="space-y-2.5">
              {product.howToUse.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="font-utility text-body-xs text-ink-muted">{step.timing}</span>
                  <span>{step.step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-md bg-caution-bg px-3 py-2.5 text-caution">{product.patchTestNote}</p>
          </AccordionItem>

          <AccordionItem title="Results & claims">
            <ul className="space-y-3">
              {product.claims.map((c, i) => (
                <li key={i}>
                  <p className="text-ink">{c.claim}</p>
                  <p className="text-body-xs">
                    {c.sampleSize > 0 ? `n=${c.sampleSize} · ` : ""}
                    {c.durationWeeks > 0 ? `${c.durationWeeks} week${c.durationWeeks === 1 ? "" : "s"} · ` : ""}
                    {c.studyType}
                  </p>
                </li>
              ))}
            </ul>
          </AccordionItem>

          <AccordionItem title="Suits / avoid if">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-1.5 text-ink">Suits</p>
                <ul className="space-y-1 list-disc pl-4">
                  {product.suitsIf.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-1.5 text-ink">Avoid if</p>
                <ul className="space-y-1 list-disc pl-4">
                  {product.avoidIf.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </AccordionItem>

          <AccordionItem title="Texture & finish">
            <p>{product.texture}</p>
            {product.finish && <p className="mt-1">Finish: {product.finish}</p>}
            {product.wearTime && <p className="mt-1">Wear time: {product.wearTime}</p>}
          </AccordionItem>

          <AccordionItem title="Specifications">
            <dl className="grid grid-cols-[9rem_1fr] gap-y-2">
              <dt className="text-ink">Net quantity</dt>
              <dd>{product.netQuantity}</dd>
              <dt className="text-ink">Shelf life</dt>
              <dd>{product.shelfLifeMonths} months unopened</dd>
              <dt className="text-ink">Period after opening</dt>
              <dd>{product.paoMonths}M</dd>
              <dt className="text-ink">Country of origin</dt>
              <dd>{product.countryOfOrigin}</dd>
              <dt className="text-ink">Manufactured by</dt>
              <dd>
                {product.manufacturer.name}, {product.manufacturer.address}
              </dd>
              <dt className="text-ink">MRP</dt>
              <dd>Inclusive of all taxes; see price above</dd>
            </dl>
          </AccordionItem>

          <AccordionItem title="Sustainability">
            <p>{product.sustainability.packaging}</p>
            <p className="mt-1">{product.sustainability.recyclable ? "Packaging is recyclable." : "Packaging is not currently recyclable."}</p>
            {product.sustainability.refillAvailable && <p className="mt-1">A refill option is available — see the size selector above.</p>}
          </AccordionItem>

          <AccordionItem title="Shipping & returns">
            <p>
              Free shipping on orders over ₹3,500, 2–4 business days across India. Full details on our{" "}
              <Link href="/legal/shipping" className="text-accent underline underline-offset-2">
                shipping policy
              </Link>
              .
            </p>
            <p className="mt-2">
              30-day, no-questions returns from delivery — see our{" "}
              <Link href="/legal/returns-refunds" className="text-accent underline underline-offset-2">
                returns & refunds policy
              </Link>
              .
            </p>
          </AccordionItem>

          <AccordionItem title="FAQ">
            <dl className="space-y-4">
              {product.faqs.map((f, i) => (
                <div key={i}>
                  <dt className="text-ink">{f.question}</dt>
                  <dd className="mt-1">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </AccordionItem>
        </Accordion>
      </div>

      <aside className="space-y-4 text-body-sm text-ink-muted">
        {product.badges?.includes("bestseller") && <Badge tone="gold">Bestseller</Badge>}
        <div className="rounded-md border border-line-subtle p-4">
          <p className="text-ink">Authenticity guarantee</p>
          <p className="mt-1 text-body-xs">Every order ships directly from {brand.legalName} — never a third-party marketplace.</p>
        </div>
        <div className="rounded-md border border-line-subtle p-4">
          <p className="text-ink">Need shade or skin advice?</p>
          <p className="mt-1 text-body-xs">
            Our care team replies within a day.{" "}
            <Link href="/contact" className="text-accent underline underline-offset-2">
              Contact us
            </Link>
          </p>
        </div>
      </aside>
    </div>
  );
}
