"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { findVariantById } from "@/lib/data/products";
import type { CartGiftOptions, CartLine, Money } from "@/lib/types";
import { track } from "@/lib/analytics";

const STORAGE_KEY = "vernal_cart_v1";
export const FREE_SHIPPING_THRESHOLD_INR_MINOR = 350000; // ₹3,500

type PromoState = { code: string; percentOff: number } | null;

type CartState = {
  lines: CartLine[];
  giftOptions: CartGiftOptions;
  promo: PromoState;
};

type CartContextValue = {
  lines: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addLine: (variantId: string, productSlug: string, quantity: number, source: "pdp" | "plp" | "quickadd" | "upsell") => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  giftOptions: CartGiftOptions;
  setGiftOptions: (g: Partial<CartGiftOptions>) => void;
  promo: PromoState;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;
  itemCount: number;
  subtotal: Money;
  discountTotal: Money;
  freeShippingRemaining: number;
  lineIssues: { lineId: string; reason: string }[];
};

const CartContext = createContext<CartContextValue | null>(null);

const KNOWN_PROMOS: Record<string, number> = {
  WELCOME10: 10,
  VERNAL15: 15,
};

function readStorage(): CartState {
  if (typeof window === "undefined") return { lines: [], giftOptions: { isGift: false, wrap: false, hidePrices: false }, promo: null };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { lines: [], giftOptions: { isGift: false, wrap: false, hidePrices: false }, promo: null };
    return JSON.parse(raw) as CartState;
  } catch {
    return { lines: [], giftOptions: { isGift: false, wrap: false, hidePrices: false }, promo: null };
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CartState>({ lines: [], giftOptions: { isGift: false, wrap: false, hidePrices: false }, promo: null });
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const addLine = useCallback<CartContextValue["addLine"]>((variantId, productSlug, quantity, source) => {
    const found = findVariantById(variantId);
    setState((prev) => {
      const existing = prev.lines.find((l) => l.variantId === variantId);
      let lines: CartLine[];
      if (existing) {
        const cappedQty = found ? Math.min(existing.quantity + quantity, found.variant.inventory) : existing.quantity + quantity;
        lines = prev.lines.map((l) => (l.id === existing.id ? { ...l, quantity: cappedQty } : l));
      } else {
        lines = [...prev.lines, { id: crypto.randomUUID(), variantId, productSlug, quantity }];
      }
      return { ...prev, lines };
    });
    setIsOpen(true);
    if (found) {
      track("add_to_cart", {
        item: found.variant.sku,
        quantity,
        value: found.variant.price.amount * quantity,
        currency: found.variant.price.currency,
        source,
      });
    }
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    setState((prev) => ({
      ...prev,
      lines: quantity <= 0 ? prev.lines.filter((l) => l.id !== lineId) : prev.lines.map((l) => (l.id === lineId ? { ...l, quantity } : l)),
    }));
  }, []);

  const removeLine = useCallback((lineId: string) => {
    setState((prev) => {
      const line = prev.lines.find((l) => l.id === lineId);
      if (line) {
        const found = findVariantById(line.variantId);
        if (found) {
          track("remove_from_cart", { item: found.variant.sku, quantity: line.quantity, value: found.variant.price.amount * line.quantity, currency: found.variant.price.currency });
        }
      }
      return { ...prev, lines: prev.lines.filter((l) => l.id !== lineId) };
    });
  }, []);

  const setGiftOptions = useCallback((g: Partial<CartGiftOptions>) => {
    setState((prev) => ({ ...prev, giftOptions: { ...prev.giftOptions, ...g } }));
  }, []);

  const applyPromo = useCallback((code: string): { ok: boolean; message: string } => {
    const normalized = code.trim().toUpperCase();
    const percentOff = KNOWN_PROMOS[normalized];
    if (!percentOff) {
      track("promo_failed", { code: normalized, reason: "not_found" });
      return { ok: false, message: "That code isn't valid or has expired." };
    }
    setState((prev) => ({ ...prev, promo: { code: normalized, percentOff } }));
    track("promo_applied", { code: normalized });
    return { ok: true, message: `${normalized} applied — ${percentOff}% off your order.` };
  }, []);

  const removePromo = useCallback(() => setState((prev) => ({ ...prev, promo: null })), []);

  const derived = useMemo(() => {
    let subtotalAmount = 0;
    let currency: Money["currency"] = "INR";
    const lineIssues: { lineId: string; reason: string }[] = [];

    for (const line of state.lines) {
      const found = findVariantById(line.variantId);
      if (!found) continue;
      currency = found.variant.price.currency;
      if (found.variant.stockState === "out_of_stock") {
        lineIssues.push({ lineId: line.id, reason: "This item has just sold out." });
        continue;
      }
      subtotalAmount += found.variant.price.amount * line.quantity;
    }

    const discountAmount = state.promo ? Math.round((subtotalAmount * state.promo.percentOff) / 100) : 0;
    const itemCount = state.lines.reduce((sum, l) => sum + l.quantity, 0);
    const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD_INR_MINOR - subtotalAmount);

    return {
      subtotal: { amount: subtotalAmount, currency },
      discountTotal: { amount: discountAmount, currency },
      itemCount,
      freeShippingRemaining,
      lineIssues,
    };
  }, [state.lines, state.promo]);

  const value: CartContextValue = {
    lines: state.lines,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addLine,
    updateQuantity,
    removeLine,
    giftOptions: state.giftOptions,
    setGiftOptions,
    promo: state.promo,
    applyPromo,
    removePromo,
    ...derived,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
