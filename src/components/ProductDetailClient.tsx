"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Ruler,
  ShoppingBag,
  Truck,
  ShieldCheck,
  ChevronDown,
  Check,
  Star,
  Plus,
} from "lucide-react";
import type { Product, ProductSize } from "@/types/store";
import { useStore } from "@/store/useStore";
import { useHydrated } from "@/lib/useHydrated";
import { formatPrice } from "@/lib/format";
import { SizeGuideModal } from "@/components/SizeGuideModal";

interface ProductDetailClientProps {
  product: Product;
  crossSell?: Product;
}

export function ProductDetailClient({ product, crossSell }: ProductDetailClientProps) {
  const hydrated = useHydrated();
  const currency = useStore((s) => (hydrated ? s.currency : "PLN"));
  const addItem = useStore((s) => s.addItem);

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const activeVariant = product.variantOptions?.[selectedVariantIdx];

  const availableSizes = activeVariant?.sizes ?? product.sizes;
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    availableSizes.includes("L") ? "L" : availableSizes[0]
  );
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>("specs");

  const unitPLN = activeVariant?.pricePLN ?? product.pricePLN;
  const unitEUR = activeVariant?.priceEUR ?? product.priceEUR;
  const comparePLN = activeVariant?.compareAtPLN ?? product.compareAtPLN;
  const compareEUR = activeVariant?.compareAtEUR ?? product.compareAtEUR;

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];

  function handleSelectVariant(idx: number) {
    setSelectedVariantIdx(idx);
    const nextVar = product.variantOptions?.[idx];
    if (nextVar) {
      if (!nextVar.sizes.includes(selectedSize)) {
        setSelectedSize(nextVar.sizes.includes("L") ? "L" : nextVar.sizes[0]);
      }
      if (nextVar.id === "mug" && product.images[1]) {
        setActiveImageIdx(1);
      } else {
        setActiveImageIdx(0);
      }
    }
  }

  function handleAddToCart() {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        title: product.title,
        language: product.language,
        image: product.images[activeImageIdx] ?? product.images[0],
        color: activeColor.name,
        colorHex: activeColor.hex,
        size: selectedSize,
        editionId: activeVariant?.id,
        editionLabel: activeVariant?.label,
        pricePLN: unitPLN,
        priceEUR: unitEUR,
        availability: product.availability,
      },
      1,
      true
    );
  }

  function handleAddBundleCrossSell() {
    if (!crossSell) return;
    const discount = 1 - (product.bundleDiscountPct ?? 15) / 100;
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        title: product.title,
        language: product.language,
        image: product.images[0],
        color: activeColor.name,
        colorHex: activeColor.hex,
        size: selectedSize,
        editionId: activeVariant?.id,
        editionLabel: activeVariant?.label,
        pricePLN: Math.round(unitPLN * discount),
        priceEUR: Math.round(unitEUR * discount * 100) / 100,
        availability: product.availability,
      },
      1,
      false
    );
    const crossSellVariant =
      crossSell.variantOptions?.find((option) => option.id === "tee") ??
      crossSell.variantOptions?.[0];
    const csSizes = crossSellVariant?.sizes ?? crossSell.sizes;
    const csSize = csSizes.includes("One Size") ? "One Size" : "L";
    addItem(
      {
        productId: crossSell.id,
        slug: crossSell.slug,
        title: crossSell.title,
        language: crossSell.language,
        image: crossSell.images[0],
        color: crossSell.colors[0].name,
        colorHex: crossSell.colors[0].hex,
        size: csSize,
        editionId: crossSellVariant?.id,
        editionLabel: crossSellVariant?.label ?? "Bundle (−15%)",
        pricePLN: Math.round((crossSellVariant?.pricePLN ?? crossSell.pricePLN) * discount),
        priceEUR:
          Math.round((crossSellVariant?.priceEUR ?? crossSell.priceEUR) * discount * 100) /
          100,
        availability: crossSell.availability,
      },
      1,
      true
    );
  }

  const accordions = [
    {
      id: "specs",
      title: "Fabric & Print Specs",
      content: (
        <div className="space-y-2.5 text-sm text-muted">
          <p><strong className="text-ink">Material:</strong> {product.specs.material}</p>
          <p><strong className="text-ink">Weight / Volume:</strong> {product.specs.weightOrVolume}</p>
          <p><strong className="text-ink">Fit / Finish:</strong> {product.specs.fitOrFinish}</p>
          <p><strong className="text-ink">Print Method:</strong> {product.specs.printMethod}</p>
          <ul className="list-disc pl-5 space-y-1 pt-1">
            {product.specs.care.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "shipping",
      title: "Shipping & Returns (Poland, EU & UK)",
      content: (
        <div className="space-y-2.5 text-sm text-muted">
          <p>
            <strong className="text-ink">Shipping from Poland:</strong> Available delivery
            methods, rates, and estimated times are confirmed in Shopify checkout for your
            destination.
          </p>
          <p>
            <strong className="text-ink">United Kingdom:</strong> UK VAT and any import
            duties depend on the store&apos;s market and delivery configuration. Review the
            final Shopify checkout total before paying.
          </p>
          <p>
            <strong className="text-ink">EU returns:</strong> Consumers generally have
            14 calendar days from delivery to withdraw from a purchase. See the full
            policy for instructions and applicable terms.
          </p>
        </div>
      ),
    },
    {
      id: "gpsr",
      title: "EU GPSR & Product Safety Info",
      content: (
        <div className="space-y-2 text-sm text-muted">
          <p><strong className="text-ink">Responsible Operator:</strong> {product.gpsr.manufacturer}</p>
          <p><strong className="text-ink">EU Address:</strong> {product.gpsr.address}</p>
          <p><strong className="text-ink">Safety Contact:</strong> {product.gpsr.email}</p>
          <p><strong className="text-ink">Batch Reference:</strong> {product.gpsr.batchRef}</p>
          <p><strong className="text-ink">Origin:</strong> {product.gpsr.origin}</p>
          <p className="text-xs pt-1">
            Complies with EU Regulation (EU) 2023/988 (General Product Safety Regulation).
            Update placeholder company credentials before going live.
          </p>
        </div>
      ),
    },
  ];

  const isMugSelected =
    activeVariant?.id === "mug" || product.category === "mugs";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-28 lg:pb-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        <span>/</span>
        <Link href={`/collections/${product.language.toLowerCase()}`} className="hover:text-ink">
          {product.language}
        </Link>
        <span>/</span>
        <span className="text-ink font-medium truncate">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: Studio Image Gallery */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative aspect-[3/4] bg-surface rounded-sm overflow-hidden border border-border-soft">
            <Image
              src={product.images[activeImageIdx] ?? product.images[0]}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-2.5 py-1 bg-charcoal text-gold text-[10px] font-bold uppercase tracking-[0.14em] rounded-[2px]">
                {product.language} • {product.dropLabel}
              </span>
              {product.availability === "pre-order" && (
                <span className="px-2.5 py-1 bg-gold text-charcoal text-[10px] font-bold uppercase tracking-[0.12em] rounded-[2px]">
                  Pre-Order
                </span>
              )}
            </div>
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative w-20 h-24 rounded-sm overflow-hidden border-2 transition-colors bg-surface ${
                    activeImageIdx === idx
                      ? "border-charcoal"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Buy Box */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 border-b border-border-soft pb-5">
            <div className="flex items-center justify-between gap-2 text-xs text-muted">
              <span className="uppercase tracking-[0.14em] font-semibold">
                SKU: {product.sku}
              </span>
              <span className="inline-flex items-center gap-1 text-ink font-medium">
                <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-ink leading-[1.02]">
              {product.title}
            </h1>
            <p className="text-sm text-muted">{product.subtitle}</p>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="font-display text-3xl font-bold text-ink">
                {formatPrice(unitPLN, unitEUR, currency)}
              </span>
              {comparePLN && compareEUR && (
                <span className="text-base text-muted line-through">
                  {formatPrice(comparePLN, compareEUR, currency)}
                </span>
              )}
              <span className="text-xs text-muted">Catalog price estimate</span>
            </div>

            <div className="pt-1 flex items-center gap-2 text-xs">
              <span
                className={`w-2 h-2 rounded-full ${
                  product.availability === "in-stock" ? "bg-green-600" : "bg-gold-deep"
                }`}
              />
              <span className="font-semibold text-ink">
                {product.availability === "in-stock"
                  ? "Listed as in stock"
                  : product.releaseNote ?? "Pre-order"}
              </span>
            </div>
          </div>

          {/* Edition Selector (for Tee / Mug / Bundle SKUs) */}
          {product.variantOptions && (
            <div className="space-y-2.5">
              <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                Choose Edition
              </label>
              <div className="space-y-2">
                {product.variantOptions.map((opt, idx) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectVariant(idx)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-sm border text-left transition-colors ${
                      selectedVariantIdx === idx
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-border-soft bg-surface hover:border-charcoal text-ink"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider">{opt.label}</p>
                      <p
                        className={`text-[11px] ${
                          selectedVariantIdx === idx ? "text-cream/70" : "text-muted"
                        }`}
                      >
                        {opt.weightLabel}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">
                        {formatPrice(opt.pricePLN, opt.priceEUR, currency)}
                      </p>
                      {opt.compareAtPLN && opt.compareAtEUR && (
                        <p className="text-[10px] text-gold line-through">
                          {formatPrice(opt.compareAtPLN, opt.compareAtEUR, currency)}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-[0.14em] text-ink">
                Color: <span className="text-muted font-medium">{activeColor.name}</span>
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedColorIdx === idx
                      ? "border-charcoal scale-105"
                      : "border-black/15 hover:border-charcoal/60"
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  aria-label={`Select color ${c.name}`}
                >
                  {selectedColorIdx === idx && (
                    <Check
                      className={`w-4 h-4 ${
                        c.hex.toLowerCase() === "#e8e2d2" ||
                        c.hex.toLowerCase() === "#eae6dc" ||
                        c.hex.toLowerCase() === "#d2c1a3" ||
                        c.hex.toLowerCase() === "#d5c5a9"
                          ? "text-charcoal"
                          : "text-cream"
                      }`}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink">
                Size: <span className="text-muted font-medium">{selectedSize}</span>
              </span>
              {!isMugSelected && (
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold underline hover:text-rust"
                >
                  <Ruler className="w-3.5 h-3.5" /> Size Guide (cm / in)
                </button>
              )}
            </div>
            <div className="grid grid-cols-5 gap-2">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 text-xs font-bold uppercase tracking-wider rounded-sm border transition-colors ${
                    selectedSize === size
                      ? "bg-charcoal text-cream border-charcoal"
                      : "bg-cream text-ink border-border-soft hover:border-charcoal"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full py-4 bg-charcoal text-cream rounded-sm text-xs font-bold uppercase tracking-[0.16em] hover:bg-rust transition-colors inline-flex items-center justify-center gap-2.5 shadow-lg shadow-black/10"
          >
            <ShoppingBag className="w-4 h-4 text-gold" />
            {product.availability === "pre-order" ? "Pre-Order Now" : "Add to Bag"} —{" "}
            {formatPrice(unitPLN, unitEUR, currency)}
          </button>

          {/* Trust micro-strip */}
          <div className="grid grid-cols-2 gap-3 text-[11px] text-muted bg-surface p-3.5 rounded-sm border border-border-soft">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-rust shrink-0" />
              <span>Destination-specific shipping at checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-rust shrink-0" />
              <span>14-day EU returns • Secure checkout</span>
            </div>
          </div>

          {/* Description & Story */}
          <div className="space-y-3 pt-2 text-sm text-muted leading-relaxed">
            <p className="text-ink/90">{product.description}</p>
            <p className="italic border-l-2 border-gold pl-3.5 text-muted">
              {product.designStory}
            </p>
          </div>

          {/* Accordions */}
          <div className="divide-y divide-border-soft border-y border-border-soft">
            {accordions.map((acc) => {
              const isOpen = openAccordion === acc.id;
              return (
                <div key={acc.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? "" : acc.id)}
                    aria-expanded={isOpen}
                    className="w-full py-4 flex items-center justify-between text-left text-xs font-bold uppercase tracking-[0.12em] text-ink hover:text-rust"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isOpen ? "rotate-180 text-rust" : ""
                      }`}
                    />
                  </button>
                  {isOpen && <div className="pb-4">{acc.content}</div>}
                </div>
              );
            })}
          </div>

          {/* Complete the Drop Cross-sell */}
          {crossSell && (
            <div className="bg-surface border border-border-soft rounded-sm p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-rust">
                  Complete the Drop — Save {product.bundleDiscountPct ?? 15}%
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href={`/products/${crossSell.slug}`}
                  className="relative w-16 h-20 rounded-sm overflow-hidden border border-border-soft shrink-0"
                >
                  <Image
                    src={crossSell.images[0]}
                    alt={crossSell.title}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${crossSell.slug}`}
                    className="text-xs font-bold text-ink hover:text-rust line-clamp-2"
                  >
                    {crossSell.title}
                  </Link>
                  <p className="text-[11px] text-muted mt-0.5">
                    Pair both for{" "}
                    <strong className="text-ink">
                      {formatPrice(
                        Math.round(
                          (unitPLN + crossSell.pricePLN) *
                            (1 - (product.bundleDiscountPct ?? 15) / 100)
                        ),
                        Math.round(
                          (unitEUR + crossSell.priceEUR) *
                            (1 - (product.bundleDiscountPct ?? 15) / 100) *
                            100
                        ) / 100,
                        currency
                      )}
                    </strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddBundleCrossSell}
                  className="shrink-0 bg-gold text-charcoal px-3 py-2 rounded-sm text-[11px] font-bold uppercase tracking-wider hover:bg-charcoal hover:text-cream transition-colors inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Both
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Mobile CTA Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-cream/95 backdrop-blur-md border-t border-border-soft px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold truncate text-ink">{product.title}</p>
          <p className="text-xs text-muted">
            {formatPrice(unitPLN, unitEUR, currency)} • Size {selectedSize}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="shrink-0 bg-charcoal text-cream px-5 py-3 rounded-sm text-xs font-bold uppercase tracking-wider"
        >
          {product.availability === "pre-order" ? "Pre-Order" : "Add to Bag"}
        </button>
      </div>

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        kids={product.audience === "kids"}
      />
    </div>
  );
}
