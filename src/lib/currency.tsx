"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { currencies } from "@/lib/data/site-settings";
import type { CurrencyCode, Money } from "@/lib/types";

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  format: (money: Money) => string;
  convert: (money: Money) => number;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);
const STORAGE_KEY = "vernal_currency";

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("INR");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
    if (saved && currencies.some((c) => c.code === saved)) setCurrencyState(saved);
  }, []);

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    window.localStorage.setItem(STORAGE_KEY, c);
  };

  const value = useMemo<CurrencyContextValue>(() => {
    const meta = currencies.find((c) => c.code === currency) ?? currencies[0];

    const convert = (money: Money) => {
      // Canonical prices are always stored in INR minor units; this applies
      // a static display-only conversion rate. Swap for a live FX feed
      // before launch — see lib/data/site-settings.ts.
      const inINRMinor = money.currency === "INR" ? money.amount : money.amount / (currencies.find((c) => c.code === money.currency)?.rateFromINR ?? 1);
      return Math.round(inINRMinor * meta.rateFromINR);
    };

    const format = (money: Money) => {
      const converted = convert(money) / 100;
      return new Intl.NumberFormat("en", {
        style: "currency",
        currency: meta.code,
        currencyDisplay: meta.code === "INR" ? "symbol" : "narrowSymbol",
        maximumFractionDigits: converted % 1 === 0 ? 0 : 2,
      }).format(converted);
    };

    return { currency, setCurrency, format, convert };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
