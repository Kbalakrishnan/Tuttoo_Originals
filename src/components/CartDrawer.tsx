"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, Tag, ArrowRight } from "lucide-react";
import { useStore, computeCartTotals } from "@/store/useStore";
import { FREE_SHIPPING_THRESHOLD } from "@/data/products";
import { useHydrated } from "@/lib/useHydrated";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const hydrated = useHydrated();
  const isCartOpen = useStore((s) => s.isCartOpen);
  const closeCart = useStore((s) => s.closeCart);
  const items = useStore((s) => s.items);
  const currency = useStore((s) => s.currency);
  const promo = useStore((s) => s.promo);
  const updateQuantity = useStore((s) => s.updateQuantity);
  const removeItem = useStore((s) => s.removeItem);
  const applyPromo = useStore((s) => s.applyPromo);
  const removePromo = useStore((s) => s.removePromo);

  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isCartOpen, closeCart]);

  if (!hydrated) return null;

  const totals = computeCartTotals(items, promo);
  const threshold = FREE_SHIPPING_THRESHOLD[currency];
  const currentSubtotal = currency === "PLN" ? totals.afterDiscountPLN : totals.afterDiscountEUR;
  const remainingForFreeShipping = Math.max(0, threshold - currentSubtotal);
  const freeShippingProgress = Math.min(100, Math.round((currentSubtotal / threshold) * 100));
  function handleApplyPromo(e: React.FormEvent) {
    e.preventDefault();
    const res = applyPromo(promoInput);
    setPromoMsg({ ok: res.ok, text: res.message });
    if (res.ok) setPromoInput("");
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-cream text-ink flex flex-col shadow-2xl border-l border-border-soft"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
          >
            {/* Header */}
            <div className="px-5 h-16 border-b border-border-soft flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-ink" />
                <h2 className="font-display text-xl uppercase tracking-wider font-bold">
                  Your Bag ({totals.totalCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="p-2 -mr-2 text-muted hover:text-ink transition-colors"
                aria-label="Close shopping bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free-shipping progress & checkout note */}
            <div className="px-5 py-3.5 bg-surface border-b border-border-soft space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs font-medium">
                <span className="inline-flex items-center gap-2 text-ink">
                  <Truck className="w-4 h-4 text-rust shrink-0" />
                  {remainingForFreeShipping === 0 && items.length > 0 ? (
                    <strong className="text-ink">Free Poland / EU shipping unlocked</strong>
                  ) : (
                    <span>
                      Add{" "}
                      <strong className="text-ink">
                        {formatPrice(remainingForFreeShipping, remainingForFreeShipping, currency)}
                      </strong>{" "}
                      for free shipping
                    </span>
                  )}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted tabular-nums">
                  {freeShippingProgress}%
                </span>
              </div>
              <div className="h-1.5 w-full bg-border-soft rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold transition-all duration-300"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
              <p className="text-[11px] text-muted">
                Final shipping, taxes, and any UK import charges are confirmed in Shopify checkout.
              </p>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7 text-muted" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-xl uppercase tracking-wide">
                      Your bag is empty
                    </p>
                    <p className="text-sm text-muted max-w-xs">
                      Explore cinema-culture tees and matte ceramic mugs from Poland.
                    </p>
                  </div>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="inline-flex items-center gap-2 bg-charcoal text-cream px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-rust transition-colors"
                  >
                    Shop the collection <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3.5 pb-4 border-b border-border-soft/70 last:border-b-0"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="relative w-20 h-24 bg-surface rounded-sm overflow-hidden shrink-0 border border-border-soft"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeCart}
                            className="text-sm font-semibold leading-snug text-ink hover:text-rust line-clamp-2"
                          >
                            {item.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            className="text-muted hover:text-rust p-0.5 shrink-0"
                            aria-label={`Remove ${item.title}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-[11px] text-muted mt-1 flex items-center gap-1.5 flex-wrap">
                          <span className="uppercase font-semibold tracking-wider text-ink/75">
                            {item.language}
                          </span>
                          <span>•</span>
                          <span>{item.color}</span>
                          <span>•</span>
                          <span>Size {item.size}</span>
                          {item.editionLabel && (
                            <>
                              <span>•</span>
                              <span>{item.editionLabel}</span>
                            </>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-border-soft rounded-sm bg-cream">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-surface transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-surface transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-ink">
                          {formatPrice(
                            item.pricePLN * item.quantity,
                            item.priceEUR * item.quantity,
                            currency
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Promo / Checkout */}
            {items.length > 0 && (
              <div className="px-5 py-5 bg-surface border-t border-border-soft space-y-4">
                {/* Promo Code */}
                <form onSubmit={handleApplyPromo} className="space-y-1.5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (e.g. FIRSTDROP10)"
                        className="w-full bg-cream border border-border-soft pl-8 pr-3 py-2 text-xs rounded-sm focus:outline-none focus:border-charcoal uppercase tracking-wider"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-charcoal text-cream text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-rust transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {promo && (
                    <div className="flex items-center justify-between text-xs text-ink bg-gold/20 px-2.5 py-1.5 rounded-sm">
                      <span>
                        Code selected: <strong>{promo.code}</strong> (−{promo.discountPct}% estimate)
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removePromo();
                          setPromoMsg(null);
                        }}
                        className="text-[11px] underline hover:text-rust"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                  {promoMsg && !promo && (
                    <p
                      className={`text-[11px] ${
                        promoMsg.ok ? "text-green-700" : "text-rust"
                      }`}
                    >
                      {promoMsg.text}
                    </p>
                  )}
                </form>

                {/* Totals */}
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted">
                    <span>Items estimate</span>
                    <span className="font-medium text-ink">
                      {formatPrice(totals.subtotalPLN, totals.subtotalEUR, currency)}
                    </span>
                  </div>
                  {promo && (
                    <div className="flex justify-between text-rust">
                      <span>Promo ({promo.code})</span>
                      <span className="font-semibold">
                        −{formatPrice(totals.discountPLN, totals.discountEUR, currency)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted">
                    <span>Shipping</span>
                    <span>
                      Calculated in Shopify checkout
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-ink pt-2 border-t border-border-soft">
                    <span>Estimated items total</span>
                    <span>
                      {formatPrice(
                        totals.afterDiscountPLN,
                        totals.afterDiscountEUR,
                        currency
                      )}
                    </span>
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-muted">
                  Market pricing, discount eligibility, taxes, shipping, and the final
                  amount are confirmed in Shopify checkout.
                </p>

                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full flex items-center justify-center gap-2 bg-charcoal text-cream py-3.5 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:bg-rust transition-colors"
                >
                  Continue to checkout
                  <ArrowRight className="w-4 h-4 text-gold" />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
