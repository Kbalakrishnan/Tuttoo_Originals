import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { FAN_COLLECTIONS } from "@/data/fan-collections";

type FanCollection = (typeof FAN_COLLECTIONS)[number];

export function FanCollectionLanding({
  collection,
}: {
  collection: FanCollection;
}) {
  return (
    <main className="bg-cream">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted mb-6"
        >
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-ink">Shop</Link>
          <span>/</span>
          <span className="text-ink">{collection.title}</span>
        </nav>

        <div className="grid overflow-hidden rounded-sm border border-border-soft bg-white lg:grid-cols-2">
          <div className="relative min-h-[300px] sm:min-h-[430px]">
            <Image
              src={collection.image}
              alt={`Tuttoo Originals ${collection.title} fan collection`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-transparent to-transparent" />
            <span
              className="absolute bottom-5 left-5 px-3 py-1.5 bg-cream text-ink text-[11px] font-bold uppercase tracking-[0.14em]"
              style={{ borderLeft: `4px solid ${collection.accent}` }}
            >
              Fan edit • Original designs
            </span>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
            <p
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]"
              style={{ color: collection.accent }}
            >
              <Sparkles className="h-4 w-4" />
              Tuttoo Originals • Cinema culture
            </p>
            <h1 className="mt-4 font-display text-5xl sm:text-6xl font-bold uppercase leading-[0.94] tracking-tight text-ink">
              {collection.title}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
              {collection.subtitle}
            </p>
            <div className="mt-8 border-y border-border-soft py-5">
              <p className="text-sm font-semibold text-ink">
                The first fan edit is being curated.
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                We’re preparing original cinema-inspired pieces for this collection.
                Browse the current Tamil cinema range while the edit takes shape.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/collections/tamil"
                className="inline-flex items-center gap-2 bg-charcoal px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-rust"
              >
                Shop Tamil cinema <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/collections/kids"
                className="inline-flex items-center gap-2 border border-border-soft bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:border-charcoal"
              >
                Shop kids
              </Link>
            </div>
            <p className="mt-5 text-[11px] leading-relaxed text-muted">
              Adult tees have a relaxed unisex fit. Product availability and final
              prices are confirmed at Shopify checkout for your destination.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
