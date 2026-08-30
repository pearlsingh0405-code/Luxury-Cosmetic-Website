"use client";

import type { Order } from "@/lib/types";

// KNOWN LIMITATION: orders are persisted to localStorage rather than a real
// order-management backend. This is enough to demonstrate the confirmation
// page, account order history, invoices, and reorder flows end-to-end for
// one browser/session — a real build points this at the OMS/commerce engine
// (BRD Section 22.1) instead. See README "What's mocked".
const ORDERS_KEY = "vernal_orders_v1";

export function saveOrder(order: Order) {
  const orders = getOrders();
  window.localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...orders]));
}

export function getOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

export function getOrder(orderId: string): Order | undefined {
  return getOrders().find((o) => o.id === orderId);
}

export function updateOrderStatus(orderId: string, status: Order["status"]) {
  const orders = getOrders().map((o) => (o.id === orderId ? { ...o, status } : o));
  window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function generateOrderNumber() {
  const n = Math.floor(10000 + Math.random() * 90000);
  return `VRN-${n}`;
}
