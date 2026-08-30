"use client";

import type { Address } from "@/lib/types";

// KNOWN LIMITATION: account data (addresses, saved cards, profile) is
// persisted to localStorage rather than the commerce engine's customer
// record. Sufficient to demonstrate the CRUD flows end-to-end in one
// browser; a real build points these at the commerce-engine customer API.
const ADDRESSES_KEY = "vernal_addresses_v1";
const PAYMENT_METHODS_KEY = "vernal_payment_methods_v1";
const PROFILE_KEY = "vernal_profile_v1";

export type SavedPaymentMethod = {
  id: string;
  brand: "Visa" | "Mastercard" | "RuPay";
  last4: string;
  expiry: string;
  isDefault: boolean;
};

export type Profile = {
  name?: string;
  birthday?: string;
  commsPrefs: { emailMarketing: boolean; sms: boolean; whatsapp: boolean; push: boolean };
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getAddresses(): Address[] {
  return read<Address[]>(ADDRESSES_KEY, []);
}

export function saveAddress(address: Address) {
  const addresses = getAddresses();
  const existingIndex = addresses.findIndex((a) => a.id === address.id);
  const next = existingIndex >= 0 ? addresses.map((a, i) => (i === existingIndex ? address : a)) : [...addresses, address].slice(0, 10);
  write(ADDRESSES_KEY, next);
  return next;
}

export function deleteAddress(id: string) {
  const next = getAddresses().filter((a) => a.id !== id);
  write(ADDRESSES_KEY, next);
  return next;
}

const DEMO_CARDS: SavedPaymentMethod[] = [{ id: "pm_demo", brand: "Visa", last4: "4242", expiry: "12/28", isDefault: true }];

export function getPaymentMethods(): SavedPaymentMethod[] {
  return read<SavedPaymentMethod[]>(PAYMENT_METHODS_KEY, DEMO_CARDS);
}

export function deletePaymentMethod(id: string) {
  const next = getPaymentMethods().filter((c) => c.id !== id);
  write(PAYMENT_METHODS_KEY, next);
  return next;
}

export function setDefaultPaymentMethod(id: string) {
  const next = getPaymentMethods().map((c) => ({ ...c, isDefault: c.id === id }));
  write(PAYMENT_METHODS_KEY, next);
  return next;
}

export function getProfile(): Profile {
  return read<Profile>(PROFILE_KEY, { commsPrefs: { emailMarketing: true, sms: true, whatsapp: false, push: false } });
}

export function saveProfile(profile: Profile) {
  write(PROFILE_KEY, profile);
}
