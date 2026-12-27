import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "EU GPSR Product Safety Notice",
};

export default function GpsrPage() {
  return (
    <LegalShell
      eyebrow="Regulation (EU) 2023/988"
      title="EU GPSR Safety Notice"
      updated="December 2026"
    >
      <h2>1. Responsible EU Economic Operator</h2>
      <ul>
        <li><strong>Legal Name:</strong> Tuttoo Originals Sp. z o.o. (placeholder — update before launch)</li>
        <li><strong>Registered Address:</strong> ul. Mokotowska 00/00, 00-542 Warszawa, Poland</li>
        <li><strong>Product Safety Email:</strong> safety@tuttoooriginals.eu</li>
        <li><strong>Batch Traceability:</strong> Printed on inner hang-tag / parcel invoice and shown on every PDP (format: TO-2026-D01-XXXX).</li>
      </ul>
      <h2>2. Material &amp; Ink Safety</h2>
      <p>
        Oversized T-shirts use 100% combed organic ring-spun cotton (200 GSM) with
        water-based, phthalate-free DTF pigment transfers. Matte black 330 ml stoneware
        ceramic mugs are lead-free, cadmium-free, food-contact safe, and dishwasher-safe
        up to 60°C.
      </p>
      <h2>3. Safe Usage &amp; Warnings</h2>
      <ul>
        <li><strong>Apparel:</strong> Keep away from open flame. Wash at 30°C inside out to preserve pigment finish.</li>
        <li><strong>Ceramic Mugs:</strong> Handle hot beverages carefully. Exterior may warm after prolonged microwave use. Keep out of reach of infants.</li>
        <li><strong>Packaging:</strong> Keep recyclable mailer polybags away from babies and young children to avoid risk of suffocation.</li>
      </ul>
    </LegalShell>
  );
}
