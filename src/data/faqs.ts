export interface FaqItem {
  question: string;
  answer: string;
  category: "Shipping" | "Sizing" | "Returns" | "Safety";
}

export const FAQS: FaqItem[] = [
  {
    category: "Shipping",
    question: "How are delivery charges and taxes shown?",
    answer:
      "Shopify displays the available delivery options and final tax calculation for your selected destination before payment. UK import VAT or duties depend on the store's UK market and delivery configuration; review your final checkout total before ordering.",
  },
  {
    category: "Shipping",
    question: "When will my order arrive?",
    answer:
      "Delivery methods, rates, and estimated arrival times are shown in Shopify checkout for your selected country. Poland InPost options and EU/UK courier shipping must be enabled in the store's shipping profiles.",
  },
  {
    category: "Sizing",
    question: "How do the 200 GSM oversized tees fit?",
    answer:
      "Our cuts follow a relaxed European boxy oversized fit with dropped shoulders. Take your normal EU size for the editorial drape shown in lookbooks, or size down one step for a closer classic fit.",
  },
  {
    category: "Returns",
    question: "What is your EU return policy?",
    answer:
      "EU consumers generally have 14 calendar days from delivery to withdraw from a purchase. See the Shipping & Returns policy for instructions and contact the store about damaged or incorrect items.",
  },
  {
    category: "Safety",
    question: "Are the designs IP-safe and EU GPSR compliant?",
    answer:
      "Product safety and manufacturer details are shown on each product page. The current catalog includes placeholder business and traceability data that must be replaced and verified before launch.",
  },
];

export const SIZE_GUIDE_CM = [
  { size: "S", chest: "54", length: "69", shoulder: "52", height: "162–172" },
  { size: "M", chest: "57", length: "72", shoulder: "54", height: "170–179" },
  { size: "L", chest: "60", length: "74", shoulder: "56", height: "177–186" },
  { size: "XL", chest: "63", length: "76", shoulder: "58", height: "184–192" },
  { size: "XXL", chest: "66", length: "78", shoulder: "60", height: "190+" },
];

export const SIZE_GUIDE_IN = [
  { size: "S", chest: "21.3", length: "27.2", shoulder: "20.5", height: `5'4"–5'8"` },
  { size: "M", chest: "22.4", length: "28.3", shoulder: "21.3", height: `5'7"–5'10"` },
  { size: "L", chest: "23.6", length: "29.1", shoulder: "22.0", height: `5'10"–6'1"` },
  { size: "XL", chest: "24.8", length: "29.9", shoulder: "22.8", height: `6'0"–6'4"` },
  { size: "XXL", chest: "26.0", length: "30.7", shoulder: "23.6", height: `6'3"+` },
];

export const EU_COUNTRIES = [
  { code: "PL", name: "Poland", dial: "+48", hasInPost: true, hasIdeal: false, vatRate: 23 },
  { code: "DE", name: "Germany", dial: "+49", hasInPost: false, hasIdeal: false, vatRate: 19 },
  { code: "NL", name: "Netherlands", dial: "+31", hasInPost: false, hasIdeal: true, vatRate: 21 },
  { code: "CZ", name: "Czechia", dial: "+420", hasInPost: false, hasIdeal: false, vatRate: 21 },
  { code: "AT", name: "Austria", dial: "+43", hasInPost: false, hasIdeal: false, vatRate: 20 },
  { code: "FR", name: "France", dial: "+33", hasInPost: false, hasIdeal: false, vatRate: 20 },
  { code: "IE", name: "Ireland", dial: "+353", hasInPost: false, hasIdeal: false, vatRate: 23 },
  { code: "SE", name: "Sweden", dial: "+46", hasInPost: false, hasIdeal: false, vatRate: 25 },
  { code: "IT", name: "Italy", dial: "+39", hasInPost: false, hasIdeal: false, vatRate: 22 },
  { code: "ES", name: "Spain", dial: "+34", hasInPost: false, hasIdeal: false, vatRate: 21 },
  { code: "BE", name: "Belgium", dial: "+32", hasInPost: false, hasIdeal: false, vatRate: 21 },
  { code: "DK", name: "Denmark", dial: "+45", hasInPost: false, hasIdeal: false, vatRate: 25 },
] as const;
