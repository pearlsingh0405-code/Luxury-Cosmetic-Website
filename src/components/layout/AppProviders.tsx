"use client";

import { CurrencyProvider } from "@/lib/currency";
import { AuthProvider } from "@/lib/auth-store";
import { CartProvider } from "@/lib/cart-store";
import { ToastProvider } from "@/lib/toast";
import { MiniCartDrawer } from "@/components/cart/MiniCartDrawer";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <CurrencyProvider>
      <AuthProvider>
        <CartProvider>
          <ToastProvider>
            {children}
            <MiniCartDrawer />
          </ToastProvider>
        </CartProvider>
      </AuthProvider>
    </CurrencyProvider>
  );
}
