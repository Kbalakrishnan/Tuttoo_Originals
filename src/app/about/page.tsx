import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Globe, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Tuttoo Originals",
  description:
    "Born from the love of regional Indian cinema culture, designed with minimalist European streetwear restraint and dispatched from Poland.",
};

export default function AboutPage() {
  return (
    <div className="bg-cream">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust">
            Our Story • Warsaw, Poland
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tight">
            Cinema Memory, Cut for <span className="text-gold-deep">European</span> Streets.
          </h1>
          <p className="text-base text-muted leading-relaxed">
            Every fan living in Warsaw, Kraków, Wrocław, Berlin, or Amsterdam knows
            the struggle: you fly back home hoping to pack decent regional-cinema
            merch, or you order overseas and get hit with 3-week shipping, cracked
            plastic prints, and unexpected customs bills.
          </p>
          <p className="text-base text-muted leading-relaxed">
            <strong className="text-ink">Tuttoo Originals</strong> was built to fix
            that. We distill iconic feelings from Tamil, Malayalam, Telugu &amp; Hindi
            cinema into quiet, IP-safe geometric symbols—printed on heavyweight 200 GSM
            organic cotton and satin-matte stoneware, dispatched right out of Poland
            inside the European Union.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-charcoal text-cream px-6 py-3.5 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:bg-rust transition-colors"
            >
              Shop Drop 01 <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-charcoal text-charcoal px-6 py-3.5 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:bg-charcoal hover:text-cream transition-colors"
            >
              Screening Event Bundles
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative aspect-[4/3] rounded-sm overflow-hidden border border-border-soft">
          <Image
            src="/images/hero-editorial.jpg"
            alt="Tuttoo Originals editorial lookbook"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-charcoal text-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <Sparkles className="w-6 h-6 text-gold" />
            <h2 className="font-display text-2xl uppercase font-bold">100% IP-Safe Original Art</h2>
            <p className="text-sm text-cream/75 leading-relaxed">
              We never reproduce copyrighted stills, celebrity faces, or official studio
              wordmarks. Every design is original minimalist iconography drawn in-house.
            </p>
          </div>
          <div className="space-y-2">
            <Globe className="w-6 h-6 text-gold" />
            <h2 className="font-display text-2xl uppercase font-bold">Made in Poland</h2>
            <p className="text-sm text-cream/75 leading-relaxed">
              We design, print, and pack locally in Poland. Shopify checkout confirms
              delivery options and destination-specific charges for Poland, Europe, and the UK.
            </p>
          </div>
          <div className="space-y-2">
            <ShieldCheck className="w-6 h-6 text-gold" />
            <h2 className="font-display text-2xl uppercase font-bold">Built to Last</h2>
            <p className="text-sm text-cream/75 leading-relaxed">
              200–220 GSM combed cotton, ribbed collars that hold shape, soft-hand DTF
              pigment prints, and dishwasher-safe 330 ml stoneware ceramic mugs.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
