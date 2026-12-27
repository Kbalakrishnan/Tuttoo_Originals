import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Privacy Policy (GDPR / RODO)",
};

export default function PrivacyPage() {
  return (
    <LegalShell
      eyebrow="EU GDPR / Polish RODO"
      title="Privacy Policy"
      updated="December 2026"
    >
      <h2>1. Data Controller</h2>
      <p>
        The controller of personal data processed via Tuttoo Originals is{" "}
        <strong>Tuttoo Originals Sp. z o.o. (placeholder)</strong>, ul. Mokotowska 00/00,
        00-542 Warszawa, Poland, NIP: PL0000000000, contact:{" "}
        <strong>privacy@tuttoooriginals.eu</strong>.
      </p>
      <h2>2. Purposes &amp; Legal Basis (Art. 6 GDPR)</h2>
      <ul>
        <li>
          <strong>Order fulfillment &amp; delivery</strong> through Shopify and the
          delivery services configured by the store — Art. 6(1)(b) GDPR (performance of
          contract).
        </li>
        <li>
          <strong>Accounting &amp; VAT invoicing</strong> under Polish tax law — Art.
          6(1)(c) GDPR (legal obligation).
        </li>
        <li>
          <strong>Checkout and payment processing</strong> through Shopify and the
          payment providers enabled by the store — Art. 6(1)(b) GDPR. Payment details are
          entered at Shopify checkout.
        </li>
        <li>
          <strong>Drop alert emails</strong> — Art. 6(1)(a) GDPR (consent; withdraw
          anytime).
        </li>
      </ul>
      <h2>3. Retention Period &amp; Rights</h2>
      <p>
        Transaction records are retained for 5 tax years per Polish accounting regulations.
        Under GDPR/RODO you have the right to access, rectify, erase, restrict, or port
        your data, and to lodge a complaint with the President of the Personal Data
        Protection Office (<strong>UODO</strong>, ul. Stawki 2, Warszawa).
      </p>
    </LegalShell>
  );
}
