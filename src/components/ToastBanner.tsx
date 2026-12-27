"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/store/useStore";

export function ToastBanner() {
  const toastMessage = useStore((s) => s.toastMessage);
  const clearToast = useStore((s) => s.clearToast);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => clearToast(), 2800);
    return () => clearTimeout(t);
  }, [toastMessage, clearToast]);

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] bg-charcoal text-cream border border-gold/40 px-4 py-2.5 rounded-sm shadow-xl flex items-center gap-2 text-xs font-medium max-w-[92vw]"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
