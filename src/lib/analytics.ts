// Tracking plan implementation — FR-ANL-01.
// A thin, typed wrapper over window.dataLayer so every event in the plan is
// called through one typed surface instead of ad-hoc push() calls scattered
// through components. Swap the push() implementation for GA4 + Meta CAPI
// server-side dispatch (FR-ANL-02) without touching call sites.

type EventMap = {
  page_view: { path: string; page_type: string; template: string };
  view_item_list: { list_id: string; list_name: string; items: string[] };
  select_item: { list_id: string; item: string };
  view_item: { item_id: string; name: string; variant: string; price: number; category: string; availability: string };
  select_variant: { item_id: string; variant_type: string; variant_value: string };
  add_to_cart: { item: string; quantity: number; value: number; currency: string; source: "pdp" | "plp" | "quickadd" | "upsell" };
  remove_from_cart: { item: string; quantity: number; value: number; currency: string };
  view_cart: { items: string[]; value: number };
  begin_checkout: { items: string[]; value: number; coupon?: string };
  add_shipping_info: { shipping_tier: string; value: number };
  add_payment_info: { payment_type: string; value: number };
  purchase: { transaction_id: string; value: number; tax: number; shipping: number; coupon?: string; items: string[]; payment_type: string; new_vs_returning: "new" | "returning" };
  sign_up: { method: string };
  login: { method: string };
  search: { query: string; results_count: number };
  zero_results: { query: string };
  filter_applied: { filter_type: string; value: string; results_count: number };
  newsletter_signup: { source: string };
  quiz_started: Record<string, never>;
  quiz_completed: { answers_summary: string; recommended_skus: string[] };
  review_submitted: { item_id: string; rating: number };
  back_in_stock_subscribed: { item_id: string; variant: string };
  promo_applied: { code: string };
  promo_failed: { code: string; reason: string };
  checkout_error: { step: string; error_code: string; error_message: string };
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track<K extends keyof EventMap>(event: K, properties: EventMap[K]) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...properties });
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", event, properties);
  }
}
