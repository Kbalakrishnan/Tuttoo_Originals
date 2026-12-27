import Link from "next/link";
import type { ReactNode } from "react";

interface LegalLayoutProps {
  title: string;
  eyebrow: string;
  updated: string;
  children: ReactNode;
}

const LEGAL_LINKS = [
  { href: "/legal/privacy", label: "Privacy Policy (GDPR / RODO)" },
  { href: "/legal/terms", label: "Terms of Service (Regulamin)" },
  { href: "/legal/shipping-returns", label: "Shipping & 14-Day Returns" },
  { href: "/legal/gpsr", label: "EU GPSR Safety Notice" },
];

export function LegalShell({ title, eyebrow, updated, children }: LegalLayoutProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex flex-wrap gap-2 mb-8">
        {LEGAL_LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="px-3 py-1.5 bg-surface border border-border-soft rounded-sm text-xs font-semibold hover:bg-charcoal hover:text-cream transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>

      <article className="space-y-6">
        <header className="space-y-2 pb-6 border-b border-border-soft">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust">
            {eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
            {title}
          </h1>
          <p className="text-xs text-muted">Last updated: {updated} • Template — have EU legal counsel review before launch</p>
        </header>

        <div className="space-y-6 text-sm text-muted leading-relaxed [&_h2]:font-display [&_h2]:text-xl [&_h2]:uppercase [&_h2]:font-bold [&_h2]:text-ink [&_h2]:pt-3 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5">
          {children}
        </div>
      </article>
    </div>
  );
}
