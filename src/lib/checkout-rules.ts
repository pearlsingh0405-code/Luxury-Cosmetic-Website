// FR-PAY-06 COD controls — demo rules operating on the mock catalogue.
export const COD_CEILING_INR_MINOR = 800000; // ₹8,000
export const COD_TOKEN_AMOUNT_INR_MINOR = 9900; // ₹99 part-payment held online before COD confirms
const COD_INELIGIBLE_PINCODE_PREFIXES = ["19"]; // demo subset

export function isCodEligible(pincode: string, cartTotalMinor: number) {
  if (cartTotalMinor > COD_CEILING_INR_MINOR) return { eligible: false, reason: `COD is available up to ₹${COD_CEILING_INR_MINOR / 100} — this order is above that threshold.` };
  if (COD_INELIGIBLE_PINCODE_PREFIXES.includes(pincode.slice(0, 2))) return { eligible: false, reason: "COD isn't available for this pincode." };
  if (pincode.length !== 6) return { eligible: false, reason: "Enter a valid pincode to check COD eligibility." };
  return { eligible: true, reason: "" };
}

export const SHIPPING_METHODS = [
  { id: "standard", label: "Standard", eta: "2–4 business days", price: 0 },
  { id: "express", label: "Express", eta: "Next business day", price: 19900 },
] as const;

export const TAX_RATE = 0.18;
