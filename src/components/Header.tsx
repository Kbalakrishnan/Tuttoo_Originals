"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Film, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore, computeCartTotals } from "@/store/useStore";
import { useHydrated } from "@/lib/useHydrated";
import { cn } from "@/lib/format";
import { FAN_COLLECTIONS } from "@/data/fan-collections";

const EXCLUSIVE_LINKS = [
  ...FAN_COLLECTIONS.map((collection) => ({
    href: `/collections/${collection.slug}`,
    label: collection.title,
  })),
  { href: "/drops", label: "Drops" },
];

const NAV_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/collections/men", label: "Men" },
  { href: "/collections/women", label: "Women" },
  { href: "/collections/kids", label: "Kids" },
  { href: "/collections/exclusive", label: "Exclusive" },
];

export function Header() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const currency = useStore((s) => s.currency);
  const setCurrency = useStore((s) => s.setCurrency);
  const items = useStore((s) => s.items);
  const openCart = useStore((s) => s.openCart);
  const totalCount = hydrated ? computeCartTotals(items, null).totalCount : 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-200 border-b",
        scrolled
          ? "bg-cream/95 backdrop-blur-md border-border-soft"
          : "bg-cream border-border-soft"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu + Brand Wordmark */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 text-ink hover:text-rust transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link
            href="/"
            className="flex items-center gap-2 group shrink-0"
            aria-label="Tuttoo Originals home"
          >
            <span className="w-7 h-7 bg-rust text-cream flex items-center justify-center rounded-sm group-hover:bg-charcoal group-hover:text-gold transition-colors">
              <Film className="w-4 h-4" />
            </span>
            <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.06em] uppercase leading-none text-ink">
              Tuttoo <span className="text-gold-deep">Originals</span>
            </span>
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-4" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isExclusive = link.href === "/collections/exclusive";
            const active = isExclusive
              ? pathname.startsWith("/collections/exclusive") ||
                EXCLUSIVE_LINKS.some((sub) => pathname.startsWith(sub.href))
              : link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            if (isExclusive) {
              return (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    className={cn(
                      "inline-flex items-center gap-1 text-[10px] xl:text-[11px] uppercase tracking-[0.1em] font-semibold transition-colors relative py-1.5",
                      active ? "text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-rust" aria-hidden="true" />
                    {link.label}
                    <ChevronDown className="w-3 h-3 transition-transform duration-200 group-hover:rotate-180" />
                    {active && (
                      <motion.span
                        layoutId="header-active-underline"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-rust"
                      />
                    )}
                  </Link>
                  <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 absolute left-0 top-full pt-2 z-50">
                    <div className="min-w-[180px] bg-cream border border-border-soft rounded-sm shadow-lg py-1.5">
                      <Link
                        href="/collections/exclusive"
                        className={cn(
                          "block px-3.5 py-2 text-[11px] uppercase tracking-[0.1em] font-semibold transition-colors",
                          pathname === "/collections/exclusive"
                            ? "text-rust bg-surface"
                            : "text-ink hover:bg-surface hover:text-rust"
                        )}
                      >
                        All Exclusive
                      </Link>
                      <div className="my-1 border-t border-border-soft/70" />
                      {EXCLUSIVE_LINKS.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={cn(
                            "block px-3.5 py-2 text-[11px] uppercase tracking-[0.1em] font-semibold transition-colors",
                            pathname.startsWith(sub.href)
                              ? "text-rust bg-surface"
                              : "text-muted hover:bg-surface hover:text-ink"
                          )}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[10px] xl:text-[11px] uppercase tracking-[0.1em] font-semibold transition-colors relative py-1.5",
                  active ? "text-ink" : "text-muted hover:text-ink"
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gold"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Currency Toggle + Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="inline-flex items-center bg-surface border border-border-soft rounded-sm p-0.5 relative"
            role="group"
            aria-label="Select currency"
          >
            {(["PLN", "EUR"] as const).map((code) => {
              const selected = hydrated ? currency === code : code === "PLN";
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={cn(
                    "relative px-2.5 py-1 text-[11px] font-bold tracking-wider rounded-[2px] transition-colors z-10",
                    selected ? "text-cream" : "text-muted hover:text-ink"
                  )}
                  aria-pressed={selected}
                >
                  {selected && (
                    <motion.span
                      layoutId="currency-pill"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      className="absolute inset-0 bg-charcoal rounded-[2px] -z-10"
                    />
                  )}
                  {code}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-2 bg-charcoal text-cream px-3 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider hover:bg-rust transition-colors"
            aria-label={`Open shopping bag (${totalCount} items)`}
          >
            <ShoppingBag className="w-4 h-4 text-gold" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold bg-gold text-charcoal rounded-full">
              {totalCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-[82vw] max-w-xs bg-cream text-ink flex flex-col border-r border-border-soft shadow-2xl"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-border-soft">
                <span className="font-display text-lg font-bold tracking-[0.06em] uppercase">
                  Tuttoo <span className="text-gold-deep">Originals</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 text-ink hover:text-rust"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isExclusive = link.href === "/collections/exclusive";
                  const active = isExclusive
                    ? pathname.startsWith("/collections/exclusive") ||
                      EXCLUSIVE_LINKS.some((sub) => pathname.startsWith(sub.href))
                    : pathname.startsWith(link.href);
                  return (
                    <div key={link.href} className="border-b border-border-soft/60">
                      <Link
                        href={link.href}
                        className={cn(
                          "py-3 text-lg font-display uppercase tracking-wider flex items-center justify-between",
                          active ? "text-rust" : "text-ink hover:text-rust"
                        )}
                      >
                        {link.label}
                      </Link>
                      {isExclusive && (
                        <div className="pb-3 pl-3 flex flex-col gap-1.5">
                          {EXCLUSIVE_LINKS.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={cn(
                                "py-1 text-xs uppercase tracking-[0.12em] font-semibold",
                                pathname.startsWith(sub.href)
                                  ? "text-rust"
                                  : "text-muted hover:text-ink"
                              )}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
                <Link
                  href="/collections/mugs-bundles"
                  className="py-3 text-lg font-display uppercase tracking-wider border-b border-border-soft/60 text-ink hover:text-rust"
                >
                  Mugs &amp; Bundles
                </Link>
                <Link
                  href="/contact"
                  className="py-3 text-lg font-display uppercase tracking-wider border-b border-border-soft/60 text-ink hover:text-rust"
                >
                  Contact
                </Link>
              </div>

              <div className="p-5 bg-surface border-t border-border-soft text-xs text-muted space-y-2">
                <p className="font-semibold text-ink uppercase tracking-wider">
                  Made in Poland • PL, EU &amp; UK
                </p>
                <p>Select your destination at checkout for local shipping and tax details.</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
