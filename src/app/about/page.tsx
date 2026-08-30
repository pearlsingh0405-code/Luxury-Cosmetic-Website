import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/ui/Art";
import { brand } from "@/lib/data/site-settings";

export const metadata: Metadata = {
  title: "Our story",
  description: "Why Vernal exists, and the discipline behind the formulas.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      <div className="relative flex min-h-[26rem] items-end overflow-hidden">
        <Art kind="lifestyle" tone="moss" aspect="aspect-auto" className="absolute inset-0 h-full w-full" grain={false} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" aria-hidden />
        <div className="container-page relative z-10 pb-12 text-white">
          <h1 className="max-w-lg text-display-xl">{brand.tagline}</h1>
        </div>
      </div>

      <div className="container-page max-w-2xl space-y-8 py-12 text-body-md text-ink">
        <p>
          {brand.name} started from a frustration, not an idea: vitamin C serums that oxidised before the second use, sunscreens that
          left a cast on anyone who didn&apos;t look like the model on the bottle, and ingredient lists too vague to actually evaluate.
          A discipline, we decided, was the only honest word for what we wanted to build — a small set of formulas, held to a
          scientist&apos;s standard of proof, worn with the same consistency as any other daily habit worth keeping.
        </p>
        <p>
          Every claim on this site is paired with the study behind it — sample size, duration, methodology — in the same place you
          read the claim, not buried in a footnote. Every ingredient list is published in full, in the order the law requires, not
          the order that reads best. That&apos;s not a marketing position. It&apos;s the bar we hold the formulation team to before
          anything ships.
        </p>
        <p>
          We are a small, India-based team building for a customer who researches before she buys — reads the INCI list, checks the
          panel size behind a claim, and expects the packaging to survive that scrutiny too. If that&apos;s you, you&apos;re exactly
          who we built this for.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link href="/about/ingredients-policy" className="text-body-sm font-medium text-accent hover:underline">
            Read our ingredient policy
          </Link>
          <Link href="/about/sustainability" className="text-body-sm font-medium text-accent hover:underline">
            Read our sustainability commitments
          </Link>
        </div>
      </div>
    </div>
  );
}
