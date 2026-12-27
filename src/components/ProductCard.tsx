"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Check, ArrowUpRight } from "lucide-react";
import type { Product, ProductSize } from "@/types/store";
import { useStore } from "@/store/useStore";
import { useHydrated } from "@/lib/useHydrated";
import { formatPrice } from "@/lib/format";

const LANG_COLORS: Record<string, string> = {
  Tamil: "bg-charcoal text-gold",
  Malayalam: "bg-[#1F3B2E] text-cream",
  Telugu: "bg-rust text-cream",
  Hindi: "bg-[#2C2824] text-[#E6C782]",
};

interface ProductCardProps {
  product: Product;
  featuredLayout?: boolean;
}

export function ProductCard({ product, featuredLayout = false }: ProductCardProps) {
  const hydrated = useHydrated();
  const currency = useStore((s) => (hydrated ? s.currency : "PLN"));
  const addItem = useStore((s) => s.addItem);

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [justAddedSize, setJustAddedSize] = useState<ProductSize | null>(null);

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const quickAddVariant =
    product.variantOptions?.find((variant) => variant.id === "tee") ??
    product.variantOptions?.[0];
  const quickAddSizes = quickAddVariant?.sizes ?? product.sizes;
  const primaryImage = activeColor?.image ?? product.images[0];
  const secondaryImage = product.images[1] && product.images[1] !== primaryImage ? product.images[1] : null;

  function handleQuickAdd(size: ProductSize, e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        title: product.title,
        language: product.language,
        image: primaryImage,
        color: activeColor?.name ?? "Matte Black",
        colorHex: activeColor?.hex ?? "#141414",
        size,
        pricePLN: quickAddVariant?.pricePLN ?? product.pricePLN,
        priceEUR: quickAddVariant?.priceEUR ?? product.priceEUR,
        editionId: quickAddVariant?.id,
        editionLabel: quickAddVariant?.label,
        availability: product.availability,
      },
      1,
      true
    );
    setJustAddedSize(size);
    setTimeout(() => setJustAddedSize(null), 1300);
  }

  return (
    <article className="group flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className={`relative block bg-[#F3F1EC] overflow-hidden rounded-sm border border-border-soft transition-all duration-300 group-hover:border-charcoal/40 group-hover:shadow-[0_14px_34px_-18px_rgba(20,20,20,0.28)] ${
          featuredLayout ? "aspect-[4/4.6]" : "aspect-[3/4]"
        }`}
      >
        <Image
          src={primaryImage}
          alt={product.title}
          fill
          sizes={
            featuredLayout
              ? "(max-width: 640px) 100vw, 50vw"
              : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          }
          className={`object-cover transition-all duration-500 ease-out group-hover:scale-[1.035] ${
            secondaryImage ? "group-hover:opacity-0" : ""
          }`}
        />

        {secondaryImage && (
          <Image
            src={secondaryImage}
            alt={`${product.title} alternate view`}
            fill
            sizes={
              featuredLayout
                ? "(max-width: 640px) 100vw, 50vw"
                : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            }
            className="object-cover opacity-0 scale-[1.03] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100"
          />
        )}

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none z-10">
          <span
            className={`px-2 py-1 text-[10px] font-bold uppercase tracking-[0.13em] rounded-[2px] shadow-sm ${
              LANG_COLORS[product.language] ?? "bg-charcoal text-cream"
            }`}
          >
            {product.language}
          </span>
          {product.availability === "pre-order" ? (
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-[0.1em] rounded-[2px] bg-gold text-charcoal shadow-sm">
              Pre-Order
            </span>
          ) : product.badge ? (
            <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] rounded-[2px] bg-cream/92 text-ink border border-black/10 backdrop-blur-sm">
              {product.badge}
            </span>
          ) : null}
        </div>

        {/* Hover Quick-Add Bar */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-charcoal/95 via-charcoal/80 to-transparent translate-y-full group-hover:translate-y-0 focus-within:translate-y-0 transition-transform duration-300 ease-out hidden sm:block z-10">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.12em] text-cream/85 font-semibold mb-2">
            <span className="flex items-center gap-1.5">
              <ShoppingBag className="w-3 h-3 text-gold" /> Quick Add • {activeColor.name}
            </span>
            <span className="text-gold inline-flex items-center gap-0.5">
              View <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {quickAddSizes.map((size) => {
              const added = justAddedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={(e) => handleQuickAdd(size, e)}
                  className={`flex-1 py-1.5 text-[11px] font-bold rounded-[2px] transition-colors inline-flex items-center justify-center gap-1 ${
                    added
                      ? "bg-gold text-charcoal"
                      : "bg-cream text-charcoal hover:bg-gold"
                  }`}
                  aria-label={`Quick add ${product.title} size ${size}`}
                >
                  {added ? <Check className="w-3.5 h-3.5" /> : size}
                </button>
              );
            })}
          </div>
        </div>
      </Link>

      {/* Product info */}
      <div className="pt-3.5 flex-1 flex flex-col justify-between gap-2">
        <div>
          <div className="flex items-start justify-between gap-3">
            <Link
              href={`/products/${product.slug}`}
              className={`font-semibold text-ink leading-snug group-hover:text-rust transition-colors line-clamp-2 ${
                featuredLayout ? "text-base" : "text-sm"
              }`}
            >
              {product.title}
            </Link>
            <span
              className={`font-bold text-ink shrink-0 tabular-nums ${
                featuredLayout ? "text-base" : "text-sm"
              }`}
            >
              {product.variantOptions
                ? `From ${formatPrice(55, 12.99, currency)}`
                : formatPrice(product.pricePLN, product.priceEUR, currency)}
            </span>
          </div>
          <p className="text-xs text-muted line-clamp-1 mt-0.5">{product.subtitle}</p>
        </div>

        {/* Interactive Swatches + Fabric tag + Mobile Quick Add */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            {product.colors.map((c, idx) => {
              const active = idx === selectedColorIdx;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  title={`Select ${c.name}`}
                  aria-label={`Preview color ${c.name}`}
                  className={`w-4 h-4 rounded-full p-[1.5px] transition-all ${
                    active ? "ring-1 ring-charcoal ring-offset-1 ring-offset-cream" : "hover:scale-110"
                  }`}
                >
                  <span
                    className="block w-full h-full rounded-full border border-black/20"
                    style={{ backgroundColor: c.hex }}
                  />
                </button>
              );
            })}
            <span className="text-[11px] text-muted ml-1.5">
              {product.category === "mugs"
                ? "330 ml Ceramic"
                : product.variantOptions
                ? "Tee / Mug / Set"
                : "200 GSM Cotton"}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => handleQuickAdd(quickAddSizes[quickAddSizes.length === 1 ? 0 : 2], e)}
            className="sm:hidden text-[11px] font-bold uppercase tracking-wider text-charcoal bg-gold px-2.5 py-1 rounded-[2px] hover:bg-charcoal hover:text-cream transition-colors"
          >
            {justAddedSize ? "Added ✓" : "+ Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
