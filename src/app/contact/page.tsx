"use client";

import { useState } from "react";
import { Mail, MapPin, Users, CheckCircle2, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [topic, setTopic] = useState<"support" | "wholesale">("support");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [quantity, setQuantity] = useState("20–50 units");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          name,
          email,
          city,
          quantity: topic === "wholesale" ? quantity : undefined,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to send message.");
      setStatus("done");
      setFeedback(data.message ?? "Message sent! We respond within 24 hours.");
      setName("");
      setEmail("");
      setCity("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Could not send message.");
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Left info */}
      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-rust">
            Say Hello • EU Support
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight">
            Contact &amp; Screening Bundles
          </h1>
          <p className="text-sm text-muted leading-relaxed">
            Questions about sizing, destination-specific delivery options, or custom
            bulk sets for an upcoming Indian movie screening night in Poland or Europe?
            Drop us a line.
          </p>
        </div>

        <div className="space-y-4 text-sm pt-2">
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-rust mt-0.5 shrink-0" />
            <div>
              <p className="font-bold text-ink">Support &amp; Orders</p>
              <p className="text-muted">hello@tuttoooriginals.eu (placeholder)</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-rust mt-0.5 shrink-0" />
            <div>
              <p className="font-bold text-ink">Dispatch Studio</p>
              <p className="text-muted">Warsaw, Masovian Voivodeship, Poland (EU)</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Users className="w-5 h-5 text-rust mt-0.5 shrink-0" />
            <div>
              <p className="font-bold text-ink">Community Screenings &amp; Wholesale</p>
              <p className="text-muted">
                Bulk discounts starting at 15+ tees or mugs for film clubs &amp; distributors
                across PL, DE, NL, CZ, AT &amp; FR.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="lg:col-span-7 bg-surface border border-border-soft rounded-sm p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-2 gap-2 bg-cream p-1 rounded-sm border border-border-soft">
          <button
            type="button"
            onClick={() => setTopic("support")}
            className={`py-2.5 text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors ${
              topic === "support" ? "bg-charcoal text-cream" : "text-muted hover:text-ink"
            }`}
          >
            Customer Support
          </button>
          <button
            type="button"
            onClick={() => setTopic("wholesale")}
            className={`py-2.5 text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors ${
              topic === "wholesale" ? "bg-charcoal text-cream" : "text-muted hover:text-ink"
            }`}
          >
            Screening / Bulk Inquiry
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-cream border border-border-soft px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-charcoal"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-cream border border-border-soft px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-charcoal"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">City &amp; Country</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Kraków, Poland"
                className="w-full bg-cream border border-border-soft px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-charcoal"
              />
            </div>
            {topic === "wholesale" && (
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Estimated Quantity</label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full bg-cream border border-border-soft px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-charcoal"
                >
                  <option>15–20 units</option>
                  <option>20–50 units</option>
                  <option>50–100 units</option>
                  <option>100+ units (distributor)</option>
                </select>
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-muted mb-1">Message *</label>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                topic === "wholesale"
                  ? "Tell us which movie weekend, city, and quantities you have in mind..."
                  : "How can we help with your order, sizing, or delivery?"
              }
              className="w-full bg-cream border border-border-soft px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus:border-charcoal"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-charcoal text-cream py-3.5 rounded-sm text-xs font-bold uppercase tracking-[0.14em] hover:bg-rust transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {status === "loading" ? "Sending..." : "Send Message"}
            <ArrowRight className="w-4 h-4 text-gold" />
          </button>

          {feedback && (
            <div
              className={`flex items-center gap-2 text-xs p-3 rounded-sm ${
                status === "error"
                  ? "bg-rust/10 text-rust border border-rust/25"
                  : "bg-gold/20 text-ink border border-gold/40"
              }`}
            >
              {status === "done" && <CheckCircle2 className="w-4 h-4 text-rust shrink-0" />}
              <span>{feedback}</span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
