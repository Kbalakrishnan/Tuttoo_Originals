import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Shipping, UK Imports & Returns",
};

export default function ShippingReturnsPage() {
  return (
    <LegalShell
      eyebrow="Shopify checkout • Poland • Europe • UK"
      title="Shipping & Returns"
      updated="December 2026"
    >
      <h2>1. Shipping Methods, Rates &amp; Delivery Estimates</h2>
      <p>
        Shopify checkout shows the delivery methods, shipping charges, and estimated
        delivery windows available for the address you enter. Poland, EU, and UK shipping
        destinations must be enabled in the store&apos;s Shopify Markets and shipping
        profiles before orders can be accepted.
      </p>
      <h2>2. UK VAT &amp; Import Duties</h2>
      <p>
        The United Kingdom is outside the EU. UK VAT, customs duties, and any carrier
        collection charges depend on the shipment, applicable law, and the store&apos;s
        Shopify tax and delivery configuration. Review the final checkout total and
        delivery terms before paying; contact the store if a charge is not clear.
      </p>
      <h2>3. EU Right of Withdrawal</h2>
      <p>
        In compliance with EU Consumer Rights Directive 2011/83/EU and the Polish Act on
        Consumer Rights, you may withdraw from your purchase within <strong>14 calendar
        days</strong> of receiving the goods without giving a reason.
      </p>
      <ul>
        <li>Contact the store using the details on your order confirmation for return instructions.</li>
        <li>Consumers may be responsible for diminished value resulting from handling beyond what is necessary to assess the goods.</li>
        <li>Contact the store promptly about transit damage or an incorrect item.</li>
      </ul>
      <p>
        UK orders are subject to the consumer rights and return terms that apply to the
        buyer&apos;s location. Confirm the final UK returns policy with qualified counsel
        before launch.
      </p>
    </LegalShell>
  );
}
