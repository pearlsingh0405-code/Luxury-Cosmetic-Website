"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Checkbox } from "@/components/ui/Checkbox";
import { Radio } from "@/components/ui/Radio";
import { Switch } from "@/components/ui/Switch";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Swatch } from "@/components/ui/Swatch";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { AlertBanner, Breadcrumb, EmptyState, Skeleton } from "@/components/ui/Misc";
import { Art } from "@/components/ui/Art";
import { Price } from "@/components/ui/Price";

const COLORS = [
  { name: "surface", cls: "bg-surface border" },
  { name: "surface-raised", cls: "bg-surface-raised border" },
  { name: "surface-sunken", cls: "bg-surface-sunken" },
  { name: "ink", cls: "bg-ink" },
  { name: "ink-muted", cls: "bg-ink-muted" },
  { name: "accent (moss)", cls: "bg-accent" },
  { name: "accent-clay", cls: "bg-accent-clay" },
  { name: "brand-gold", cls: "bg-brand-gold" },
  { name: "positive", cls: "bg-positive" },
  { name: "caution", cls: "bg-caution" },
  { name: "critical", cls: "bg-critical" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line-subtle py-10 first:border-0 first:pt-0">
      <h2 className="mb-6 text-display-sm text-ink">{title}</h2>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <div className="container-page max-w-4xl py-12">
      <h1 className="text-display-xl text-ink">Vernal style guide</h1>
      <p className="mt-2 text-body-md text-ink-muted">Internal reference. Not indexed. FR-DS-02.</p>

      <Section title="Colour">
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          {COLORS.map((c) => (
            <div key={c.name}>
              <div className={`aspect-square rounded-md ${c.cls}`} />
              <p className="mt-1.5 text-body-xs text-ink-muted">{c.name}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Type">
        <div className="space-y-3">
          <p className="text-display-2xl text-ink">Display 2XL — Aa</p>
          <p className="text-display-xl text-ink">Display XL — Aa</p>
          <p className="text-display-lg text-ink">Display LG — Aa</p>
          <p className="text-display-md text-ink">Display MD — Aa</p>
          <p className="text-display-sm text-ink">Display SM — Aa</p>
          <p className="text-body-lg text-ink">Body LG — The quick brown fox</p>
          <p className="text-body-md text-ink">Body MD — The quick brown fox</p>
          <p className="text-body-sm text-ink">Body SM — The quick brown fox</p>
          <p className="text-label font-utility uppercase tracking-[0.06em] text-ink-muted">Label / utility — ₹3,200.00</p>
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Form controls">
        <div className="grid max-w-md gap-4">
          <Input label="Email" placeholder="you@example.com" />
          <Input label="With error" error="Enter a valid email." defaultValue="not-an-email" />
          <Select label="Size">
            <option>30 ml</option>
            <option>50 ml</option>
          </Select>
          <Checkbox label="Checkbox label" defaultChecked />
          <Radio label="Radio label" name="sg-radio" defaultChecked />
          <Switch label="Switch label" defaultChecked />
          <QuantityStepper quantity={2} onChange={() => {}} />
        </div>
      </Section>

      <Section title="Feedback & status">
        <div className="max-w-md space-y-3">
          <AlertBanner tone="info">Informational banner</AlertBanner>
          <AlertBanner tone="positive">Positive banner</AlertBanner>
          <AlertBanner tone="caution">Caution banner</AlertBanner>
          <AlertBanner tone="critical">Critical banner</AlertBanner>
          <div className="flex gap-2">
            <Badge tone="neutral">Neutral</Badge>
            <Badge tone="accent">Accent</Badge>
            <Badge tone="positive">Positive</Badge>
            <Badge tone="caution">Caution</Badge>
            <Badge tone="critical">Critical</Badge>
            <Badge tone="gold">Gold</Badge>
          </div>
          <StarRating value={4.3} count={128} />
          <Price price={{ amount: 320000, currency: "INR" }} compareAt={{ amount: 380000, currency: "INR" }} />
        </div>
      </Section>

      <Section title="Swatches">
        <div className="flex gap-2">
          <Swatch hex="#a85a3d" label="Terracotta" selected />
          <Swatch hex="#3c4a3a" label="Moss" />
          <Swatch hex="#dcd3c0" label="Sand" disabled />
        </div>
      </Section>

      <Section title="Accordion">
        <div className="max-w-md">
          <Accordion>
            <AccordionItem title="First item" defaultOpen>
              Content for the first item.
            </AccordionItem>
            <AccordionItem title="Second item">Content for the second item.</AccordionItem>
          </Accordion>
        </div>
      </Section>

      <Section title="Breadcrumb & empty state">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: "Current page" }]} />
        <div className="mt-6">
          <EmptyState title="Empty state title" description="Supporting description text." />
        </div>
      </Section>

      <Section title="Skeleton">
        <div className="max-w-sm space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="aspect-square w-full" />
        </div>
      </Section>

      <Section title="Generative art placeholders">
        <div className="grid grid-cols-4 gap-4">
          <Art kind="bottle-dropper" tone="moss" aspect="aspect-square" />
          <Art kind="jar" tone="clay" aspect="aspect-square" />
          <Art kind="pump-bottle" tone="gold" aspect="aspect-square" />
          <Art kind="tube" tone="sand" aspect="aspect-square" />
        </div>
      </Section>
    </div>
  );
}
