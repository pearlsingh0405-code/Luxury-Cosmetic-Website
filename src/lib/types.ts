// Core commerce & content data model — mirrors BRD Section 22.3.
// Commerce-engine-agnostic on purpose: swap the mock adapters in lib/commerce
// for a real Shopify/Medusa client without touching UI code (see lib/commerce/README.md).

export type Money = {
  /** integer minor units (paise) in the given currency */
  amount: number;
  currency: CurrencyCode;
};

export type CurrencyCode = "INR" | "USD" | "EUR" | "GBP" | "AED";

export type Undertone = "warm" | "cool" | "neutral" | "olive";

export type StockState = "in_stock" | "low_stock" | "out_of_stock" | "preorder";

export type Variant = {
  id: string;
  productId: string;
  sku: string;
  title: string;
  size: string;
  unit: "ml" | "g" | "count";
  shadeName?: string;
  shadeHex?: string;
  undertone?: Undertone;
  price: Money;
  compareAtPrice?: Money;
  stockState: StockState;
  lowStockThreshold?: number;
  inventory: number;
  restockDate?: string;
  hsnCode: string;
  weightGrams: number;
};

export type IngredientRef = {
  slug: string;
  name: string;
  concentration?: string;
  heroImage?: string;
  summary: string;
};

export type ClaimSubstantiation = {
  claim: string;
  sampleSize: number;
  durationWeeks: number;
  studyType: string;
};

export type ProductAsset = {
  type: "packshot" | "texture" | "on_skin" | "lifestyle" | "spin" | "ingredient_closeup";
  src: string;
  alt: string;
  tone?: string;
};

export type Review = {
  id: string;
  productId: string;
  customerName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  verifiedPurchase: boolean;
  skinType?: string;
  skinTone?: string;
  ageRange?: string;
  helpfulCount: number;
  createdAt: string;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  brandLine: string;
  category: string;
  subcategory?: string;
  concerns: string[];
  skinTypes: string[];
  ingredientRefs: IngredientRef[];
  inci: string[];
  heroIngredients: { name: string; slug: string; what: string; does: string; concentration?: string; image: string }[];
  claims: ClaimSubstantiation[];
  howToUse: { step: string; timing: "AM" | "PM" | "AM/PM" }[];
  patchTestNote: string;
  suitsIf: string[];
  avoidIf: string[];
  texture: string;
  finish?: string;
  coverage?: string;
  wearTime?: string;
  netQuantity: string;
  shelfLifeMonths: number;
  paoMonths: number;
  countryOfOrigin: string;
  manufacturer: { name: string; address: string };
  sustainability: { packaging: string; recyclable: boolean; refillAvailable: boolean };
  faqs: { question: string; answer: string }[];
  description: string;
  status: "draft" | "published";
  publishedAt: string;
  media: ProductAsset[];
  variants: Variant[];
  defaultVariantId: string;
  rating: { average: number; count: number };
  seo: { title: string; description: string };
  badges?: ("new" | "bestseller" | "limited")[];
  routineStep?: number;
};

export type Collection = {
  id: string;
  slug: string;
  title: string;
  description: string;
  heroImage: string;
  seo: { title: string; description: string };
  productIds: string[];
};

export type Article = {
  slug: string;
  title: string;
  dek: string;
  author: string;
  publishedAt: string;
  readingMinutes: number;
  heroImage: string;
  body: { heading?: string; paragraphs: string[]; productSlugs?: string[] }[];
  relatedProductSlugs: string[];
  tags: string[];
};

export type Concern = {
  slug: string;
  title: string;
  intro: string;
  heroImage: string;
  productSlugs: string[];
  relatedIngredientSlugs: string[];
};

export type IngredientEntry = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  whatItIs: string;
  whatItDoes: string;
  goodToKnow: string[];
  productSlugs: string[];
};

export type Address = {
  id: string;
  name: string;
  phone: string;
  line1: string;
  line2?: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefaultShipping?: boolean;
  isDefaultBilling?: boolean;
};

export type CartLine = {
  id: string;
  variantId: string;
  productSlug: string;
  quantity: number;
};

export type CartGiftOptions = {
  isGift: boolean;
  wrap: boolean;
  note?: string;
  hidePrices: boolean;
};

export type Order = {
  id: string;
  orderNumber: string;
  email: string;
  phone: string;
  lines: (CartLine & { title: string; variantTitle: string; unitPrice: Money; image: string })[];
  shippingAddress: Address;
  billingAddress: Address;
  shippingMethod: string;
  subtotal: Money;
  discountTotal: Money;
  shippingTotal: Money;
  taxTotal: Money;
  grandTotal: Money;
  paymentMethod: "card" | "upi" | "cod" | "netbanking" | "wallet";
  paymentStatus: "paid" | "partial" | "pending" | "failed";
  codAdvancePaid?: Money;
  status:
    | "pending_payment"
    | "confirmed"
    | "processing"
    | "packed"
    | "shipped"
    | "out_for_delivery"
    | "delivered"
    | "cancelled"
    | "on_hold_review";
  placedAt: string;
  giftOptions: CartGiftOptions;
  currency: CurrencyCode;
};
