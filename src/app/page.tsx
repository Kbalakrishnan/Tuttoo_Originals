import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Clapperboard,
  Layers,
  Truck,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ACTIVE_CAMPAIGN } from "@/data/active-campaign";
import { COLLECTIONS_META, DROP_EVENTS } from "@/data/drops";
import { FAN_COLLECTIONS } from "@/data/fan-collections";
import { FAQS } from "@/data/faqs";
import { ProductCard } from "@/components/ProductCard";
import { DropCountdown } from "@/components/DropCountdown";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  const upcomingDrop = DROP_EVENTS.find((d) => d.status === "upcoming") ?? DROP_EVENTS[1];

  return (
    <div className="bg-cream">
      {/* 1. Editorial Hero Section */}
      <section className="relative bg-charcoal text-cream overflow-hidden film-grain">
        <div className="relative min-h-[540px] sm:min-h-[620px] lg:min-h-[680px] flex items-center">
          <Image
            src={ACTIVE_CAMPAIGN.heroImage}
            alt={`${ACTIVE_CAMPAIGN.movieTitle} seasonal collection campaign`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-90"
          />
          {/* Gradient scrim for legible left-aligned typography */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/70 to-charcoal/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 w-full">
            <div className="max-w-xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/15 border border-gold/40 rounded-sm text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
                <Sparkles className="w-3.5 h-3.5" />
                {ACTIVE_CAMPAIGN.eyebrow} • {ACTIVE_CAMPAIGN.seasonLabel}
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.94] tracking-tight text-cream">
                {ACTIVE_CAMPAIGN.movieTitle}.
                <br />
                <span className="text-gold">{ACTIVE_CAMPAIGN.seasonLabel}</span>
              </h1>

              <p className="text-sm sm:text-base text-cream/80 leading-relaxed max-w-md">
                {ACTIVE_CAMPAIGN.tagline}{" "}
                <strong className="text-cream">
                  Made in Poland for fans across Europe and the UK.
                </strong>
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 bg-gold text-charcoal px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:bg-cream transition-colors"
                >
                  {ACTIVE_CAMPAIGN.dropLabel} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/collections/mugs-bundles"
                  className="inline-flex items-center gap-2 bg-transparent border border-cream/40 text-cream px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:border-gold hover:text-gold transition-colors"
                >
                  Shop by fandom
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-[11px] uppercase tracking-[0.1em] text-cream/65">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-gold" /> Poland dispatch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold" /> Secure Shopify checkout
                </span>
                <span>PL • EU • UK markets</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-7">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust">
              Find your fandom
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-ink">
              Tamil cinema fan edits
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Original designs for the fans, with dedicated edits for Thalapathy,
            Thala, and Thalaivar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {FAN_COLLECTIONS.map((collection) => (
            <Link
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="group relative min-h-[300px] overflow-hidden rounded-sm bg-charcoal"
            >
              <Image
                src={collection.image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-charcoal/10" />
              <span
                className="absolute left-4 top-4 h-1 w-12"
                style={{ backgroundColor: collection.accent }}
              />
              <div className="absolute inset-x-5 bottom-5 text-cream">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-cream/75">
                  Explore the fan edit
                </p>
                <h3 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide">
                  {collection.title}
                </h3>
                <p className="mt-1 text-sm text-cream/80 line-clamp-2">
                  {collection.subtitle}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em]">
                  Explore collection <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 1.5 Editorial Marquee Ticker */}
      <section
        aria-label="Store highlights"
        className="bg-charcoal text-gold border-b border-white/10 overflow-hidden marquee-container select-none"
      >
        <div className="marquee-track py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
              <span>200 GSM Organic Cotton</span>
              <span className="text-cream/35">•</span>
              <span>Dispatched from Warsaw, PL</span>
              <span className="text-cream/35">•</span>
              <span>Poland • Europe • United Kingdom</span>
              <span className="text-cream/35">•</span>
              <span>Checkout localized by Shopify</span>
              <span className="text-cream/35">•</span>
              <span>Market-specific Shopify checkout</span>
              <span className="text-cream/35">•</span>
              <span>100% IP-Safe Original Art</span>
              <span className="text-cream/35">•</span>
              <span>Code FIRSTDROP10 (−10%)</span>
              <span className="text-cream/35">•</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Language / Culture Category Pills */}
      <section className="border-b border-border-soft bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted shrink-0 pr-2">
              Shop Cinema Culture:
            </span>
            {[
              { slug: "men", title: "Men" },
              { slug: "women", title: "Women" },
              { slug: "kids", title: "Kids" },
            ].map((category) => (
              <Link
                key={category.slug}
                href={`/collections/${category.slug}`}
                className="shrink-0 inline-flex items-center px-4 py-2 bg-cream border border-border-soft rounded-full text-xs font-bold uppercase tracking-[0.1em] text-ink hover:bg-charcoal hover:text-cream hover:border-charcoal transition-colors"
              >
                {category.title}
              </Link>
            ))}
            {COLLECTIONS_META.map((col) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2 bg-cream border border-border-soft rounded-full text-xs font-bold uppercase tracking-[0.1em] text-ink hover:bg-charcoal hover:text-cream hover:border-charcoal transition-colors"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: col.accent }}
                />
                {col.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Drop 01 Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust">
              Capsule 01 — 8 Original Pieces
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-ink">
              Featured Drop
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-ink border-b-2 border-gold pb-1 hover:text-rust hover:border-rust transition-colors self-start sm:self-auto"
          >
            Filter Full Catalog <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
          {PRODUCTS.filter((product) => product.audience !== "kids").map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Why Tuttoo Originals Strip */}
      <section className="bg-surface border-y border-border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-charcoal text-gold rounded-sm flex items-center justify-center shrink-0">
              <Clapperboard className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-xl uppercase font-bold tracking-wide text-ink">
                Designed for Cinema Fans
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Minimalist, IP-safe iconography built for fans who want subtle nods
                to Tamil, Malayalam, Telugu &amp; Hindi storytelling—never loud promo prints.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 bg-charcoal text-gold rounded-sm flex items-center justify-center shrink-0">
              <Layers className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-xl uppercase font-bold tracking-wide text-ink">
                200–220 GSM &amp; Matte Ceramic
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Heavyweight combed organic cotton with relaxed EU boxy drape and
                dishwasher-safe 330 ml stoneware mugs built for years of daily wear.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-12 h-12 bg-charcoal text-gold rounded-sm flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-xl uppercase font-bold tracking-wide text-ink">
                Dispatched from Poland / EU
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Delivery options and rates are shown in Shopify checkout for your
                destination. UK import charges depend on the store&apos;s tax and
                fulfillment setup.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Limited Drop / Pre-Order Countdown Banner */}
      <section className="relative bg-charcoal text-cream overflow-hidden film-grain">
        <Image
          src="/images/drop-banner.jpg"
          alt="Upcoming limited edition theatrical release capsule drop"
          fill
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-charcoal/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3 py-1 bg-rust text-cream text-[11px] font-bold uppercase tracking-[0.14em] rounded-sm">
              {upcomingDrop.code} • Upcoming Screening Release
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.98] tracking-tight">
              {upcomingDrop.title}
            </h2>
            <p className="text-sm sm:text-base text-cream/80 max-w-xl leading-relaxed">
              {upcomingDrop.teaser}
            </p>
            <p className="text-xs uppercase tracking-[0.14em] text-gold font-semibold">
              Screening Cities: {upcomingDrop.cities.join(" • ")}
            </p>
            <DropCountdown targetDateIso={upcomingDrop.releaseDate} />
          </div>

          <div className="lg:col-span-5 lg:justify-self-end w-full max-w-sm bg-charcoal/80 backdrop-blur-md border border-white/15 p-6 rounded-sm space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
              First-Drop Perks
            </p>
            <ul className="space-y-3 text-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <span className="text-gold font-bold">01</span>
                <span>Use code <strong className="text-cream">FIRSTDROP10</strong> for 10% off Drop 01.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-gold font-bold">02</span>
                <span>Pair any tee + mug for 15% off automatically on bundle sets.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-gold font-bold">03</span>
                <span>Early access link sent 2 hours before theatrical weekend drops go public.</span>
              </li>
            </ul>
            <Link
              href="/drops"
              className="w-full inline-flex items-center justify-center gap-2 border border-gold text-gold py-3 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:bg-gold hover:text-charcoal transition-colors"
            >
              View Drop Calendar <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Shop by Cinema Language Visual Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="space-y-1.5 mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust">
            Curated Archives
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight">
            Browse by Language
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {COLLECTIONS_META.map((col, idx) => (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className="group relative aspect-[3/4] rounded-sm overflow-hidden bg-surface border border-border-soft transition-all duration-300 hover:border-charcoal/40 hover:shadow-[0_14px_30px_-16px_rgba(20,20,20,0.3)]"
            >
              <Image
                src={col.image}
                alt={`${col.title} cinema streetwear collection`}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/25 to-charcoal/15" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="px-2 py-0.5 bg-charcoal/75 backdrop-blur-sm text-gold text-[10px] font-bold tracking-[0.14em] rounded-[2px] border border-white/10">
                  0{idx + 1}
                </span>
                <span className="w-7 h-7 rounded-full bg-cream/90 text-charcoal flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-cream">
                <span
                  className="inline-block w-5 h-[2px] mb-2"
                  style={{ backgroundColor: col.accent }}
                />
                <p className="font-display text-xl uppercase font-bold tracking-wide leading-tight">
                  {col.title}
                </p>
                <p className="text-[11px] text-cream/75 line-clamp-2 mt-0.5">
                  {col.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. FAQ Preview */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust">
              Before You Order
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight">
              Shipping, Sizing &amp; EU Compliance
            </h2>
          </div>
          <Link
            href="/legal/shipping-returns"
            className="text-xs font-bold uppercase tracking-[0.12em] underline hover:text-rust"
          >
            Full Shipping &amp; Returns
          </Link>
        </div>

        <FaqAccordion items={FAQS} />
      </section>
    </div>
  );
}
