"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Ruler } from "lucide-react";
import { SIZE_GUIDE_CM, SIZE_GUIDE_IN } from "@/data/faqs";

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
  kids?: boolean;
}

export function SizeGuideModal({ open, onClose, kids = false }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const rows = unit === "cm" ? SIZE_GUIDE_CM : SIZE_GUIDE_IN;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={kids ? "Kids' Tee Size Guide" : "EU Oversized Fit Size Guide"}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl bg-cream text-ink border border-border-soft rounded-sm shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 bg-charcoal text-cream flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Ruler className="w-5 h-5 text-gold" />
                <div>
                  <h3 className="font-display text-lg uppercase tracking-wider font-bold">
                    {kids ? "Kids' Tee Size Guide" : "Size Guide — EU Oversized Fit"}
                  </h3>
                  <p className="text-[11px] text-cream/70">
                    {kids
                      ? "Unisex kids' tee • Age-based sizes"
                      : "200 GSM Heavyweight Boxy Tee • Measurements laid flat"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-cream/70 hover:text-gold"
                aria-label="Close size guide"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <p className="text-xs text-muted max-w-sm">
                  {kids
                    ? "Choose the age range that best matches the child. Check the product's size options before ordering."
                    : "Take your usual EU size for the relaxed dropped-shoulder streetwear drape, or size down once for a regular fit."}
                </p>
                {!kids && <div className="inline-flex bg-surface border border-border-soft rounded-sm p-0.5">
                  <button
                    type="button"
                    onClick={() => setUnit("cm")}
                    className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-[2px] ${
                      unit === "cm" ? "bg-charcoal text-cream" : "text-muted"
                    }`}
                  >
                    cm
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit("in")}
                    className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-[2px] ${
                      unit === "in" ? "bg-charcoal text-cream" : "text-muted"
                    }`}
                  >
                    in
                  </button>
                </div>}
              </div>

              {kids ? (
                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"].map((size) => (
                    <li
                      key={size}
                      className="border border-border-soft bg-surface px-3 py-2 text-sm font-semibold text-ink"
                    >
                      {size}
                    </li>
                  ))}
                </ul>
              ) : <div className="overflow-x-auto border border-border-soft rounded-sm">
                <table className="w-full text-sm text-left">
                  <thead className="bg-surface text-[11px] uppercase tracking-wider text-muted">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Size</th>
                      <th className="px-4 py-3 font-semibold">Chest ({unit})</th>
                      <th className="px-4 py-3 font-semibold">Length ({unit})</th>
                      <th className="px-4 py-3 font-semibold">Shoulder ({unit})</th>
                      <th className="px-4 py-3 font-semibold">Height ({unit})</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-soft">
                    {rows.map((r) => (
                      <tr key={r.size} className="hover:bg-surface/60">
                        <td className="px-4 py-2.5 font-bold text-ink">{r.size}</td>
                        <td className="px-4 py-2.5 text-muted">{r.chest}</td>
                        <td className="px-4 py-2.5 text-muted">{r.length}</td>
                        <td className="px-4 py-2.5 text-muted">{r.shoulder}</td>
                        <td className="px-4 py-2.5 text-muted">{r.height}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>}

              <p className="text-[11px] text-muted">
                {kids
                  ? "Age ranges are a starting point. Please confirm the garment measurements with the seller before purchase."
                  : "Tolerance ±1.5 cm due to pre-shrunk cotton garment finishing. Mugs are standard 330 ml (11 oz), height 9.5 cm × diameter 8.2 cm."}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
