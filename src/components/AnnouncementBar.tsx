"use client";

import { Truck } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="bg-charcoal text-cream text-[11px] sm:text-xs tracking-wide border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-center gap-2 text-center">
        <Truck className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
        <p className="truncate font-medium">
          Shipping from Poland to Europe &amp; the UK{" "}
          <span className="text-gold mx-1.5">•</span>
          <span className="text-gold font-semibold">Secure Shopify checkout</span>
        </p>
      </div>
    </div>
  );
}
