"use client";

import { useState } from "react";
import Link from "next/link";
import { Film, ShieldCheck, Truck, CreditCard, ArrowRight, Check } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Subscription failed");
      setStatus("done");
      setMsg(data.message ?? "You're on the Drop 02 early-access list.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "Please enter a valid email.");
    }
  }

  return (
    <footer className="bg-charcoal text-cream border-t border-white/10">
      {/* Trust ribbon */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
          <div className="flex items-center gap-3">
            <Truck className="w-5 h-5 text-gold shrink-0" />
            <div>
              <p className="font-semibold uppercase tracking-wider">Dispatched from Poland</p>
              <p className="text-cream/65">Ships from Poland to Europe and the UK</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-gold shrink-0" />
            <div>
              <p className="font-semibold uppercase tracking-wider">Shopify checkout</p>
              <p className="text-cream/65">Available once your store is connected</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-gold shrink-0" />
            <div>
              <p className="font-semibold uppercase tracking-wider">EU &amp; UK information</p>
              <p className="text-cream/65">Returns, product safety, and market details</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand column */}
        <div className="md:col-span-4 space-y-5">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="w-8 h-8 bg-gold text-charcoal flex items-center justify-center rounded-sm">
              <Film className="w-4 h-4" />
            </span>
            <span className="font-display text-2xl font-bold tracking-[0.06em] uppercase">
              Tuttoo <span className="text-gold">Originals</span>
            </span>
          </Link>
          <p className="text-sm text-cream/70 leading-relaxed max-w-sm">
            Original cinema-culture tees and 330 ml matte mugs—printed and shipped
            from Poland to Europe and the UK.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-2.5 max-w-sm">
            <label htmlFor="footer-email" className="block text-[11px] uppercase tracking-[0.14em] text-gold font-semibold">
              First-Day Drop Alerts (code FIRSTDROP10)
            </label>
            <div className="flex gap-2">
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.eu"
                className="flex-1 bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/40 rounded-sm focus:outline-none focus:border-gold"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="bg-gold text-charcoal px-4 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider hover:bg-cream transition-colors inline-flex items-center gap-1 disabled:opacity-60"
              >
                {status === "done" ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
            {msg && (
              <p className={`text-xs ${status === "error" ? "text-rust" : "text-gold"}`}>
                {msg}
              </p>
            )}
          </form>
        </div>

        {/* Shop links */}
        <div className="md:col-span-2 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Shop</h3>
          <ul className="space-y-2.5 text-sm text-cream/75">
            <li><Link href="/shop" className="hover:text-cream transition-colors">All Products</Link></li>
            <li><Link href="/collections/tamil" className="hover:text-cream transition-colors">Tamil Cinema</Link></li>
            <li><Link href="/collections/malayalam" className="hover:text-cream transition-colors">Malayalam Cinema</Link></li>
            <li><Link href="/collections/telugu" className="hover:text-cream transition-colors">Telugu Cinema</Link></li>
            <li><Link href="/collections/hindi" className="hover:text-cream transition-colors">Hindi Cinema</Link></li>
            <li><Link href="/collections/exclusive" className="hover:text-cream transition-colors">Exclusive</Link></li>
            <li><Link href="/collections/mugs-bundles" className="hover:text-cream transition-colors">Mugs &amp; Bundles</Link></li>
          </ul>
        </div>

        {/* Brand links */}
        <div className="md:col-span-3 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold">House</h3>
          <ul className="space-y-2.5 text-sm text-cream/75">
            <li><Link href="/drops" className="hover:text-cream transition-colors">Upcoming Theatrical Drops</Link></li>
            <li><Link href="/about" className="hover:text-cream transition-colors">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-cream transition-colors">Contact &amp; Bulk Screening Sets</Link></li>
            <li><Link href="/checkout" className="hover:text-cream transition-colors">Checkout</Link></li>
          </ul>
        </div>

        {/* Legal & EU/UK information */}
        <div className="md:col-span-3 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Policies</h3>
          <ul className="space-y-2.5 text-sm text-cream/75">
            <li><Link href="/legal/shipping-returns" className="hover:text-cream transition-colors">Shipping &amp; 14-Day Returns</Link></li>
            <li><Link href="/legal/terms" className="hover:text-cream transition-colors">Terms of Service (Regulamin)</Link></li>
            <li><Link href="/legal/privacy" className="hover:text-cream transition-colors">Privacy Policy (GDPR / RODO)</Link></li>
            <li><Link href="/legal/gpsr" className="hover:text-cream transition-colors">EU GPSR Product Safety Notice</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-cream/50">
          <p>© {new Date().getFullYear()} Tuttoo Originals. Warsaw, Poland. Original cinema-culture designs.</p>
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {["Poland", "European Union", "United Kingdom", "Shopify checkout"].map((badge) => (
              <span
                key={badge}
                className="px-2 py-0.5 border border-white/15 rounded-[2px] text-[10px] tracking-wider uppercase text-cream/75"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
