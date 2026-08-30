# Vernal — luxury skincare D2C storefront

A Next.js (App Router) implementation of the BRD for a luxury cosmetics/skincare
D2C platform, brand-named **Vernal** ("Nature. Science. Discipline."). This
build covers Phase 1 (P0/MVP) end-to-end against mock data/adapters, with
Phase 2/3 features scaffolded (data model + a clear "arriving in Phase 2"
placeholder screen) rather than fully built.

## Running it

```bash
npm install
npm run dev       # http://localhost:3000
npm run build && npm run start   # production build
npx tsc --noEmit   # typecheck
npx eslint .       # lint
```

No environment variables or external accounts are required to run the site —
everything (catalogue, cart, auth, payments, orders) works against local mock
data and browser storage. See **What's mocked** below before pointing this at
real traffic.

## Section 6 decisions (as instructed by the product owner)

The BRD's own Section 6 defaults were **not** all accepted as-is — the
product owner made these explicit calls, which this build implements:

| Item | Decision taken |
|---|---|
| Commerce engine | Headless architecture, engine-agnostic via `src/lib/commerce`-style adapters (see below) |
| **Sign-in** | **Mandatory** OTP sign-in (email or phone, no password) before checkout or any `/account` route — overrides the BRD's own guest-checkout recommendation |
| **COD** | Supported, with a partial online prepayment (₹99 token amount) required before a COD order confirms, on top of the BRD's phone-OTP requirement |
| **Currency** | Multi-currency from day one (INR canonical, INR/USD/EUR/GBP/AED display), not INR-only — global-ready, not just India-ready |
| **Catalogue** | 4 products, forming one complete skincare routine (cleanse → treat → repair → protect), with full long-form PDP content per product |
| Other Section 6 items (guest checkout override aside, catalogue size, i18n scaffolding, 3PL/OMS integration boundary, reviews via a specialist provider) | BRD defaults accepted |

Because sign-in is mandatory, `src/proxy.ts` (Next 16 renamed `middleware.ts`
to `proxy.ts` — see below) gates `/checkout` and every `/account/*` route on
a session cookie, redirecting to `/account/login?next=...` otherwise.

## Architecture

- **Framework**: Next.js 16 (App Router, Turbopack), TypeScript, React 19.
- **Styling**: Tailwind CSS v4, CSS-first `@theme` token layer in
  `src/app/globals.css` — no default Tailwind palette/scale is used; every
  color, font size, spacing value, radius, shadow, and motion timing comes
  from the token set (FR-DS-01).
- **Fonts**: self-hosted via `next/font/google` (Fraunces display serif,
  Inter body, IBM Plex Mono utility/data face), `display: swap`, preloaded
  for the two above-the-fold faces (FR-DS-04).
- **State**: React context, not a state-management library — `CartProvider`,
  `AuthProvider`, `CurrencyProvider`, `ToastProvider` in
  `src/components/layout/AppProviders.tsx`. Cart and currency persist to
  `localStorage`; auth persists via an httpOnly session cookie.
- **Imagery**: `src/components/ui/Art.tsx` generates all product/editorial
  imagery as inline SVG — see **What's mocked** below for why, and what
  replacing it looks like.
- **Testing**: `@playwright/test` and `@axe-core/playwright` are installed
  as devDependencies (browsers are pre-provisioned in this environment at
  `/opt/pw-browsers`); no test files are checked in yet — see **Testing**.

### Next.js 16 conventions worth knowing

This scaffold's `AGENTS.md`/`CLAUDE.md` flagged that Next 16 has migrated
conventions since most training data. Two that matter here:

- **`proxy.ts`, not `middleware.ts`** — the file convention was renamed in
  Next 16 (`middleware.js` is deprecated but still works via a codemod).
  Auth gating lives in `src/proxy.ts`.
- **`params`/`searchParams` are `Promise`s** — every page/layout with
  dynamic segments or query params awaits them (`const { slug } = await
  params`), per the async-params convention already in place since Next 15.

## Data model & content

`src/lib/types.ts` mirrors the BRD's Section 22.3 data model (Product,
Variant, Order, Address, Review, etc.) as commerce-engine-agnostic
TypeScript types. Mock data lives in `src/lib/data/`:

- `products.ts` — the 4 products, each with the full PDP content set:
  description, 3 hero ingredients, full INCI, how-to-use, claims with
  substantiation (sample size/duration/study type), suits/avoid, texture,
  specifications, sustainability, FAQs, and 2 size variants each.
- `site-settings.ts` — brand/legal entity data (name, GSTIN, grievance
  officer, etc. — **all placeholder values, marked `// TODO`**, referenced
  by the footer, invoices, and legal pages so they never drift).
- `collections.ts`, `navigation.ts`, `content.ts` (journal articles,
  ingredient index, concern hubs), `reviews.ts`, `homepage.ts` (the CMS-style
  block composition for the homepage).

Copy throughout is real, brand-voiced writing per BRD Section 4 P6 (active
voice, sentence case, no exclamation marks, buttons name the outcome) — no
lorem ipsum anywhere.

## What's mocked (and how to make it real)

This is the single most important section before using this build beyond a
demo. Every mock is isolated behind a narrow boundary so swapping it for a
real integration doesn't touch UI code:

| Concern | Mocked as | Real integration point |
|---|---|---|
| **Commerce engine / OMS** | Local TS data + `localStorage` orders (`src/lib/orders.ts`) | Point `src/lib/data/products.ts` reads and `src/lib/orders.ts` writes at Shopify/Medusa/your engine's API. `Order`/`Product`/`Variant` types already match the BRD's target shape. |
| **CMS** | Static TS data modules | Swap `src/lib/data/*` reads for a Sanity/Contentful client; the block-renderer pattern (`src/components/home/BlockRenderer.tsx`) is already CMS-shaped. |
| **Auth / OTP** | `src/lib/server/otp-store.ts` — in-memory `Map`, code returned in the API response outside production (shown in a "Demo mode" banner on the sign-in screen) | Swap the "send" step for a real SMS/email/WhatsApp provider call, and the store for Redis/a DB — **in-memory state does not survive multiple serverless instances**, only a single long-lived dev/preview server. |
| **Session** | Unsigned base64 cookie (`src/lib/server/session.ts`) | Replace with a signed/opaque session (JWT, or a session-store lookup) before any real deployment. Cookie attributes (httpOnly, Secure in prod, SameSite=Lax) are already correct. |
| **Payments** | Fully simulated — no PSP is called. Card fields are inert inputs; UPI/COD flows just show timed "processing" states | Wire `src/components/checkout/CheckoutFlow.tsx`'s `placeOrder()` to Razorpay (per the BRD's recommendation) via their hosted-fields SDK; keep card data off your servers as already structured. |
| **Orders / invoices** | `localStorage`, per-browser (`src/lib/orders.ts`) | Point at your OMS. The invoice page (`/account/orders/[id]/invoice`) already renders GST-shaped fields (HSN, CGST/SGST vs IGST by place-of-supply, amount in words) — swap in real invoice numbers/GSTIN once legal confirms them. |
| **Search** | Client-side substring match over the 4-product mock catalogue + a small synonym dictionary (`src/lib/search.ts`) | Swap for Algolia/Typesense once the catalogue is larger than a client-side scan is reasonable for. |
| **Reviews** | 5 static sample reviews (`src/lib/data/reviews.ts`), no submission form or moderation queue | Integrate Okendo/Yotpo/Judge.me per the BRD's recommendation (Section 22.1); the `Review` type and JSON-LD output already match. |
| **Product imagery** | Generative inline-SVG placeholders (`src/components/ui/Art.tsx`) — vessel silhouettes, texture fields, lifestyle gradients, all in the brand palette | This is a genuine content-production dependency (FR-CN-01's photography asset checklist), not an engineering gap. Every layout, crop, and aspect ratio is already correct — swap `<Art kind="..." tone="..." />` for `<Image src={realAsset} />` per instance once photography exists. Chosen deliberately over stock/AI photography so the storefront stays fast, self-contained, and never risks a broken or misleading image. |
| **Currency conversion** | Static display-only rates in `src/lib/data/site-settings.ts` | Swap for a live FX feed; canonical prices stay stored in INR. |
| **Analytics** | `src/lib/analytics.ts` pushes to `window.dataLayer` and logs to console outside production — no GA4/Meta CAPI wiring | The full BRD tracking-plan event set (Section 18) is implemented and typed; connect a real GTM container / server-side CAPI endpoint. |

## Phase 2/3 — scaffolded, not built

Per the product owner's instruction, these ship as a data-model-ready stub
with a clear "arriving in Phase 2/3" screen rather than full functionality:
wishlist, loyalty/rewards, subscriptions, gift cards, the skin/shade quiz,
store locator (explicitly Phase 3 in the BRD), and the full returns
approval/photo-upload backend (the return **request form** itself works and
records a mock confirmation). Section 15/17's promotions engine is
implemented only as far as a flat-percent promo code (`WELCOME10`,
`VERNAL15`) at cart/checkout — no admin promotion builder.

## Accessibility

Verified with an automated `@axe-core/playwright` sweep (WCAG 2.0 A/AA +
WCAG 2.2 AA rule sets) across every route in the app, including the
authenticated checkout and account flows — **0 violations** at time of
writing. This is necessary, not sufficient: a full launch still needs the
manual screen-reader passes (NVDA + VoiceOver) on the critical journeys per
FR-A11Y-03, which weren't run here (no VM with those tools in this
environment).

Two real bugs this scan caught and fixed, worth knowing about if you extend
the design system:

1. **`tailwind-merge` was silently breaking button text color.** Plain
   `twMerge` doesn't know our custom tokens, so it classified
   `text-ink-on-accent` (a color) and `text-body-sm` (our custom font-size
   scale) as the same "conflicting" group and dropped one — primary buttons
   were rendering near-black text on the moss background (1.8:1 contrast).
   Fixed by registering our tokens into the right `classGroups` via
   `extendTailwindMerge` in `src/lib/utils.ts`. If you add new color or
   font-size tokens to `globals.css`, add them to the `COLOR_TOKENS` /
   `FONT_SIZE_TOKENS` lists there too.
2. **`--color-brand-ink` was never registered** in the `@theme` block (only
   moss/clay/bone/gold were), so `bg-brand-ink` (the announcement bar) was
   silently a no-op class — fixed in `globals.css`.

## Performance

Measured against a production build (`next build && next start`) via the
Performance Resource Timing API, not a synthetic Lighthouse run (no
Lighthouse CLI in this environment):

| Route | JS transferred | CSS | Total (incl. fonts) |
|---|---|---|---|
| Home | ~175KB | ~10KB | ~475KB |
| PLP (`/shop`) | ~186KB | ~10KB | ~512KB |
| PDP | ~181KB | ~10KB | ~486KB |

Against the BRD's budget (§21.1: JS ≤180KB target / 250KB hard fail; total
page weight ≤900KB target / 1.5MB hard fail): **within the hard-fail
line everywhere, essentially on the JS target on Home and slightly over on
PLP/PDP** (client interactivity: cart, filters, gallery, variant selector).
No image requests at all currently (SVG placeholders, not `<img>`), which is
a one-time advantage that goes away once real photography lands — budget for
that in the FR-CN-02 responsive-image work. A CI Lighthouse-budget gate
(FR-ENV-02) isn't wired up in this environment; the numbers above are the
closest available proxy.

## Testing

`@playwright/test` is installed but no spec files are checked in. The 7
critical journeys from BRD §3.1 were exercised manually via ad hoc
Playwright scripts during this build (cold discovery → purchase, OTP
sign-in → checkout → order confirmation, cart line management, filtered PLP
navigation) rather than committed as a suite — turning those into
`e2e/*.spec.ts` per FR-QA-03 is the natural next step before this ships.

## SEO & structured data

Server-rendered HTML for every indexable route; per-page metadata via
`generateMetadata`; JSON-LD for Organization (root layout), Product/Offer/
AggregateRating/Review/BreadcrumbList/FAQPage (PDP), Article (journal),
BreadcrumbList (PDP/ingredient/concern pages); `sitemap.ts`/`robots.ts`
covering all indexable routes and excluding checkout/account/search/
styleguide; variant PDP URLs (`/products/[slug]/[variant]`) canonicalize to
the parent product per FR-SEO-04.

## Known gaps against the full BRD

Being direct about what a 150-requirement, 29-sprint BRD doesn't get in one
build pass:

- **No CI pipeline** (FR-ENV-02) — no GitHub Actions/lint-typecheck-a11y-
  Lighthouse gate is configured in this repo.
- **No load testing** (FR-QA-07), **no penetration test** (FR-SEC-07) — both
  explicitly pre-launch gates in the BRD, out of scope for a build session.
- **Consent Mode v2 / cookie banner** (FR-ANL-03) is not implemented — the
  cookie *policy page* exists (`/legal/cookies`) but the actual consent
  banner and gated tag firing are not wired up.
- **Merchandiser/CMS admin tooling** (FR-CMS-02 through 06, FR-ADM-*) —
  content is authored in code (`src/lib/data/`), not through a live editorial
  workflow with preview/scheduling/roles. The block-composition pattern is
  shaped to make that swap straightforward, not built.
- **Legal/compliance copy is a template**, explicitly marked as such on every
  policy page — every page says outright that counsel review is still
  required, per BRD Section 25's own instruction.

## Design system

`/styleguide` (noindexed) is a living reference for every token and base
component — colors, type scale, buttons, form controls, badges, accordion,
generative art placeholders. Read `src/app/globals.css` for the full token
set before adding a component; component primitives live in
`src/components/ui/`.
