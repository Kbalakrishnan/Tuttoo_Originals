"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Lock, Package, ShieldCheck, Truck } from "lucide-react";
import { SHOPIFY_MARKETS, type ShopifyMarketCountryCode } from "@/data/markets";
import { useHydrated } from "@/lib/useHydrated";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/store/useStore";

interface CheckoutResponse {
  checkoutUrl?: string;
  error?: string;
}

export function ShopifyCheckoutPage({
  shopifyConfigured,
}: {
  shopifyConfigured: boolean;
}) {
  const hydrated = useHydrated();
  const items = useStore((state) => state.items);
  const currency = useStore((state) => state.currency);
  const promo = useStore((state) => state.promo);
  const [countryCode, setCountryCode] = useState<ShopifyMarketCountryCode>("PL");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function continueToShopifyCheckout() {
    setErrorMessage("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          countryCode,
          discountCode: promo?.code,
          items: items.map((item) => ({
            slug: item.slug,
            color: item.color,
            size: item.size,
            editionId: item.editionId,
            quantity: item.quantity,
          })),
        }),
      });
      const data = (await response.json()) as CheckoutResponse;
      if (!response.ok || !data.checkoutUrl) {
        throw new Error(data.error ?? "Shopify checkout could not be created.");
      }
      window.location.assign(data.checkoutUrl);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Shopify checkout could not be created."
      );
      setSubmitting(false);
    }
  }

  if (!hydrated) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center text-muted text-sm">
        Loading your bag...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <Package className="w-12 h-12 text-muted mx-auto" />
        <h1 className="font-display text-3xl uppercase font-bold">Your bag is empty</h1>
        <p className="text-sm text-muted">Find your fan edit and add a piece to your bag.</p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 bg-charcoal text-cream px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-rust transition-colors"
        >
          Explore the shop <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted hover:text-ink mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Continue shopping
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <section className="lg:col-span-7 space-y-7">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust">
              Secure Shopify checkout
            </p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-ink">
              Your order
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              Choose your delivery country. Shopify will confirm available shipping,
              market pricing, taxes, discounts, and payment methods before you pay.
            </p>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="market-country"
              className="block text-xs font-bold uppercase tracking-[0.12em] text-ink"
            >
              Ship to
            </label>
            <select
              id="market-country"
              value={countryCode}
              onChange={(event) => {
                const market = SHOPIFY_MARKETS.find(
                  (option) => option.code === event.target.value
                );
                if (market) setCountryCode(market.code);
              }}
              className="w-full max-w-md bg-white border border-border-soft px-3.5 py-3 text-sm focus:outline-none focus:border-charcoal"
            >
              <optgroup label="European Union">
                {SHOPIFY_MARKETS.filter((market) => market.code !== "GB").map((market) => (
                  <option key={market.code} value={market.code}>
                    {market.name}
                    {market.code === "PL" ? " · PLN" : " · Shopify market currency"}
                  </option>
                ))}
              </optgroup>
              <optgroup label="United Kingdom">
                <option value="GB">United Kingdom · GBP at Shopify checkout</option>
              </optgroup>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="border border-border-soft bg-white p-4">
              <Truck className="h-5 w-5 text-rust" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-ink">
                Poland, EU &amp; UK
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Delivery methods and rates are set by your destination market in Shopify.
              </p>
            </div>
            <div className="border border-border-soft bg-white p-4">
              <ShieldCheck className="h-5 w-5 text-rust" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-ink">
                Market pricing
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Shopify uses the currency configured for the selected market; UK prices
                appear in GBP when your United Kingdom market is enabled.
              </p>
            </div>
            <div className="border border-border-soft bg-white p-4">
              <Lock className="h-5 w-5 text-rust" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-ink">
                Secure payment
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Customer details and payment are entered directly with Shopify.
              </p>
            </div>
          </div>

          {countryCode === "GB" && (
            <p className="border-l-2 border-gold bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
              UK import VAT and any duties depend on your Shopify Markets and delivery
              configuration. Check the final Shopify checkout total before paying.
            </p>
          )}

          {!shopifyConfigured && (
            <p className="border border-gold/50 bg-gold/10 px-4 py-3 text-xs leading-relaxed text-ink">
              Shopify is not connected yet. Add your store domain and Storefront API
              access token to the server environment before accepting orders.
            </p>
          )}

          {errorMessage && (
            <p
              role="alert"
              className="border border-rust/30 bg-rust/10 px-4 py-3 text-sm text-rust"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="button"
            onClick={continueToShopifyCheckout}
            disabled={submitting || !shopifyConfigured}
            className="inline-flex w-full max-w-md items-center justify-center gap-2 bg-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-charcoal hover:text-cream disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? "Connecting to Shopify..."
              : shopifyConfigured
                ? "Continue to secure checkout"
                : "Shopify setup required"}
            {!submitting && shopifyConfigured && <ArrowRight className="h-4 w-4" />}
          </button>

          <p className="max-w-md text-[11px] leading-relaxed text-muted">
            You’ll review the final order total and accept the{" "}
            <Link href="/legal/terms" className="underline">Terms of Service</Link>{" "}
            and <Link href="/legal/privacy" className="underline">Privacy Policy</Link>{" "}
            on the secure Shopify checkout.
          </p>
        </section>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 space-y-5 border border-border-soft bg-surface p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
                In your bag
              </h2>
              <span className="text-xs text-muted">{items.length} lines</span>
            </div>

            <div className="max-h-[420px] space-y-4 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.key} className="flex gap-3 border-b border-border-soft pb-4">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden border border-border-soft bg-white">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug text-ink">{item.title}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      {item.color} · Size {item.size} · Qty {item.quantity}
                      {item.editionLabel ? ` · ${item.editionLabel}` : ""}
                    </p>
                    <p className="mt-2 text-xs font-bold text-ink">
                      {countryCode === "GB"
                        ? "GBP total shown in Shopify checkout"
                        : formatPrice(
                            item.pricePLN * item.quantity,
                            item.priceEUR * item.quantity,
                            currency
                          )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs leading-relaxed text-muted">
              {promo
                ? `Discount code ${promo.code} will be checked by Shopify. `
                : ""}
              Shipping, taxes, and the payable total are calculated by Shopify for your
              selected destination.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
