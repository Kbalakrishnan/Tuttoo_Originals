import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Terms of Service (Regulamin)",
};

export default function TermsPage() {
  return (
    <LegalShell
      eyebrow="EU & Polish E-Commerce Law"
      title="Terms of Service (Regulamin)"
      updated="December 2026"
    >
      <h2>1. Seller Identity &amp; Scope</h2>
      <p>
        These Terms govern purchases made at Tuttoo Originals, operated by{" "}
        <strong>Tuttoo Originals Sp. z o.o. (placeholder)</strong>, registered in Warsaw,
        Poland. Catalog prices are shown in Polish Złoty (PLN) or Euro (EUR). The
        destination-specific price, taxes, shipping, and total are confirmed in Shopify
        checkout.
      </p>
      <h2>2. Orders, Pre-Orders &amp; Payment</h2>
      <ul>
        <li>Payment methods available for an order are presented in Shopify checkout.</li>
        <li>Delivery methods, rates, and applicable taxes are confirmed at checkout; dispatch estimates are provided with the order details.</li>
        <li>For UK orders, import VAT or duties may apply depending on the store&apos;s tax and fulfillment configuration.</li>
      </ul>
      <h2>3. Intellectual Property Disclaimer</h2>
      <p>
        Tuttoo Originals creates 100% original minimalist fan-culture artwork. Our
        products are <strong>not official merchandise</strong> and are not affiliated with,
        endorsed by, or sponsored by any movie studio, actor, or production house.
      </p>
      <h2>4. Complaints &amp; Statutory Warranty</h2>
      <p>
        Consumers enjoy a 2-year EU legal guarantee of conformity for manufacturing or
        print defects. Email <strong>orders@tuttoooriginals.eu</strong> with photos and your
        order ID — we reply within 24 hours.
      </p>
    </LegalShell>
  );
}
