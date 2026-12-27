"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bell, Calendar, MapPin, ArrowRight, Check, MessageCircle } from "lucide-react";
import { DROP_EVENTS } from "@/data/drops";
import { DropCountdown } from "@/components/DropCountdown";

export default function DropsPage() {
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const [contact, setContact] = useState("");
  const [selectedDrop, setSelectedDrop] = useState("drop-02");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    if (!contact.trim()) return;
    setStatus("loading");
    try {
      const payload =
        channel === "email"
          ? { email: contact, dropId: selectedDrop, source: "drops-page" }
          : { whatsapp: contact, dropId: selectedDrop, source: "drops-page" };

      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Signup failed");
      setStatus("done");
      setMsg(data.message ?? "You're registered for early access!");
      setContact("");
    } catch (err) {
      setStatus("error");
      setMsg(err instanceof Error ? err.message : "Could not save alert.");
    }
  }

  return (
    <div className="bg-cream">
      {/* Header Banner */}
      <section className="bg-charcoal text-cream py-16 sm:py-20 film-grain relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block px-3 py-1 bg-gold text-charcoal text-[11px] font-bold uppercase tracking-[0.14em] rounded-sm">
              Release Calendar 2026–2027
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold uppercase leading-[0.95] tracking-tight">
              Theatrical Release <span className="text-gold">Drops</span>
            </h1>
            <p className="text-sm sm:text-base text-cream/80 max-w-xl leading-relaxed">
              Limited-run 200–220 GSM streetwear capsules timed to major Tamil,
              Malayalam, Telugu &amp; Hindi cinema weekends across Warsaw, Kraków,
              Wrocław, Berlin, Prague &amp; Amsterdam.
            </p>
          </div>

          {/* Early Access Signup Card */}
          <div className="lg:col-span-5 bg-white/5 border border-white/15 backdrop-blur-md p-6 rounded-sm space-y-4">
            <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-[0.14em]">
              <Bell className="w-4 h-4" /> Drop Alert Signup
            </div>

            <div className="grid grid-cols-2 gap-1.5 bg-black/40 p-1 rounded-sm">
              <button
                type="button"
                onClick={() => {
                  setChannel("email");
                  setContact("");
                }}
                className={`py-2 text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors ${
                  channel === "email" ? "bg-gold text-charcoal" : "text-cream/70"
                }`}
              >
                Email
              </button>
              <button
                type="button"
                onClick={() => {
                  setChannel("whatsapp");
                  setContact("");
                }}
                className={`py-2 text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors inline-flex items-center justify-center gap-1 ${
                  channel === "whatsapp" ? "bg-gold text-charcoal" : "text-cream/70"
                }`}
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </button>
            </div>

            <form onSubmit={handleSignup} className="space-y-3">
              <select
                value={selectedDrop}
                onChange={(e) => setSelectedDrop(e.target.value)}
                className="w-full bg-charcoal border border-white/20 px-3.5 py-2.5 text-xs text-cream rounded-sm focus:outline-none focus:border-gold"
              >
                {DROP_EVENTS.filter((d) => d.status !== "live").map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.code}: {d.title} ({d.language})
                  </option>
                ))}
              </select>

              <input
                type={channel === "email" ? "email" : "tel"}
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={
                  channel === "email"
                    ? "you@domain.eu"
                    : "+48 500 000 000 (WhatsApp)"
                }
                className="w-full bg-white/10 border border-white/25 px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/50 rounded-sm focus:outline-none focus:border-gold"
              />

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-gold text-charcoal py-3 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:bg-cream transition-colors inline-flex items-center justify-center gap-2"
              >
                {status === "done" ? (
                  <>
                    Alert Locked <Check className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Join Early Access <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
              {msg && (
                <p className={`text-xs ${status === "error" ? "text-rust" : "text-gold"}`}>
                  {msg}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Drops List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        {DROP_EVENTS.map((drop) => (
          <article
            key={drop.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-surface border border-border-soft rounded-sm overflow-hidden"
          >
            <div className="lg:col-span-5 relative min-h-[260px]">
              <Image
                src={drop.image}
                alt={drop.title}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <span
                className={`absolute top-4 left-4 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] rounded-[2px] ${
                  drop.status === "live"
                    ? "bg-gold text-charcoal"
                    : drop.status === "upcoming"
                    ? "bg-rust text-cream"
                    : "bg-charcoal text-cream"
                }`}
              >
                {drop.status === "live"
                  ? "Live Now"
                  : drop.status === "upcoming"
                  ? "Next Drop"
                  : "Waitlist"}
              </span>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-rust">
                  <span>{drop.code}</span>
                  <span>•</span>
                  <span>{drop.language}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-muted">
                    <Calendar className="w-3.5 h-3.5" /> {drop.windowLabel}
                  </span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-ink">
                  {drop.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed">{drop.teaser}</p>

                <div className="flex items-center gap-2 text-xs text-ink/80 pt-1">
                  <MapPin className="w-4 h-4 text-rust shrink-0" />
                  <span>{drop.cities.join(" • ")}</span>
                </div>
              </div>

              {drop.status === "upcoming" && (
                <DropCountdown targetDateIso={drop.releaseDate} compact />
              )}

              <div className="flex flex-wrap items-center gap-3">
                {drop.status === "live" ? (
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 bg-charcoal text-cream px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:bg-rust transition-colors"
                  >
                    Shop Drop 01 <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDrop(drop.id);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 bg-charcoal text-cream px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:bg-rust transition-colors"
                  >
                    Notify Me for {drop.code} <Bell className="w-4 h-4 text-gold" />
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
