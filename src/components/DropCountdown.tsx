"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Bell } from "lucide-react";

interface DropCountdownProps {
  targetDateIso: string;
  compact?: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function DropCountdown({ targetDateIso, compact = false }: DropCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    setTimeLeft(getTimeLeft(targetDateIso));
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDateIso));
    }, 1000);
    return () => clearInterval(id);
  }, [targetDateIso]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "drop-countdown" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to subscribe");
      setState("done");
      setMsg(data.message ?? "Reminder locked! Check your inbox before opening weekend.");
      setEmail("");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Could not save email.");
    }
  }

  const tiles = [
    { label: "Days", value: timeLeft?.days ?? 0 },
    { label: "Hrs", value: timeLeft?.hours ?? 0 },
    { label: "Min", value: timeLeft?.minutes ?? 0 },
    { label: "Sec", value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <div className="space-y-5">
      <div className={`grid grid-cols-4 gap-2 sm:gap-3 ${compact ? "max-w-xs" : "max-w-sm"}`}>
        {tiles.map((t) => (
          <div
            key={t.label}
            className="bg-black/50 backdrop-blur-sm border border-gold/30 rounded-sm py-2.5 sm:py-3 text-center"
          >
            <div className="font-display text-2xl sm:text-3xl font-bold text-gold tabular-nums leading-none">
              {timeLeft ? String(t.value).padStart(2, "0") : "--"}
            </div>
            <div className="text-[10px] uppercase tracking-[0.14em] text-cream/70 mt-1">
              {t.label}
            </div>
          </div>
        ))}
      </div>

      {!compact && (
        <form onSubmit={onSubmit} className="space-y-2 max-w-md">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Bell className="w-4 h-4 text-gold/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for Drop 02 early access"
                className="w-full bg-cream/10 backdrop-blur-sm border border-white/25 pl-10 pr-3.5 py-3 text-sm text-cream placeholder:text-cream/60 rounded-sm focus:outline-none focus:border-gold"
              />
            </div>
            <button
              type="submit"
              disabled={state === "loading"}
              className="bg-gold text-charcoal px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:bg-cream transition-colors inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
            >
              {state === "done" ? (
                <>
                  Locked In <Check className="w-4 h-4" />
                </>
              ) : (
                <>
                  Notify Me <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
          {msg && (
            <p className={`text-xs ${state === "error" ? "text-rust" : "text-gold"}`}>
              {msg}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
