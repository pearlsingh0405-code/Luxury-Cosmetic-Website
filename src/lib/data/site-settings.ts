// Canonical brand + legal entity data — single source referenced by the
// footer, invoices, and legal pages so it never drifts between surfaces.
// FR-NAV-05 / FR-LEG-01 / FR-ORD-04: every field below marked TODO must be
// supplied by the client's legal/ops team before launch; these are
// placeholders that make the required fields visible, not real filings.

export const brand = {
  name: "Vernal",
  legalName: "Vernal Wellness Private Limited", // TODO: confirm registered legal name
  tagline: "Nature. Science. Discipline.",
  descriptor:
    "A skincare discipline built on measured formulation and unhurried ritual — not a beauty aisle.",
  supportEmail: "care@vernal.example",
  supportPhone: "+91 11 4567 8900",
  whatsapp: "+91 98765 43210",
  registeredAddress: "4th Floor, Okhla Industrial Estate, New Delhi, Delhi 110020, India", // TODO
  gstin: "07AAAAA0000A1Z5", // TODO: placeholder, not a real GSTIN
  cin: "U15499DL2023PTC000000", // TODO: placeholder
  grievanceOfficer: {
    name: "Ananya Kapoor", // TODO
    designation: "Grievance Officer",
    email: "grievance@vernal.example",
    phone: "+91 11 4567 8901",
    ackSlaHours: 48,
    resolutionSlaDays: 30,
  },
  dpo: {
    name: "Rahul Mehta", // TODO
    email: "privacy@vernal.example",
  },
  social: {
    instagram: "https://instagram.com/vernal",
    pinterest: "https://pinterest.com/vernal",
  },
} as const;

export const currencies: { code: "INR" | "USD" | "EUR" | "GBP" | "AED"; symbol: string; label: string; rateFromINR: number }[] = [
  { code: "INR", symbol: "₹", label: "India · ₹ INR", rateFromINR: 1 },
  { code: "USD", symbol: "$", label: "United States · $ USD", rateFromINR: 1 / 84 },
  { code: "EUR", symbol: "€", label: "European Union · € EUR", rateFromINR: 1 / 91 },
  { code: "GBP", symbol: "£", label: "United Kingdom · £ GBP", rateFromINR: 1 / 107 },
  { code: "AED", symbol: "AED", label: "UAE · AED", rateFromINR: 1 / 22.9 },
];

export const announcement = {
  messages: [
    { text: "Complimentary miniature with every order over ₹3,500", href: "/shop" },
    { text: "COD available — pay a token amount online, the rest on delivery", href: "/help/payments" },
    { text: "Free, no-questions returns within 30 days", href: "/legal/returns-refunds" },
  ],
  dismissForDays: 7,
};

export const footerLinks = {
  shop: [
    { label: "All products", href: "/shop" },
    { label: "Skincare", href: "/shop/skincare" },
    { label: "Bestsellers", href: "/collections/bestsellers" },
    { label: "Gifting", href: "/gifting" },
    { label: "Gift cards", href: "/gift-cards" },
  ],
  help: [
    { label: "Shipping", href: "/help/shipping" },
    { label: "Returns", href: "/help/returns" },
    { label: "Payments", href: "/help/payments" },
    { label: "Track an order", href: "/track" },
    { label: "Contact us", href: "/contact" },
  ],
  brand: [
    { label: "Our story", href: "/about" },
    { label: "Ingredient policy", href: "/about/ingredients-policy" },
    { label: "Sustainability", href: "/about/sustainability" },
    { label: "Journal", href: "/journal" },
  ],
  legal: [
    { label: "Terms of service", href: "/legal/terms" },
    { label: "Privacy policy", href: "/legal/privacy" },
    { label: "Cookie policy", href: "/legal/cookies" },
    { label: "Shipping policy", href: "/legal/shipping" },
    { label: "Returns & refunds", href: "/legal/returns-refunds" },
    { label: "Cancellation policy", href: "/legal/cancellation" },
    { label: "Accessibility statement", href: "/accessibility" },
  ],
};
