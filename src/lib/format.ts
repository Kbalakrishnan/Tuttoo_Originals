import type { Currency } from "@/types/store";
import { FREE_SHIPPING_THRESHOLD } from "@/data/products";

export function formatPrice(amountPLN: number, amountEUR: number, currency: Currency): string {
  if (currency === "PLN") {
    const formatted = Number.isInteger(amountPLN)
      ? amountPLN.toString()
      : amountPLN.toFixed(2).replace(".", ",");
    return `${formatted} zł`;
  }
  return `€${amountEUR.toFixed(2)}`;
}

export function formatRawCurrency(amount: number, currency: Currency): string {
  if (currency === "PLN") {
    const formatted = Number.isInteger(amount)
      ? amount.toString()
      : amount.toFixed(2).replace(".", ",");
    return `${formatted} zł`;
  }
  return `€${amount.toFixed(2)}`;
}

export function getFreeShippingStatus(subtotalPLN: number, subtotalEUR: number, currency: Currency) {
  const threshold = FREE_SHIPPING_THRESHOLD[currency];
  const current = currency === "PLN" ? subtotalPLN : subtotalEUR;
  const remaining = Math.max(0, threshold - current);
  const progress = Math.min(100, (current / threshold) * 100);
  return {
    unlocked: current >= threshold,
    remaining,
    progress,
    threshold,
  };
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
