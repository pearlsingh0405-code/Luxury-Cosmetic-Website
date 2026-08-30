import type { Article, Concern, IngredientEntry } from "@/lib/types";

export const articles: Article[] = [
  {
    slug: "the-case-for-a-four-step-routine",
    title: "The case for a four-step routine",
    dek: "More steps are not the point. The right four, in the right order, are.",
    author: "Vernal Journal",
    publishedAt: "2026-01-20",
    readingMinutes: 6,
    heroImage: "journal/four-step",
    tags: ["routine", "philosophy"],
    relatedProductSlugs: ["clay-cleanser", "renewal-serum", "barrier-cream", "mineral-spf"],
    body: [
      {
        paragraphs: [
          "Skincare has a maximalism problem. Ten-step routines make good content and bad habits — most of what gets added past step four is redundant, and redundancy is where irritation and inconsistency live. Discipline, in the sense we mean it, is choosing fewer things and doing them properly, in the same order, for long enough to see what they actually do.",
          "Our routine has exactly four steps, and each one exists to make the next one work better: a cleanser gentle enough not to undo itself, a serum that treats, a cream that repairs what the treating step disturbs, and a sunscreen that protects the investment made by the other three.",
        ],
      },
      {
        heading: "Why order matters more than quantity",
        paragraphs: [
          "Cleanse, treat, repair, protect is not an arbitrary sequence. Cleansing at the wrong pH strips the skin before an active ever gets a chance to work. Applying a rich barrier cream before a serum blocks penetration rather than aiding it. Skipping sunscreen after a vitamin C and bakuchiol serum undoes a meaningful share of what the serum was doing in the first place.",
          "None of this requires ten products. It requires the right four, used correctly, most days — not occasionally, perfectly.",
        ],
        productSlugs: ["clay-cleanser", "renewal-serum", "barrier-cream", "mineral-spf"],
      },
    ],
  },
  {
    slug: "reading-your-own-ingredient-list",
    title: "How to actually read an ingredient list",
    dek: "INCI order isn't decoration — it tells you what you're really paying for.",
    author: "Vernal Journal",
    publishedAt: "2026-02-03",
    readingMinutes: 5,
    heroImage: "journal/inci",
    tags: ["ingredients", "education"],
    relatedProductSlugs: ["renewal-serum"],
    body: [
      {
        paragraphs: [
          "INCI lists are ordered by concentration, highest to lowest, until you drop below 1% — after that, order is no longer meaningful and brands can list the remainder alphabetically. That single rule tells you more about a product than most marketing copy: if a hero ingredient is buried near the bottom of the list, it's almost certainly present at a fraction of a percent, regardless of what the front of the bottle implies.",
          "We publish full INCI lists on every product page, in order, with the active concentrations stated separately where they're claimable — because a customer who reads ingredient lists is exactly the customer we're formulating for.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export const ingredientEntries: IngredientEntry[] = [
  {
    slug: "vitamin-c-thd",
    name: "Vitamin C (THD ascorbate)",
    category: "Antioxidant / brightening",
    summary: "A stable, oil-soluble vitamin C ester that resists oxidation.",
    whatItIs: "Tetrahexyldecyl ascorbate is an ester form of vitamin C bound to a fatty chain, making it oil-soluble rather than water-soluble like L-ascorbic acid.",
    whatItDoes: "Supports an even-looking tone and collagen signalling, without the low pH or instability that makes traditional vitamin C serums oxidise within weeks.",
    goodToKnow: ["More stable than L-ascorbic acid, so it holds its labelled concentration longer.", "Oil-soluble, which changes how it feels in a formula but not what it targets."],
    productSlugs: ["renewal-serum"],
  },
  {
    slug: "bakuchiol",
    name: "Bakuchiol",
    category: "Retinol alternative",
    summary: "A plant-derived actin studied as a gentler alternative to retinol.",
    whatItIs: "An extract from the seeds of Psoralea corylifolia, used in Ayurvedic and Chinese medicine long before its cosmetic use.",
    whatItDoes: "Supports cell turnover along a similar pathway to retinol, with published studies showing comparable results at lower reported irritation.",
    goodToKnow: ["Does not carry retinoids' photosensitivity warning, though daily SPF remains essential regardless.", "Considered compatible with pregnancy by some practitioners, but always confirm with your doctor."],
    productSlugs: ["renewal-serum"],
  },
  {
    slug: "niacinamide",
    name: "Niacinamide",
    category: "Barrier support",
    summary: "Vitamin B3, one of the most studied barrier-support actives available.",
    whatItIs: "A water-soluble form of vitamin B3, widely used across skincare for its broad tolerability.",
    whatItDoes: "Supports barrier function, evens the visible look of pores and tone, and calms skin alongside stronger actives.",
    goodToKnow: ["Compatible with almost every other active in this routine.", "Well tolerated even on sensitive and reactive skin at the concentrations we use."],
    productSlugs: ["renewal-serum", "mineral-spf"],
  },
  {
    slug: "ceramide-np",
    name: "Ceramide NP",
    category: "Barrier repair",
    summary: "A bio-identical lipid that rebuilds the skin's own barrier structure.",
    whatItIs: "One of several ceramide subtypes naturally present in the outermost layer of skin, produced here to be structurally identical.",
    whatItDoes: "Replaces lipids lost to over-cleansing, actives use, or environmental stress, reducing water loss and reinforcing the barrier.",
    goodToKnow: ["Most effective alongside cholesterol and fatty acids in the correct ratio, which is how it's formulated here, not in isolation."],
    productSlugs: ["barrier-cream"],
  },
  {
    slug: "colloidal-oat",
    name: "Colloidal oat",
    category: "Soothing",
    summary: "Finely milled oat kernel, recognised for over a century as a skin-protectant.",
    whatItIs: "Avena sativa kernel, milled fine enough to stay suspended through a formula rather than settling out.",
    whatItDoes: "Calms visible redness and irritation and forms a light, breathable film that supports comfort during rinse-off or wear.",
    goodToKnow: ["One of the few soothing ingredients with decades of protectant-category regulatory recognition, not just cosmetic marketing."],
    productSlugs: ["barrier-cream", "clay-cleanser"],
  },
  {
    slug: "zinc-oxide",
    name: "Non-nano zinc oxide",
    category: "Mineral UV filter",
    summary: "A broad-spectrum, physical UV filter formulated for a sheer finish.",
    whatItIs: "A mineral compound that sits on the skin's surface and reflects or scatters UV radiation, used here at non-nano particle size.",
    whatItDoes: "Provides broad-spectrum UVA/UVB protection without the systemic absorption profile of chemical filters.",
    goodToKnow: ["Formulated and tested specifically to avoid the white cast that mineral sunscreens are often criticised for on deeper skin tones."],
    productSlugs: ["mineral-spf"],
  },
];

export function getIngredientBySlug(slug: string) {
  return ingredientEntries.find((i) => i.slug === slug);
}

export const concerns: Concern[] = [
  {
    slug: "pigmentation",
    title: "Pigmentation & uneven tone",
    intro: "Uneven tone responds to consistency more than intensity — the right actives, used correctly, over weeks not days.",
    heroImage: "concerns/pigmentation",
    productSlugs: ["renewal-serum", "mineral-spf"],
    relatedIngredientSlugs: ["vitamin-c-thd", "niacinamide", "zinc-oxide"],
  },
  {
    slug: "sensitivity",
    title: "Sensitivity & barrier support",
    intro: "A compromised barrier is the root cause behind most 'my skin doesn't like anything' frustration. Repair it first.",
    heroImage: "concerns/sensitivity",
    productSlugs: ["clay-cleanser", "barrier-cream"],
    relatedIngredientSlugs: ["ceramide-np", "colloidal-oat"],
  },
  {
    slug: "ageing",
    title: "Early signs of ageing",
    intro: "Fine lines respond best to a long-term cell-turnover habit paired with daily, disciplined sun protection.",
    heroImage: "concerns/ageing",
    productSlugs: ["renewal-serum", "mineral-spf"],
    relatedIngredientSlugs: ["bakuchiol", "vitamin-c-thd"],
  },
  {
    slug: "sun-protection",
    title: "Sun protection",
    intro: "The one non-negotiable step — and the one most people skip because it never fit their skin tone or finish.",
    heroImage: "concerns/sun-protection",
    productSlugs: ["mineral-spf"],
    relatedIngredientSlugs: ["zinc-oxide", "niacinamide"],
  },
];

export function getConcernBySlug(slug: string) {
  return concerns.find((c) => c.slug === slug);
}
