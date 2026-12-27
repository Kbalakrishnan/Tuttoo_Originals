"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  SlidersHorizontal,
  X,
  RotateCcw,
  ArrowRight,
  Truck,
  Sparkles,
  Search,



} from "lucide-react";
import type {
  AvailabilityStatus,
  CinemaLanguage,
  Product,
  ProductAudience,
  ProductCategory,
  ProductSize,
} from "@/types/store";
import { COLLECTIONS_META } from "@/data/drops";
import { ACTIVE_CAMPAIGN } from "@/data/active-campaign";
import { FAN_COLLECTIONS } from "@/data/fan-collections";
import { ProductCard } from "@/components/ProductCard";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

interface CatalogBrowserProps {
  initialProducts: Product[];
  lockedLanguage?: CinemaLanguage;
  lockedCategory?: ProductCategory;
  lockedAudience?: ProductAudience;
  activeCollectionSlug?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  moodNote?: string;
  heroImage?: string;
  accentColor?: string;
}

const CATEGORIES: Array<{ value: "all" | ProductCategory; label: string }> = [
  { value: "all", label: "All Pieces" },
  { value: "t-shirts", label: "T-Shirts" },
  { value: "mugs", label: "Mugs" },
  { value: "bundles", label: "Bundles" },
];

const LANGUAGES: CinemaLanguage[] = ["Tamil", "Malayalam", "Telugu", "Hindi"];
const SIZES: ProductSize[] = [
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "One Size",
  "2-3Y",
  "4-5Y",
  "6-7Y",
  "8-9Y",
  "10-11Y",
  "12-13Y",
];
const AVAILABILITIES: Array<{ value: AvailabilityStatus; label: string }> = [
  { value: "in-stock", label: "In Stock" },
  { value: "pre-order", label: "Pre-Order" },
];

export function CatalogBrowser({
  initialProducts,
  lockedLanguage,
  lockedCategory,
  lockedAudience,
  activeCollectionSlug = "all",
  eyebrow = "Tuttoo Originals • Drop 01 Archive",
  title = "Shop All Drop 01",
  description = "Heavyweight 200 GSM oversized tees and 330 ml matte ceramic mugs inspired by regional Indian cinema.",
  moodNote = "Made in Poland • Market pricing at Shopify checkout",
  heroImage = "/images/hero-editorial.jpg",
  accentColor = ACTIVE_CAMPAIGN.accentColor,
}: CatalogBrowserProps) {
  const [category, setCategory] = useState<"all" | ProductCategory>(lockedCategory ?? "all");
  const [selectedLanguages, setSelectedLanguages] = useState<CinemaLanguage[]>(
    lockedLanguage ? [lockedLanguage] : []
  );
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<ProductSize[]>([]);
  const [selectedAvail, setSelectedAvail] = useState<AvailabilityStatus[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Scoped base pool (respects locked collection language/category so counts never lie)
  const scopedPool = useMemo(() => {
    return initialProducts.filter((p) => {
      if (lockedLanguage && p.language !== lockedLanguage) return false;
      if (lockedCategory && !p.categories.includes(lockedCategory)) return false;
      if (lockedAudience && (p.audience ?? "unisex") !== lockedAudience) return false;
      return true;
    });
  }, [initialProducts, lockedLanguage, lockedCategory, lockedAudience]);

  const availableColors = useMemo(() => {
    const map = new Map<string, { hex: string; count: number }>();
    scopedPool.forEach((p) => {
      p.colors.forEach((c) => {
        const existing = map.get(c.name);
        if (existing) existing.count += 1;
        else map.set(c.name, { hex: c.hex, count: 1 });
      });
    });
    return Array.from(map.entries()).map(([name, info]) => ({ name, ...info }));
  }, [scopedPool]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: scopedPool.length };
    CATEGORIES.forEach((c) => {
      if (c.value === "all") return;
      counts[c.value] = scopedPool.filter((p) =>
        p.categories.includes(c.value as ProductCategory)
      ).length;
    });
    return counts;
  }, [scopedPool]);

  const availCounts = useMemo(() => {
    return {
      "in-stock": scopedPool.filter((p) => p.availability === "in-stock").length,
      "pre-order": scopedPool.filter((p) => p.availability === "pre-order").length,
    };
  }, [scopedPool]);

  const languageCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    LANGUAGES.forEach((lang) => {
      counts[lang] = scopedPool.filter((p) => p.language === lang).length;
    });
    return counts;
  }, [scopedPool]);

  const sizeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    SIZES.forEach((size) => {
      counts[size] = scopedPool.filter((p) => {
        const all = new Set<ProductSize>([
          ...p.sizes,
          ...(p.variantOptions?.flatMap((v) => v.sizes) ?? []),
        ]);
        return all.has(size);
      }).length;
    });
    return counts;
  }, [scopedPool]);

  function toggleValue<T>(list: T[], value: T, setter: (next: T[]) => void) {
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
    } else {
      setter([...list, value]);
    }
  }

  function resetAll() {
    setCategory(lockedCategory ?? "all");
    setSelectedLanguages(lockedLanguage ? [lockedLanguage] : []);
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedAvail([]);
    setSearchQuery("");
    setSortBy("featured");
  }

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const out = scopedPool.filter((p) => {
      if (q) {
        const haystack = `${p.title} ${p.subtitle} ${p.language} ${p.sku}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (category !== "all" && !p.categories.includes(category)) return false;
      if (selectedLanguages.length > 0 && !selectedLanguages.includes(p.language))
        return false;
      if (
        selectedColors.length > 0 &&
        !p.colors.some((c) => selectedColors.includes(c.name))
      )
        return false;
      if (selectedSizes.length > 0) {
        const allSizes = new Set<ProductSize>([
          ...p.sizes,
          ...(p.variantOptions?.flatMap((v) => v.sizes) ?? []),
        ]);
        if (!selectedSizes.some((s) => allSizes.has(s))) return false;
      }
      if (selectedAvail.length > 0 && !selectedAvail.includes(p.availability))
        return false;
      return true;
    });

    const sorted = [...out];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.pricePLN - b.pricePLN);
    if (sortBy === "price-desc") sorted.sort((a, b) => b.pricePLN - a.pricePLN);
    if (sortBy === "newest")
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return sorted;
  }, [
    scopedPool,
    category,
    selectedLanguages,
    selectedColors,
    selectedSizes,
    selectedAvail,
    searchQuery,
    sortBy,
  ]);

  const activeChips: Array<{ id: string; label: string; onRemove: () => void }> = [];
  if (category !== "all" && !lockedCategory) {
    activeChips.push({
      id: `cat-${category}`,
      label: CATEGORIES.find((c) => c.value === category)?.label ?? category,
      onRemove: () => setCategory("all"),
    });
  }
  if (!lockedLanguage) {
    selectedLanguages.forEach((lang) => {
      activeChips.push({
        id: `lang-${lang}`,
        label: lang,
        onRemove: () => setSelectedLanguages((prev) => prev.filter((x) => x !== lang)),
      });
    });
  }
  selectedAvail.forEach((av) => {
    activeChips.push({
      id: `av-${av}`,
      label: av === "in-stock" ? "In Stock" : "Pre-Order",
      onRemove: () => setSelectedAvail((prev) => prev.filter((x) => x !== av)),
    });
  });
  selectedSizes.forEach((sz) => {
    activeChips.push({
      id: `sz-${sz}`,
      label: `Size ${sz}`,
      onRemove: () => setSelectedSizes((prev) => prev.filter((x) => x !== sz)),
    });
  });
  selectedColors.forEach((col) => {
    activeChips.push({
      id: `col-${col}`,
      label: col,
      onRemove: () => setSelectedColors((prev) => prev.filter((x) => x !== col)),
    });
  });

  if (searchQuery.trim()) {
    activeChips.push({
      id: "search-query",
      label: `"${searchQuery.trim()}"`,
      onRemove: () => setSearchQuery(""),
    });
  }
  const activeFilterCount = activeChips.length;
  const isCompactEditorial = filtered.length > 0 && filtered.length <= 2;

  const otherCollections = COLLECTIONS_META.filter(
    (c) => c.slug !== activeCollectionSlug
  );

  // Only show category pills that actually have items in this collection
  const visibleCategories = lockedCategory
    ? CATEGORIES.filter((c) => c.value === lockedCategory)
    : CATEGORIES.filter((c) => c.value === "all" || (categoryCounts[c.value] ?? 0) > 0);

  const filterSidebar = (
    <div className="space-y-7">
      {/* Cinema Language (when not locked) */}
      {!lockedLanguage && (
        <div className="space-y-3">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-ink">
            Cinema Language
          </h3>
          <div className="space-y-2">
            {LANGUAGES.map((lang) => {
              const count = languageCounts[lang] ?? 0;
              const checked = selectedLanguages.includes(lang);
              if (count === 0) return null;
              return (
                <label
                  key={lang}
                  className="flex items-center justify-between text-sm cursor-pointer text-ink/85 hover:text-ink group"
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleValue(selectedLanguages, lang, setSelectedLanguages)
                      }
                      className="accent-charcoal w-4 h-4 rounded-sm"
                    />
                    <span className={checked ? "font-semibold text-ink" : ""}>{lang}</span>
                  </span>
                  <span className="text-[11px] text-muted tabular-nums">{count}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Availability */}
      <div className="space-y-2.5">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-ink">
          Availability
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {AVAILABILITIES.map((av) => {
            const count = availCounts[av.value];
            const active = selectedAvail.includes(av.value);
            const disabled = count === 0 && !active;
            return (
              <button
                key={av.value}
                type="button"
                disabled={disabled}
                onClick={() => toggleValue(selectedAvail, av.value, setSelectedAvail)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-sm border transition-colors ${active
                    ? "bg-charcoal text-cream border-charcoal"
                    : disabled
                      ? "bg-surface/60 text-muted/45 border-border-soft/50 cursor-not-allowed"
                      : "bg-cream text-ink border-border-soft hover:border-charcoal"
                  }`}
              >
                {av.label} <span className="opacity-65 ml-1 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Size */}
      <div className="space-y-2.5">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-ink">
          Size
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((s) => {
            const count = sizeCounts[s] ?? 0;
            const active = selectedSizes.includes(s);
            if (count === 0 && !active) return null;
            return (
              <button
                key={s}
                type="button"
                onClick={() => toggleValue(selectedSizes, s, setSelectedSizes)}
                className={`px-3 py-1.5 text-xs font-bold rounded-sm border transition-colors ${active
                    ? "bg-charcoal text-cream border-charcoal"
                    : "bg-cream text-ink border-border-soft hover:border-charcoal"
                  }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color */}
      <div className="space-y-2.5">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-ink">
          Color
        </h3>
        <div className="flex flex-wrap gap-2">
          {availableColors.map((col) => {
            const active = selectedColors.includes(col.name);
            return (
              <button
                key={col.name}
                type="button"
                onClick={() => toggleValue(selectedColors, col.name, setSelectedColors)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-full border transition-colors ${active
                    ? "bg-charcoal text-cream border-charcoal"
                    : "bg-cream text-ink border-border-soft hover:border-charcoal"
                  }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/20"
                  style={{ backgroundColor: col.hex }}
                />
                <span>{col.name}</span>
                <span className="opacity-55 text-[10px] tabular-nums">{col.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collection shipping note */}
      <div className="p-4 bg-surface border border-border-soft rounded-sm space-y-2 text-xs text-muted">
        <p className="font-bold uppercase tracking-wider text-ink flex items-center gap-1.5">
          <Truck className="w-3.5 h-3.5 text-rust" /> Warsaw Dispatch
        </p>
        <p className="leading-relaxed">
          Available delivery methods, shipping charges, and taxes are confirmed at
          Shopify checkout for your destination.
        </p>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rust hover:underline"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-cream">
      {/* 1. Editorial Collection Hero Banner */}
      <section className="relative bg-charcoal text-cream overflow-hidden film-grain border-b border-white/10">
        {/* Accent top rule */}
        <div
          className="h-[3px] w-full"
          style={{ backgroundColor: accentColor }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-8 space-y-4">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-cream/60"
            >
              <Link href="/" className="hover:text-gold transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/shop" className="hover:text-gold transition-colors">
                Shop
              </Link>
              {activeCollectionSlug !== "all" && (
                <>
                  <span>/</span>
                  <span className="text-gold">{title.replace(" Collection", "")}</span>
                </>
              )}
            </nav>

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/15 rounded-sm text-[11px] font-bold uppercase tracking-[0.15em]">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <span className="text-cream/90">{eyebrow}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[0.96] text-cream">
              {title}
            </h1>

            <p className="text-sm sm:text-base text-cream/75 max-w-2xl leading-relaxed">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[11px] uppercase tracking-[0.12em] text-cream/65">
              <span className="inline-flex items-center gap-1.5 text-gold font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                {scopedPool.length} {scopedPool.length === 1 ? "Curated Piece" : "Curated Pieces"}
              </span>
              <span>•</span>
              <span>{moodNote}</span>
            </div>
          </div>

          {/* Right Framed Visual Preview */}
          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <div className="relative w-56 aspect-[3/4] rounded-sm overflow-hidden border border-white/15 shadow-2xl rotate-[1.5deg] bg-surface">
              <Image
                src={heroImage}
                alt={title}
                fill
                priority
                sizes="240px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />
              <div
                className="absolute bottom-2.5 left-2.5 right-2.5 px-2.5 py-1.5 bg-charcoal/85 backdrop-blur-sm border border-white/15 rounded-[2px] flex items-center justify-between text-[10px] uppercase tracking-[0.12em]"
              >
                <span className="text-cream/85 font-semibold">Drop 01</span>
                <span style={{ color: accentColor }} className="font-bold">
                  {lockedLanguage ?? "Archive"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Collection Switcher Strip */}
      <section className="bg-surface border-b border-border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <Link
            href="/shop"
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.1em] transition-colors border ${activeCollectionSlug === "all"
                ? "bg-charcoal text-cream border-charcoal"
                : "bg-cream text-muted border-border-soft hover:text-ink hover:border-charcoal"
              }`}
          >
            All Drop 01
          </Link>
          {[
            { slug: "men", title: "Men" },
            { slug: "women", title: "Women" },
            { slug: "kids", title: "Kids" },
          ].map((category) => {
            const active = activeCollectionSlug === category.slug;
            return (
              <Link
                key={category.slug}
                href={`/collections/${category.slug}`}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.1em] transition-colors border ${active
                    ? "bg-charcoal text-cream border-charcoal"
                    : "bg-cream text-muted border-border-soft hover:text-ink hover:border-charcoal"
                  }`}
              >
                {category.title}
              </Link>
            );
          })}
          <Link
            href="/collections/exclusive"
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.1em] transition-colors border ${activeCollectionSlug === "exclusive" ||
                FAN_COLLECTIONS.some((c) => c.slug === activeCollectionSlug)
                ? "bg-charcoal text-cream border-charcoal"
                : "bg-cream text-muted border-border-soft hover:text-ink hover:border-charcoal"
              }`}
          >
            Exclusive
          </Link>
          {COLLECTIONS_META.map((col) => {
            const active = activeCollectionSlug === col.slug;
            return (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.1em] transition-colors border ${active
                    ? "bg-charcoal text-cream border-charcoal"
                    : "bg-cream text-muted border-border-soft hover:text-ink hover:border-charcoal"
                  }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: active ? ACTIVE_CAMPAIGN.accentColor : col.accent,
                  }}
                />
                {col.title}
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Main Catalog Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-border-soft">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {visibleCategories.length > 1 ? (
              visibleCategories.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setCategory(c.value)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-sm text-xs font-bold uppercase tracking-wider border transition-colors ${category === c.value
                      ? "bg-charcoal text-cream border-charcoal"
                      : "bg-surface text-muted border-transparent hover:text-ink"
                    }`}
                >
                  {c.label}
                  <span className="ml-1.5 opacity-60 tabular-nums">
                    {categoryCounts[c.value] ?? 0}
                  </span>
                </button>
              ))
            ) : (
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Showing{" "}
                <strong className="text-ink tabular-nums">{filtered.length}</strong>{" "}
                {filtered.length === 1 ? "piece" : "pieces"} in {title}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 ml-auto w-full sm:w-auto justify-end">
            <div className="relative flex-1 sm:flex-initial sm:w-52">
              <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tees, mugs, cinema..."
                aria-label="Search catalog"
                className="w-full bg-surface border border-border-soft pl-8 pr-7 py-2 rounded-sm text-xs text-ink placeholder:text-muted focus:outline-none focus:border-charcoal"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <span className="hidden sm:inline text-xs text-muted font-medium tabular-nums">
              {filtered.length} {filtered.length === 1 ? "result" : "results"}
            </span>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 border border-border-soft bg-surface rounded-sm text-xs font-bold uppercase tracking-wider"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs text-muted font-medium hidden sm:inline">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="bg-surface border border-border-soft px-3 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-charcoal"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 py-3.5 border-b border-border-soft/60">
            <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-muted mr-1">
              Active:
            </span>
            {activeChips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-charcoal text-cream text-[11px] font-semibold rounded-full hover:bg-rust transition-colors"
              >
                {chip.label}
                <X className="w-3 h-3" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetAll}
              className="text-[11px] font-bold uppercase tracking-wider text-rust hover:underline ml-1"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
          <aside className="hidden lg:block lg:col-span-3 pr-6 border-r border-border-soft/70">
            <div className="sticky top-24">{filterSidebar}</div>
          </aside>

          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="py-20 px-6 text-center bg-surface border border-border-soft rounded-sm space-y-4">
                <p className="font-display text-2xl uppercase">No pieces match these filters</p>
                <p className="text-sm text-muted max-w-md mx-auto">
                  Try removing a size, color, or availability filter to view everything in this collection.
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-2 bg-charcoal text-cream px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider hover:bg-rust transition-colors"
                >
                  <RotateCcw className="w-4 h-4" /> Clear Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  isCompactEditorial
                    ? "grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12"
                    : "grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12"
                }
              >
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    featuredLayout={isCompactEditorial}
                  />
                ))}
              </div>
            )}

            {/* Helpful note for compact collections */}
            {isCompactEditorial && (
              <div className="mt-10 p-5 bg-surface border border-border-soft rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-rust">
                    Drop 01 Capsule • More Incoming
                  </p>
                  <p className="text-sm text-muted">
                    New limited-edition {lockedLanguage ?? "regional cinema"} silhouettes release alongside European theatrical weekends.
                  </p>
                </div>
                <Link
                  href="/drops"
                  className="shrink-0 inline-flex items-center gap-2 bg-charcoal text-cream px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider hover:bg-rust transition-colors"
                >
                  View Drop Calendar <ArrowRight className="w-3.5 h-3.5 text-gold" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. Explore Other Cinema Cultures */}
      {otherCollections.length > 0 && (
        <section className="border-t border-border-soft bg-surface/70 py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust">
                  Keep Exploring
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight">
                  Other Cinema Archives
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-xs font-bold uppercase tracking-[0.14em] border-b-2 border-gold pb-1 hover:text-rust hover:border-rust transition-colors"
              >
                All Drop 01
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {otherCollections.slice(0, 4).map((col) => (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="group relative aspect-[3/4] rounded-sm overflow-hidden bg-surface border border-border-soft"
                >
                  <Image
                    src={col.image}
                    alt={`${col.title} collection`}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-cream/90 text-charcoal flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-cream">
                    <span
                      className="inline-block w-5 h-[2px] mb-2"
                      style={{ backgroundColor: col.accent }}
                    />
                    <p className="font-display text-xl uppercase font-bold tracking-wide leading-tight">
                      {col.title}
                    </p>
                    <p className="text-[11px] text-cream/75 line-clamp-1 mt-0.5">
                      {col.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
          />
          <div className="relative ml-auto w-[86vw] max-w-sm bg-cream h-full flex flex-col shadow-2xl">
            <div className="px-5 h-16 border-b border-border-soft flex items-center justify-between">
              <span className="font-display text-lg uppercase font-bold tracking-wider">
                Filter Catalog
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterSidebar}</div>
            <div className="p-4 border-t border-border-soft bg-surface">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full bg-charcoal text-cream py-3 rounded-sm text-xs font-bold uppercase tracking-widest"
              >
                Show {filtered.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
