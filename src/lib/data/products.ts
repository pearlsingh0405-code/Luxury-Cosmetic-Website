import type { Product } from "@/lib/types";
import { brand } from "@/lib/data/site-settings";

function inr(rupees: number) {
  return { amount: Math.round(rupees * 100), currency: "INR" as const };
}

export const products: Product[] = [
  {
    id: "prod_renewal_serum",
    slug: "renewal-serum",
    title: "The Renewal Serum",
    subtitle: "15% vitamin C · 1% bakuchiol · overnight resurfacing",
    brandLine: "Vernal Serum No. 01",
    category: "skincare",
    subcategory: "serums",
    concerns: ["pigmentation", "ageing", "dullness"],
    skinTypes: ["normal", "oily", "combination", "dry"],
    routineStep: 2,
    badges: ["bestseller"],
    ingredientRefs: [
      { slug: "vitamin-c-thd", name: "Vitamin C (THD ascorbate)", concentration: "15%", summary: "A stable, oil-soluble vitamin C ester that resists the oxidation which turns ordinary vitamin C serums orange and inert." },
      { slug: "bakuchiol", name: "Bakuchiol", concentration: "1%", summary: "A plant-derived retinol alternative that supports cell turnover without the photosensitivity or irritation retinoids can cause." },
      { slug: "niacinamide", name: "Niacinamide", concentration: "4%", summary: "Supports barrier function and evens the look of pores and tone alongside the resurfacing actives." },
    ],
    heroIngredients: [
      { name: "Vitamin C (THD ascorbate)", slug: "vitamin-c-thd", what: "A tetrahexyldecyl ascorbate ester — the stable, oil-soluble form of vitamin C.", does: "Brightens uneven tone and supports collagen signalling without the sting or instability of L-ascorbic acid.", concentration: "15%", image: "renewal/ing-vitc" },
      { name: "Bakuchiol", slug: "bakuchiol", what: "An extract of Psoralea corylifolia seed, studied as a retinol-like actin.", does: "Encourages cell turnover and softens the look of fine lines, with a gentler tolerability profile than retinoids.", concentration: "1%", image: "renewal/ing-bakuchiol" },
      { name: "Niacinamide", slug: "niacinamide", what: "Vitamin B3, one of the most extensively studied barrier-support actives.", does: "Reduces the appearance of pores, evens tone, and calms the skin while the resurfacing actives work.", concentration: "4%", image: "renewal/ing-niacinamide" },
    ],
    inci: [
      "Aqua", "Propanediol", "Tetrahexyldecyl Ascorbate", "Niacinamide", "Bakuchiol", "Squalane",
      "Glycerin", "Pentylene Glycol", "Sodium Hyaluronate", "Cetearyl Olivate", "Sorbitan Olivate",
      "Tocopherol", "Xanthan Gum", "Citrus Aurantium Amara (Neroli) Flower Oil", "Sodium Benzoate",
      "Potassium Sorbate", "Citric Acid",
    ],
    claims: [
      { claim: "94% saw more even-looking tone", sampleSize: 62, durationWeeks: 8, studyType: "consumer-perception panel, self-assessment questionnaire" },
      { claim: "Visible brightening in as little as 2 weeks for 78% of participants", sampleSize: 62, durationWeeks: 2, studyType: "consumer-perception panel, self-assessment questionnaire" },
      { claim: "No increase in reported sensitivity vs. baseline over 8 weeks", sampleSize: 62, durationWeeks: 8, studyType: "dermatologist-supervised tolerability review" },
    ],
    howToUse: [
      { step: "Apply 3–4 drops to clean, dry skin before moisturiser.", timing: "AM/PM" },
      { step: "Press gently into face and neck — avoid the immediate eye area.", timing: "AM/PM" },
      { step: "Follow with The Barrier Cream, and mineral SPF every morning.", timing: "AM" },
      { step: "Introduce nightly; if new to resurfacing actives, start on alternate nights for the first two weeks.", timing: "PM" },
    ],
    patchTestNote: "Patch-test on the inner forearm for 24 hours before first facial use, as with any active serum.",
    suitsIf: ["Uneven tone or post-blemish marks", "Early fine lines", "Dull, tired-looking skin", "Combination or oily skin wanting a lightweight actives layer"],
    avoidIf: ["Currently using a prescription retinoid on the same nights (alternate nights instead)", "Broken or actively inflamed skin", "Known sensitivity to bakuchiol"],
    texture: "A weightless, fast-absorbing fluid with a faint neroli scent from the botanical oil, not added fragrance.",
    netQuantity: "30 ml e / 50 ml e",
    shelfLifeMonths: 24,
    paoMonths: 6,
    countryOfOrigin: "India",
    manufacturer: { name: brand.legalName, address: brand.registeredAddress },
    sustainability: { packaging: "Weighted glass bottle, aluminium dropper collar, FSC-certified carton", recyclable: true, refillAvailable: true },
    faqs: [
      { question: "Can I use this with vitamin C in the morning and bakuchiol seems like a retinol — is that safe?", answer: "Yes. Unlike pairing vitamin C with a true retinoid, THD ascorbate and bakuchiol are stable together and formulated in the same step deliberately, morning or night." },
      { question: "Will this replace my retinoid?", answer: "It's formulated as a gentler alternative or a rest-night option, not a direct swap if you're already tolerating a prescription retinoid well. Ask your dermatologist if you're using both." },
      { question: "Why does the serum look slightly golden, not clear?", answer: "That's the neroli oil and the oil-soluble vitamin C ester — it's expected and consistent, not oxidation. Oxidised vitamin C serums turn a distinct amber-brown; ours does not change over its shelf life when stored as directed." },
      { question: "Can I use it while pregnant or breastfeeding?", answer: "Bakuchiol has a different safety profile from retinoids, but we still recommend checking with your doctor before introducing any new active during pregnancy or while breastfeeding." },
    ],
    description:
      "The Renewal Serum is built around a discipline, not a trend: pair a stable vitamin C with a gentler retinol alternative, and let both work over weeks rather than promising results overnight. Tetrahexyldecyl ascorbate — an oil-soluble vitamin C ester — resists the oxidation that turns conventional vitamin C serums orange and inert within a month, so the 15% concentration on the label is closer to the concentration your skin actually receives at the bottom of the bottle. Bakuchiol, dosed at 1%, supports the same cell-turnover pathway as retinol without the photosensitivity that keeps retinoid users tied to night-only use. The result reads as a lightweight, fast-absorbing fluid that layers cleanly under moisturiser — formulated for the morning or the evening, and stable enough to do both.",
    status: "published",
    publishedAt: "2026-01-14",
    media: [
      { type: "packshot", src: "renewal/packshot-1", alt: "The Renewal Serum, 30ml amber-glass dropper bottle, on a bone-coloured backdrop", tone: "moss" },
      { type: "texture", src: "renewal/texture-1", alt: "Close-up of the Renewal Serum's lightweight fluid texture", tone: "clay" },
      { type: "on_skin", src: "renewal/onskin-1", alt: "The Renewal Serum applied to bare skin, tone 1 of 4", tone: "sand" },
      { type: "on_skin", src: "renewal/onskin-2", alt: "The Renewal Serum applied to bare skin, tone 2 of 4", tone: "gold" },
      { type: "lifestyle", src: "renewal/lifestyle-1", alt: "The Renewal Serum on a bathroom shelf as part of a morning routine", tone: "bone" },
    ],
    variants: [
      { id: "var_renewal_30", productId: "prod_renewal_serum", sku: "VRN-SER-030", title: "30 ml", size: "30ml", unit: "ml", price: inr(3200), stockState: "in_stock", inventory: 340, hsnCode: "33049990", weightGrams: 90 },
      { id: "var_renewal_50", productId: "prod_renewal_serum", sku: "VRN-SER-050", title: "50 ml", size: "50ml", unit: "ml", price: inr(4800), compareAtPrice: inr(5200), stockState: "low_stock", lowStockThreshold: 15, inventory: 9, hsnCode: "33049990", weightGrams: 130 },
    ],
    defaultVariantId: "var_renewal_30",
    rating: { average: 4.7, count: 312 },
    seo: { title: "The Renewal Serum — 15% Vitamin C & Bakuchiol | Vernal", description: "A stable vitamin C ester and 1% bakuchiol, formulated to even tone and soften fine lines without irritation. Full INCI, clinical substantiation and routine guidance." },
  },
  {
    id: "prod_barrier_cream",
    slug: "barrier-cream",
    title: "The Barrier Cream",
    subtitle: "Ceramide NP · colloidal oat · 48-hour barrier repair",
    brandLine: "Vernal Cream No. 02",
    category: "skincare",
    subcategory: "moisturisers",
    concerns: ["sensitivity", "barrier", "dryness"],
    skinTypes: ["dry", "sensitive", "normal", "combination"],
    routineStep: 3,
    badges: ["bestseller"],
    ingredientRefs: [
      { slug: "ceramide-np", name: "Ceramide NP", concentration: "2%", summary: "One of the lipids your skin barrier is naturally built from, replaced here at a clinically studied concentration." },
      { slug: "colloidal-oat", name: "Colloidal oat", concentration: "1%", summary: "Calms visible redness and irritation while forming a light, breathable film on the skin's surface." },
      { slug: "squalane", name: "Squalane", concentration: "5%", summary: "A lightweight, non-comedogenic emollient that mimics skin's own lipids." },
    ],
    heroIngredients: [
      { name: "Ceramide NP", slug: "ceramide-np", what: "A bio-identical lipid, structurally identical to the ceramides naturally present in skin.", does: "Rebuilds the mortar between skin cells, reducing water loss and reinforcing the barrier over repeated use.", concentration: "2%", image: "barrier/ing-ceramide" },
      { name: "Colloidal oat", slug: "colloidal-oat", what: "Finely milled Avena sativa kernel, recognised for over a century as a skin-protectant.", does: "Soothes visible redness and reactivity, particularly useful after actives like the Renewal Serum.", concentration: "1%", image: "barrier/ing-oat" },
      { name: "Squalane", slug: "squalane", what: "A saturated, shelf-stable version of squalene, plant-derived here from sugarcane.", does: "Softens and cushions without clogging pores, and helps the formula spread evenly.", concentration: "5%", image: "barrier/ing-squalane" },
    ],
    inci: [
      "Aqua", "Caprylic/Capric Triglyceride", "Glycerin", "Squalane", "Cetearyl Alcohol",
      "Ceramide NP", "Avena Sativa (Oat) Kernel Extract", "Glyceryl Stearate", "Cholesterol",
      "Phytosphingosine", "Carbomer", "Sodium Hyaluronate", "Panthenol", "Tocopherol",
      "Xanthan Gum", "Sodium Hydroxide", "Sodium Benzoate", "Potassium Sorbate",
    ],
    claims: [
      { claim: "Barrier moisture retention improved 61%", sampleSize: 48, durationWeeks: 4, studyType: "instrumental corneometry + self-assessment" },
      { claim: "89% reported less visible redness after actives use", sampleSize: 48, durationWeeks: 4, studyType: "consumer-perception panel, self-assessment questionnaire" },
      { claim: "48-hour hydration retention after single application", sampleSize: 20, durationWeeks: 1, studyType: "instrumental corneometry, single-application study" },
    ],
    howToUse: [
      { step: "Warm a pea-to-almond-sized amount between fingertips.", timing: "AM/PM" },
      { step: "Press onto face and neck as the last step of your routine, after serums.", timing: "AM/PM" },
      { step: "In dry climates or after actives, a second thin layer can be pressed on top.", timing: "PM" },
    ],
    patchTestNote: "Fragrance-free and formulated for reactive skin, but patch-test if you have a history of contact dermatitis.",
    suitsIf: ["Dry, tight, or flaking skin", "Reactive skin recovering from actives", "Compromised barrier from over-exfoliation", "Cold or dry-climate seasonal dryness"],
    avoidIf: ["Very oily, acne-prone skin that finds rich creams occlusive (patch-test first on the jaw)"],
    texture: "Rich but non-greasy, melts on contact, unscented.",
    netQuantity: "50 g e / 100 g e",
    shelfLifeMonths: 24,
    paoMonths: 12,
    countryOfOrigin: "India",
    manufacturer: { name: brand.legalName, address: brand.registeredAddress },
    sustainability: { packaging: "Recycled-glass jar, recyclable aluminium lid", recyclable: true, refillAvailable: true },
    faqs: [
      { question: "Is this non-comedogenic?", answer: "Yes — every ingredient is selected against a non-comedogenicity reference list, and the formula is tested on acne-prone panellists without reported breakouts over 4 weeks." },
      { question: "Can I use it under makeup?", answer: "Yes, it absorbs to a soft, non-tacky finish that sits well under sunscreen and complexion products. Allow 2–3 minutes before applying SPF." },
      { question: "Is it fragrance-free?", answer: "Yes, no added fragrance, essential oil, or masking fragrance — formulated for reactive and compromised-barrier skin." },
    ],
    description:
      "Barrier repair is not a single ingredient, it is a ratio: cholesterol, fatty acids, and ceramides in roughly the proportions your skin makes them naturally. The Barrier Cream is built to that ratio, anchored by ceramide NP at a clinically studied 2% and finished with colloidal oat to calm visible reactivity along the way. It is the cream we formulated for the nights after a resurfacing serum, a long-haul flight, or a season that has left your skin tight rather than comfortable — rich enough to matter, restrained enough to wear under sunscreen the next morning.",
    status: "published",
    publishedAt: "2026-01-14",
    media: [
      { type: "packshot", src: "barrier/packshot-1", alt: "The Barrier Cream, 50g frosted glass jar, on a bone-coloured backdrop", tone: "clay" },
      { type: "texture", src: "barrier/texture-1", alt: "Close-up of the Barrier Cream's rich, whipped texture", tone: "bone" },
      { type: "on_skin", src: "barrier/onskin-1", alt: "The Barrier Cream applied to bare skin, tone 1 of 4", tone: "gold" },
      { type: "on_skin", src: "barrier/onskin-2", alt: "The Barrier Cream applied to bare skin, tone 2 of 4", tone: "sand" },
      { type: "lifestyle", src: "barrier/lifestyle-1", alt: "The Barrier Cream held in hand beside a basin, evening routine", tone: "moss" },
    ],
    variants: [
      { id: "var_barrier_50", productId: "prod_barrier_cream", sku: "VRN-CRM-050", title: "50 g", size: "50g", unit: "g", price: inr(2800), stockState: "in_stock", inventory: 410, hsnCode: "33049990", weightGrams: 110 },
      { id: "var_barrier_100", productId: "prod_barrier_cream", sku: "VRN-CRM-100", title: "100 g", size: "100g", unit: "g", price: inr(4200), stockState: "in_stock", inventory: 260, hsnCode: "33049990", weightGrams: 190 },
    ],
    defaultVariantId: "var_barrier_50",
    rating: { average: 4.8, count: 274 },
    seo: { title: "The Barrier Cream — Ceramide & Oat Repair Moisturiser | Vernal", description: "A ceramide-NP moisturiser formulated to rebuild the skin barrier and calm visible reactivity. Fragrance-free, non-comedogenic, clinically studied." },
  },
  {
    id: "prod_clay_cleanser",
    slug: "clay-cleanser",
    title: "The Clay Cleanser",
    subtitle: "Kaolin clay · colloidal oat · pH-balanced cream cleanse",
    brandLine: "Vernal Cleanse No. 00",
    category: "skincare",
    subcategory: "cleansers",
    concerns: ["sensitivity", "congestion", "dullness"],
    skinTypes: ["normal", "combination", "sensitive", "oily"],
    routineStep: 1,
    ingredientRefs: [
      { slug: "kaolin-clay", name: "Kaolin clay", concentration: "3%", summary: "A gentle mineral clay that lifts surface debris without the tightness harsher clays can cause." },
      { slug: "colloidal-oat", name: "Colloidal oat", concentration: "1%", summary: "Softens the cleanse and calms the skin during rinse-off." },
    ],
    heroIngredients: [
      { name: "Kaolin clay", slug: "kaolin-clay", what: "A soft, low-absorbency mineral clay, gentler than bentonite or rhassoul.", does: "Lifts sunscreen, sebum, and surface debris without stripping the skin's own lipids.", concentration: "3%", image: "clay/ing-kaolin" },
      { name: "Colloidal oat", slug: "colloidal-oat", what: "Finely milled oat kernel suspended through the cream base.", does: "Softens the cleanse and leaves skin calm rather than squeaky-tight.", concentration: "1%", image: "clay/ing-oat" },
    ],
    inci: [
      "Aqua", "Cetearyl Alcohol", "Kaolin", "Coco-Glucoside", "Glycerin",
      "Avena Sativa (Oat) Kernel Extract", "Glyceryl Stearate", "Sodium Cocoyl Isethionate",
      "Panthenol", "Allantoin", "Xanthan Gum", "Citric Acid", "Sodium Benzoate", "Potassium Sorbate",
    ],
    claims: [
      { claim: "Did not strip or tighten skin post-cleanse, 91% agreed", sampleSize: 55, durationWeeks: 4, studyType: "dermatologist-supervised tolerability panel" },
      { claim: "pH tested within skin's natural 4.5–5.5 range on every batch", sampleSize: 0, durationWeeks: 0, studyType: "batch-release quality control, in-house lab" },
    ],
    howToUse: [
      { step: "Massage a coin-sized amount onto damp skin for 30–45 seconds.", timing: "AM/PM" },
      { step: "Rinse thoroughly with lukewarm water.", timing: "AM/PM" },
      { step: "Follow with The Renewal Serum and The Barrier Cream.", timing: "AM/PM" },
    ],
    patchTestNote: "Formulated for daily use on reactive skin; patch-test if you have a known clay or oat sensitivity.",
    suitsIf: ["Daily cleansing for normal to sensitive skin", "Removing sunscreen and light makeup", "Those who find foaming cleansers stripping"],
    avoidIf: ["Heavy, waterproof makeup — follow with a first-cleanse oil or balm before this as a second cleanse"],
    texture: "A whipped cream-to-milk texture that foams minimally, unscented.",
    netQuantity: "100 ml e / 200 ml e",
    shelfLifeMonths: 24,
    paoMonths: 12,
    countryOfOrigin: "India",
    manufacturer: { name: brand.legalName, address: brand.registeredAddress },
    sustainability: { packaging: "Recycled-glass pump bottle, recyclable aluminium pump collar", recyclable: true, refillAvailable: true },
    faqs: [
      { question: "Will this remove sunscreen fully?", answer: "It removes standard chemical and mineral sunscreen effectively on its own. For heavy, waterproof, or full-coverage makeup, we recommend a first cleanse with an oil or balm, then this as your second cleanse." },
      { question: "Is it soap-free?", answer: "Yes — it's built on gentle coco-glucoside and sodium cocoyl isethionate surfactants rather than soap, which is why it doesn't leave the tight, squeaky feeling soap-based cleansers can." },
    ],
    description:
      "Most cleansers are formulated to feel like they're working — a tight, squeaky finish that reads as 'clean' but is often just stripped. The Clay Cleanser is formulated to actually be pH-balanced to skin's natural range, so kaolin clay can lift the day's debris while colloidal oat keeps the rinse-off calm rather than reactive. It is the first, unglamorous step of the routine, and the one that decides whether the serum after it can do its job on skin that isn't already irritated.",
    status: "published",
    publishedAt: "2026-01-14",
    media: [
      { type: "packshot", src: "clay/packshot-1", alt: "The Clay Cleanser, 100ml pump bottle, on a bone-coloured backdrop", tone: "sand" },
      { type: "texture", src: "clay/texture-1", alt: "Close-up of the Clay Cleanser's whipped cream texture", tone: "clay" },
      { type: "on_skin", src: "clay/onskin-1", alt: "The Clay Cleanser lathered on damp skin, tone 1 of 4", tone: "moss" },
      { type: "lifestyle", src: "clay/lifestyle-1", alt: "The Clay Cleanser beside a basin, morning routine", tone: "bone" },
    ],
    variants: [
      { id: "var_clay_100", productId: "prod_clay_cleanser", sku: "VRN-CLN-100", title: "100 ml", size: "100ml", unit: "ml", price: inr(1600), stockState: "in_stock", inventory: 520, hsnCode: "33049990", weightGrams: 140 },
      { id: "var_clay_200", productId: "prod_clay_cleanser", sku: "VRN-CLN-200", title: "200 ml", size: "200ml", unit: "ml", price: inr(2600), stockState: "in_stock", inventory: 300, hsnCode: "33049990", weightGrams: 240 },
    ],
    defaultVariantId: "var_clay_100",
    rating: { average: 4.6, count: 198 },
    seo: { title: "The Clay Cleanser — Kaolin & Oat Cream Cleanse | Vernal", description: "A pH-balanced kaolin clay cleanser that lifts debris without stripping. Soap-free, fragrance-free, formulated for daily use." },
  },
  {
    id: "prod_mineral_spf",
    slug: "mineral-spf",
    title: "The Mineral Veil SPF 50",
    subtitle: "SPF 50 PA++++ · 100% mineral · no white cast, any depth of skin",
    brandLine: "Vernal Shield No. 04",
    category: "skincare",
    subcategory: "spf",
    concerns: ["sun protection", "pigmentation", "ageing"],
    skinTypes: ["normal", "oily", "combination", "dry", "sensitive"],
    routineStep: 4,
    badges: ["new"],
    ingredientRefs: [
      { slug: "zinc-oxide", name: "Non-nano zinc oxide", concentration: "19%", summary: "A broad-spectrum mineral UV filter, micronised for a sheer finish across skin tones without nanoparticles." },
      { slug: "niacinamide-spf", name: "Niacinamide", concentration: "3%", summary: "Supports barrier resilience under daily sun exposure." },
    ],
    heroIngredients: [
      { name: "Non-nano zinc oxide", slug: "zinc-oxide", what: "A physical, broad-spectrum UV filter at 19% concentration.", does: "Reflects and scatters UVA and UVB, formulated at a micron size that avoids nanoparticle concerns while still blending sheer.", concentration: "19%", image: "spf/ing-zinc" },
      { name: "Niacinamide", slug: "niacinamide-spf", what: "Vitamin B3, included here for daily barrier support.", does: "Helps offset the barrier stress of daily UV exposure and pairs with the tone-evening goals of the routine.", concentration: "3%", image: "spf/ing-niacinamide" },
    ],
    inci: [
      "Aqua", "Zinc Oxide (Non-nano)", "Caprylic/Capric Triglyceride", "Propanediol",
      "Niacinamide", "Cetyl Alcohol", "Glyceryl Stearate", "Polyhydroxystearic Acid",
      "Tocopherol", "Xanthan Gum", "Sodium Hydroxide", "Sodium Benzoate", "Potassium Sorbate",
    ],
    claims: [
      { claim: "No visible white cast across 20 skin tones tested", sampleSize: 20, durationWeeks: 0, studyType: "dermatologist-graded single-application trial across the Fitzpatrick I–VI range" },
      { claim: "SPF 50, PA++++ verified by independent lab testing", sampleSize: 0, durationWeeks: 0, studyType: "in-vitro and in-vivo SPF/PA testing, accredited third-party laboratory" },
      { claim: "8-hour wear without pilling under makeup, 84% agreed", sampleSize: 40, durationWeeks: 1, studyType: "consumer-perception panel, single-day wear test" },
    ],
    howToUse: [
      { step: "Apply generously as the last step of your morning routine — roughly a quarter-teaspoon for the face.", timing: "AM" },
      { step: "Reapply every 2 hours of direct sun exposure, and after swimming or heavy sweating.", timing: "AM" },
      { step: "Suitable as the final step before makeup; allow 2–3 minutes to set.", timing: "AM" },
    ],
    patchTestNote: "Formulated without chemical UV filters for sensitive and reactive skin; patch-test if you have a known zinc sensitivity.",
    suitsIf: ["Daily, non-negotiable sun protection", "Deeper skin tones seeking a mineral filter without cast", "Sensitive or post-procedure skin needing a physical filter"],
    avoidIf: ["Preference for a matte, oil-absorbing finish over a satin one — this formula finishes satin, not matte"],
    texture: "Sheer, weightless, and quick to blend, with a soft satin finish and no fragrance.",
    finish: "satin",
    wearTime: "8 hours",
    netQuantity: "50 ml e",
    shelfLifeMonths: 12,
    paoMonths: 12,
    countryOfOrigin: "India",
    manufacturer: { name: brand.legalName, address: brand.registeredAddress },
    sustainability: { packaging: "Recyclable HDPE tube, FSC-certified carton", recyclable: true, refillAvailable: false },
    faqs: [
      { question: "Will this leave a white cast on deeper skin tones?", answer: "It was formulated and tested specifically to avoid this — the claim above is based on grading across 20 tones spanning the Fitzpatrick I–VI range, not just lighter skin." },
      { question: "Is it reef-safe?", answer: "It contains no oxybenzone or octinoxate, the two filters most commonly restricted for reef safety. It is a 100% mineral (zinc oxide) formula." },
      { question: "Why does the shelf life say 12 months, shorter than the other products?", answer: "SPF actives are held to a shorter, more conservative shelf-life standard than the rest of the range to guarantee the labelled protection factor for the full period after opening." },
    ],
    description:
      "Sun protection is the one step in this routine that isn't optional, so it had to solve the actual reason people skip it: cast, weight, and pilling under makeup. The Mineral Veil is a 19% non-nano zinc oxide formula, tested for a sheer finish across the full Fitzpatrick range rather than optimised for fair skin and left to fail everywhere else. It sits last in the routine, sheer enough to wear alone and stable enough to sit under makeup for a full working day.",
    status: "published",
    publishedAt: "2026-02-02",
    media: [
      { type: "packshot", src: "spf/packshot-1", alt: "The Mineral Veil SPF 50, 50ml tube, on a bone-coloured backdrop", tone: "gold" },
      { type: "texture", src: "spf/texture-1", alt: "Close-up of the Mineral Veil's sheer, satin-finish texture", tone: "sand" },
      { type: "on_skin", src: "spf/onskin-1", alt: "The Mineral Veil blended on bare skin, tone 1 of 4, showing no visible cast", tone: "clay" },
      { type: "on_skin", src: "spf/onskin-2", alt: "The Mineral Veil blended on bare skin, tone 2 of 4, showing no visible cast", tone: "ink" },
      { type: "lifestyle", src: "spf/lifestyle-1", alt: "The Mineral Veil held up to morning light", tone: "moss" },
    ],
    variants: [
      { id: "var_spf_50", productId: "prod_mineral_spf", sku: "VRN-SPF-050", title: "50 ml", size: "50ml", unit: "ml", price: inr(1900), stockState: "in_stock", inventory: 480, hsnCode: "33049990", weightGrams: 95 },
    ],
    defaultVariantId: "var_spf_50",
    rating: { average: 4.9, count: 156 },
    seo: { title: "The Mineral Veil SPF 50 — 100% Mineral, No White Cast | Vernal", description: "A non-nano zinc oxide SPF 50 PA++++ sunscreen tested across 20 skin tones for zero visible cast. Reef-safe, fragrance-free, satin finish." },
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getVariant(product: Product, variantId: string) {
  return product.variants.find((v) => v.id === variantId) ?? product.variants[0];
}

export function findVariantById(variantId: string) {
  for (const p of products) {
    const v = p.variants.find((v) => v.id === variantId);
    if (v) return { product: p, variant: v };
  }
  return undefined;
}
