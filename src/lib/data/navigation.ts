export type MegaMenuColumn = {
  heading: string;
  links: { label: string; href: string }[];
};

export type MegaMenuItem = {
  label: string;
  href: string;
  columns?: MegaMenuColumn[];
  featured?: { title: string; subtitle: string; href: string; tone: "moss" | "clay" | "gold" };
};

export const primaryNav: MegaMenuItem[] = [
  {
    label: "Shop all",
    href: "/shop",
    columns: [
      {
        heading: "Category",
        links: [
          { label: "All skincare", href: "/shop/skincare" },
          { label: "Cleansers", href: "/shop/skincare/cleansers" },
          { label: "Serums", href: "/shop/skincare/serums" },
          { label: "Moisturisers", href: "/shop/skincare/moisturisers" },
          { label: "SPF", href: "/shop/skincare/spf" },
        ],
      },
      {
        heading: "By concern",
        links: [
          { label: "Pigmentation", href: "/concerns/pigmentation" },
          { label: "Barrier & sensitivity", href: "/concerns/sensitivity" },
          { label: "Ageing", href: "/concerns/ageing" },
          { label: "Sun protection", href: "/concerns/sun-protection" },
        ],
      },
      {
        heading: "Shop by need",
        links: [
          { label: "Bestsellers", href: "/collections/bestsellers" },
          { label: "New arrivals", href: "/collections/new" },
          { label: "The full routine", href: "/collections/the-full-routine" },
          { label: "Gifting", href: "/gifting" },
        ],
      },
    ],
    featured: { title: "The full routine", subtitle: "Four steps, one discipline.", href: "/collections/the-full-routine", tone: "moss" },
  },
  { label: "Routines", href: "/routines/morning-repair" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Journal", href: "/journal" },
  { label: "Our story", href: "/about" },
];

export const helpTopics = [
  { slug: "shipping", title: "Shipping" },
  { slug: "returns", title: "Returns & exchanges" },
  { slug: "payments", title: "Payments & COD" },
  { slug: "product-faqs", title: "Product FAQs" },
  { slug: "account", title: "Account & orders" },
];
