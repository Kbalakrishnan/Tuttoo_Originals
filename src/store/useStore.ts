"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Currency, PromoCode } from "@/types/store";
import { VALID_PROMO_CODES } from "@/data/products";

interface StoreState {
  currency: Currency;
  items: CartItem[];
  isCartOpen: boolean;
  promo: PromoCode | null;
  toastMessage: string | null;
  setCurrency: (currency: Currency) => void;
  toggleCurrency: () => void;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "key" | "quantity">, qty?: number, openDrawer?: boolean) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

export function buildCartKey(
  productId: string,
  color: string,
  size: string,
  editionId?: string
): string {
  return `${productId}__${color}__${size}__${editionId ?? "std"}`;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      currency: "PLN",
      items: [],
      isCartOpen: false,
      promo: null,
      toastMessage: null,

      setCurrency: (currency) => set({ currency }),

      toggleCurrency: () =>
        set((state) => ({ currency: state.currency === "PLN" ? "EUR" : "PLN" })),

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),

      addItem: (incoming, qty = 1, openDrawer = true) => {
        const key = buildCartKey(
          incoming.productId,
          incoming.color,
          incoming.size,
          incoming.editionId
        );
        set((state) => {
          const existing = state.items.find((i) => i.key === key);
          const nextItems = existing
            ? state.items.map((i) =>
                i.key === key ? { ...i, quantity: i.quantity + qty } : i
              )
            : [...state.items, { ...incoming, key, quantity: qty }];

          return {
            items: nextItems,
            isCartOpen: openDrawer ? true : state.isCartOpen,
            toastMessage: `Added ${incoming.title} (${incoming.size}) to bag`,
          };
        });
      },

      updateQuantity: (key, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.key !== key)
              : state.items.map((i) => (i.key === key ? { ...i, quantity } : i)),
        })),

      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((i) => i.key !== key),
        })),

      clearCart: () => set({ items: [], promo: null }),

      applyPromo: (rawCode) => {
        const clean = rawCode.trim().toUpperCase();
        if (!clean) {
          return { ok: false, message: "Enter a promo code (try FIRSTDROP10)." };
        }
        const match = VALID_PROMO_CODES.find((c) => c.code === clean);
        if (!match) {
          return { ok: false, message: "Code not recognized. Try FIRSTDROP10." };
        }
        set({ promo: match });
        return { ok: true, message: `${match.code} applied (${match.discountPct}% off)` };
      },

      removePromo: () => set({ promo: null }),

      showToast: (msg) => set({ toastMessage: msg }),
      clearToast: () => set({ toastMessage: null }),
    }),
    {
      name: "tuttoo-originals-store-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currency: state.currency,
        items: state.items,
        promo: state.promo,
      }),
    }
  )
);

export function computeCartTotals(items: CartItem[], promo: PromoCode | null) {
  const subtotalPLN = items.reduce((sum, item) => sum + item.pricePLN * item.quantity, 0);
  const subtotalEUR = items.reduce((sum, item) => sum + item.priceEUR * item.quantity, 0);
  const discountRate = promo ? promo.discountPct / 100 : 0;
  const discountPLN = Math.round(subtotalPLN * discountRate * 100) / 100;
  const discountEUR = Math.round(subtotalEUR * discountRate * 100) / 100;
  const afterDiscountPLN = Math.max(0, subtotalPLN - discountPLN);
  const afterDiscountEUR = Math.max(0, subtotalEUR - discountEUR);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    totalCount,
    subtotalPLN,
    subtotalEUR,
    discountPLN,
    discountEUR,
    afterDiscountPLN,
    afterDiscountEUR,
  };
}
