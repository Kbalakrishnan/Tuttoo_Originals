import type { Product, PromoCode } from "@/types/store";

export const FREE_SHIPPING_THRESHOLD = {
  PLN: 220,
  EUR: 50,
} as const;

export const SHIPPING_RATES = {
  inpost: { PLN: 14, EUR: 0 },
  courierPL: { PLN: 19, EUR: 4.5 },
  courierEU: { PLN: 34, EUR: 7.9 },
} as const;

export const VALID_PROMO_CODES: PromoCode[] = [
  {
    code: "FIRSTDROP10",
    discountPct: 10,
    description: "10% off your first Tuttoo Originals drop",
  },
  {
    code: "CINEMA15",
    discountPct: 15,
    description: "15% off theatrical screening bundle orders",
  },
];

const DEFAULT_GPSR = {
  manufacturer: "Tuttoo Originals Sp. z o.o. (placeholder — update before launch)",
  address: "ul. Mokotowska 00/00, 00-542 Warszawa, Poland",
  email: "safety@tuttoooriginals.eu",
  origin: "Printed & dispatched in Poland, EU (blank ethically sourced)",
};

const ADULT_PRODUCTS: Product[] = [
  {
    id: "sku-001",
    slug: "hukum-mode-round-2-oversized-tee",
    sku: "TO-TM-001",
    title: "Hukum Mode: Round 2 Oversized Tee",
    subtitle: "Retro distressed white & gold sunglasses and whistle motif",
    language: "Tamil",
    dropLabel: "DROP 01",
    category: "t-shirts",
    categories: ["t-shirts"],
    availability: "in-stock",
    pricePLN: 109,
    priceEUR: 25.99,
    featured: true,
    isNew: true,
    rating: 4.9,
    reviewCount: 42,
    badge: "Bestseller",
    description:
      "A heavyweight tribute to timeless mass-cinema entrances without a single borrowed face or logo. Cut in a relaxed European boxy silhouette with dropped shoulders and a crisp distressed sunglasses-and-whistle chest graphic printed in warm cream and Cinema Gold.",
    designStory:
      "Inspired by midnight first-day-first-show energy from Chennai to Warsaw's Kinoteka. We stripped it down to two icons every fan hears in their head before the interval card hits.",
    colors: [
      { name: "Matte Black", hex: "#141414", image: "/images/product-hukum-tee.jpg" },
      { name: "Washed Charcoal", hex: "#2F2F2F", image: "/images/product-hukum-tee.jpg" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/product-hukum-tee.jpg", "/images/hero-editorial.jpg"],
    specs: {
      material: "100% combed organic ring-spun cotton",
      weightOrVolume: "200 GSM heavyweight jersey",
      fitOrFinish: "EU relaxed boxy oversized fit, dropped shoulder, ribbed 2.2cm collar",
      printMethod: "Soft-hand water-based DTF screen transfer (crack-resistant)",
      care: [
        "Wash inside out at 30°C with similar colors",
        "Do not tumble dry or bleach",
        "Iron on reverse side, avoiding graphic area",
      ],
    },
    gpsr: {
      ...DEFAULT_GPSR,
      batchRef: "TO-2026-D01-TM01",
    },
    bundleCrossSellSlug: "pure-mass-no-filter-tee-mug",
    bundleDiscountPct: 15,
  },
  {
    id: "sku-002",
    slug: "pure-mass-no-filter-tee-mug",
    sku: "TO-TM-002",
    title: "Pure Mass. No Filter. Tee & Mug",
    subtitle: "Minimalist gold-line fluted tea/coffee glass vector",
    language: "Tamil",
    dropLabel: "DROP 01",
    category: "bundles",
    categories: ["t-shirts", "mugs", "bundles"],
    availability: "in-stock",
    pricePLN: 109,
    priceEUR: 25.99,
    featured: true,
    isNew: true,
    rating: 5.0,
    reviewCount: 31,
    badge: "Bundle & Save 15%",
    description:
      "The morning ritual meets late-night matinee culture. Choose the 200 GSM oversized tee, the matte black 330 ml ceramic mug, or lock both together as a matched collector's bundle for 15% off.",
    designStory:
      "Drawn with a single calibrated gold stroke, the classic fluted glass tumbler honors roadside filter-coffee debates after a three-hour theatrical ride.",
    colors: [
      { name: "Matte Black", hex: "#141414", image: "/images/product-puremass-tee.svg" },
      { name: "Mug Edition", hex: "#1F1F1F", image: "/images/product-puremass-mug.svg" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/product-puremass-tee.svg", "/images/product-puremass-mug.svg"],
    variantOptions: [
      {
        id: "tee",
        label: "Oversized Tee (200 GSM)",
        category: "t-shirts",
        pricePLN: 109,
        priceEUR: 25.99,
        sizes: ["S", "M", "L", "XL", "XXL"],
        weightLabel: "200 GSM Cotton",
      },
      {
        id: "mug",
        label: "Ceramic Mug (330 ml)",
        category: "mugs",
        pricePLN: 55,
        priceEUR: 12.99,
        sizes: ["One Size"],
        weightLabel: "330 ml Matte Ceramic",
      },
      {
        id: "bundle",
        label: "Tee + Mug Bundle (15% Off)",
        category: "bundles",
        pricePLN: 139,
        priceEUR: 32.99,
        compareAtPLN: 164,
        compareAtEUR: 38.98,
        sizes: ["S", "M", "L", "XL", "XXL"],
        weightLabel: "200 GSM Tee + 330 ml Mug",
      },
    ],
    specs: {
      material: "100% combed cotton tee / Lead-free matte stoneware ceramic mug",
      weightOrVolume: "200 GSM jersey • 330 ml (11 oz) mug",
      fitOrFinish: "EU oversized drape • Satin matte exterior glaze",
      printMethod: "Metallic-tone Cinema Gold water-based print / Kiln-cured sublimation",
      care: [
        "Tee: wash inside out at 30°C, hang dry",
        "Mug: dishwasher-safe up to 60°C & microwave-safe",
        "Ships in crush-proof recyclable Polish kraft box",
      ],
    },
    gpsr: {
      ...DEFAULT_GPSR,
      batchRef: "TO-2026-D01-TM02",
    },
    bundleCrossSellSlug: "hukum-mode-round-2-oversized-tee",
    bundleDiscountPct: 15,
  },
  {
    id: "sku-003",
    slug: "oct-2-3-alibi-oversized-tee",
    sku: "TO-ML-001",
    title: "OCT 2 • 3 Alibi Oversized Tee",
    subtitle: "Vintage calendar tear-off stamped OCT 2•3 with tiny cassette icon",
    language: "Malayalam",
    dropLabel: "DROP 01",
    category: "t-shirts",
    categories: ["t-shirts"],
    availability: "in-stock",
    pricePLN: 109,
    priceEUR: 25.99,
    featured: true,
    isNew: false,
    rating: 4.9,
    reviewCount: 38,
    badge: "Cult Classic",
    description:
      "If you know, you already have your story straight. Dyed in deep monsoon forest green and finished with a vintage cream tear-off calendar stamp and a micro gold cassette reel underneath.",
    designStory:
      "A quiet nod to the sharpest thriller alibi in modern Malayalam cinema—minimal enough for a Kraków café, unmistakable across the queue at a screening night.",
    colors: [
      { name: "Forest Green", hex: "#1F3B2E", image: "/images/product-oct-tee.jpg" },
      { name: "Matte Black", hex: "#141414", image: "/images/product-oct-tee.jpg" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/product-oct-tee.jpg", "/images/drop-banner.jpg"],
    specs: {
      material: "100% combed organic ring-spun cotton",
      weightOrVolume: "200 GSM heavyweight jersey",
      fitOrFinish: "EU relaxed boxy oversized fit, shoulder-to-shoulder taping",
      printMethod: "High-opacity vintage cream & gold matte DTF print",
      care: [
        "Wash inside out at 30°C",
        "Line dry away from direct radiator heat",
        "Do not iron directly on print",
      ],
    },
    gpsr: {
      ...DEFAULT_GPSR,
      batchRef: "TO-2026-D01-ML01",
    },
    bundleCrossSellSlug: "bhaiyya-energy-only-matte-mug",
    bundleDiscountPct: 15,
  },
  {
    id: "sku-004",
    slug: "billion-bros-alumni-tee",
    sku: "TO-ML-002",
    title: "Billion Bros Alumni Tee",
    subtitle: "Retro college crest with crossed tea glasses and cricket bat",
    language: "Malayalam",
    dropLabel: "DROP 01",
    category: "t-shirts",
    categories: ["t-shirts"],
    availability: "in-stock",
    pricePLN: 109,
    priceEUR: 25.99,
    featured: true,
    isNew: true,
    rating: 4.8,
    reviewCount: 24,
    description:
      "Varsity streetwear built for hostel legends and weekend cricket captains. Our deep navy heavyweight tee sports an embroidered-look retro collegiate crest uniting crossed tea glasses, a willow bat, and a clean laurel wreath.",
    designStory:
      "Made for every diaspora friend group in Wrocław, Gdańsk, Berlin, and Amsterdam that still argues over chai about the golden era of buddy-comedy cinema.",
    colors: [
      { name: "Navy", hex: "#1B263B", image: "/images/product-billion-tee.jpg" },
      { name: "Off-White", hex: "#EAE6DC", image: "/images/product-billion-tee.jpg" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/product-billion-tee.jpg", "/images/hero-editorial.jpg"],
    specs: {
      material: "100% combed organic ring-spun cotton",
      weightOrVolume: "200 GSM heavyweight jersey",
      fitOrFinish: "EU relaxed boxy fit with vintage pre-shrunk wash",
      printMethod: "Fine-line cream & Cinema Gold soft-touch transfer",
      care: [
        "Machine wash cold (30°C) inside out",
        "Wash dark navy separately on first cycle",
        "Do not tumble dry",
      ],
    },
    gpsr: {
      ...DEFAULT_GPSR,
      batchRef: "TO-2026-D01-ML02",
    },
    bundleCrossSellSlug: "pure-mass-no-filter-tee-mug",
    bundleDiscountPct: 15,
  },
  {
    id: "sku-005",
    slug: "first-ball-last-stand-tee",
    sku: "TO-TE-001",
    title: "First Ball. Last Stand. Tee",
    subtitle: "Distressed wooden cricket bat silhouette over red-earth dust lines",
    language: "Telugu",
    dropLabel: "DROP 01",
    category: "t-shirts",
    categories: ["t-shirts"],
    availability: "in-stock",
    pricePLN: 109,
    priceEUR: 25.99,
    featured: true,
    isNew: true,
    rating: 4.9,
    reviewCount: 29,
    badge: "Limited Color",
    description:
      "Cut in our signature Terracotta Rust dye, honoring rural stadium grit and underdog heartbeats. A stark distressed willow bat rises above layered red-earth horizon lines in charcoal and bone-white.",
    designStory:
      "Inspired by the dusty twilight grounds where regional epics turn a single match into folklore. Zero clichés—pure silhouette, texture, and warmth.",
    colors: [
      { name: "Rust", hex: "#A64B33", image: "/images/product-firstball-tee.svg" },
      { name: "Matte Black", hex: "#141414", image: "/images/product-firstball-tee.svg" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/product-firstball-tee.svg", "/images/drop-banner.jpg"],
    specs: {
      material: "100% combed organic ring-spun cotton",
      weightOrVolume: "200 GSM heavyweight jersey",
      fitOrFinish: "EU oversized boxy fit, twin-needle sleeve & bottom hems",
      printMethod: "Distressed matte pigment transfer for zero plastic feel",
      care: [
        "Wash inside out at 30°C",
        "Keep away from optical brighteners",
        "Dry flat to preserve oversized drape",
      ],
    },
    gpsr: {
      ...DEFAULT_GPSR,
      batchRef: "TO-2026-D01-TE01",
    },
    bundleCrossSellSlug: "bhaiyya-energy-only-matte-mug",
    bundleDiscountPct: 15,
  },
  {
    id: "sku-006",
    slug: "royal-chaos-club-tee",
    sku: "TO-TE-002",
    title: "Royal Chaos Club Tee",
    subtitle: "Arched mansion doorway silhouette with crown icon",
    language: "Telugu",
    dropLabel: "DROP 01",
    category: "t-shirts",
    categories: ["t-shirts"],
    availability: "pre-order",
    releaseNote: "Pre-order ships within 7 business days from Warsaw.",
    pricePLN: 109,
    priceEUR: 25.99,
    featured: true,
    isNew: true,
    rating: 4.8,
    reviewCount: 19,
    badge: "Pre-Order",
    description:
      "Architectural elegance meets chaotic family-drama energy. Warm unbleached cream cotton paired with a crisp matte charcoal arched mansion doorway crowned in muted Cinema Gold.",
    designStory:
      "Every classic Telugu spectacle has a grand courtyard doorway where alliances shift over a single conversation. We turned that frame into gallery-grade streetwear.",
    colors: [
      { name: "Cream", hex: "#E8E2D2", image: "/images/product-royal-tee.jpg" },
      { name: "Sand", hex: "#D5C5A9", image: "/images/product-royal-tee.jpg" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/product-royal-tee.jpg", "/images/hero-editorial.jpg"],
    specs: {
      material: "100% combed organic ring-spun cotton",
      weightOrVolume: "200 GSM heavyweight jersey",
      fitOrFinish: "EU relaxed boxy fit, soft brushed handfeel",
      printMethod: "Fine architectural line-art DTF in Charcoal & Gold",
      care: [
        "Gentle cold wash inside out (30°C)",
        "Do not bleach",
        "Steam lightly on reverse side",
      ],
    },
    gpsr: {
      ...DEFAULT_GPSR,
      batchRef: "TO-2026-D01-TE02",
    },
    bundleCrossSellSlug: "pure-mass-no-filter-tee-mug",
    bundleDiscountPct: 15,
  },
  {
    id: "sku-007",
    slug: "dharma-and-dawn-tee",
    sku: "TO-HI-001",
    title: "Dharma & Dawn Tee",
    subtitle: "Minimalist fine-line golden bow-and-arrow arc over rising sun",
    language: "Hindi",
    dropLabel: "DROP 01",
    category: "t-shirts",
    categories: ["t-shirts"],
    availability: "pre-order",
    releaseNote: "Pre-order availability and dispatch timing are confirmed with the order.",
    pricePLN: 109,
    priceEUR: 25.99,
    featured: true,
    isNew: true,
    rating: 4.9,
    reviewCount: 27,
    badge: "Pre-Order",
    description:
      "Quiet conviction on warm desert sand. A geometric fine-line golden bow-and-arrow arc suspended above a minimalist sunrise horizon—engineered for fans of mythic cinema who prefer museum-grade restraint.",
    designStory:
      "Distilled to four lines and two arcs, this piece bridges timeless Indian epic storytelling with modern Nordic streetwear minimalism.",
    colors: [
      { name: "Sand", hex: "#D2C1A3", image: "/images/product-dharma-tee.jpg" },
      { name: "Cream", hex: "#E8E2D2", image: "/images/product-dharma-tee.jpg" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/product-dharma-tee.jpg", "/images/hero-editorial.jpg"],
    specs: {
      material: "100% combed organic ring-spun cotton",
      weightOrVolume: "200 GSM heavyweight jersey",
      fitOrFinish: "EU relaxed boxy fit, thick collar rib",
      printMethod: "Precision micro-line Cinema Gold & Charcoal print",
      care: [
        "Wash inside out at 30°C",
        "Air dry on a wide hanger",
        "Avoid direct iron heat on gold lines",
      ],
    },
    gpsr: {
      ...DEFAULT_GPSR,
      batchRef: "TO-2026-D01-HI01",
    },
    bundleCrossSellSlug: "bhaiyya-energy-only-matte-mug",
    bundleDiscountPct: 15,
  },
  {
    id: "sku-008",
    slug: "bhaiyya-energy-only-matte-mug",
    sku: "TO-HI-002",
    title: "Bhaiyya Energy Only Matte Mug",
    subtitle: "Distressed chalk-white geometric throne motif • 330 ml",
    language: "Hindi",
    dropLabel: "DROP 01",
    category: "mugs",
    categories: ["mugs"],
    availability: "in-stock",
    pricePLN: 59,
    priceEUR: 13.99,
    featured: true,
    isNew: false,
    rating: 4.9,
    reviewCount: 34,
    badge: "Desk Essential",
    description:
      "A commanding 330 ml matte black ceramic mug for Monday stand-ups and late-night watch parties. Featuring a stark distressed chalk-white geometric throne motif baked to survive daily dishwasher runs.",
    designStory:
      "Born for the friend who quietly runs the room. Heavy stoneware weight in the hand, subtle cinema reverence on your desk.",
    colors: [
      { name: "Matte Black", hex: "#141414", image: "/images/product-bhaiyya-mug.svg" },
    ],
    sizes: ["One Size"],
    images: ["/images/product-bhaiyya-mug.svg", "/images/drop-banner.jpg"],
    specs: {
      material: "Lead-free heavyweight stoneware ceramic",
      weightOrVolume: "330 ml (11 oz) • 360 g",
      fitOrFinish: "Soft-touch matte charcoal exterior, glossy interior wall",
      printMethod: "Kiln-cured chalk-white geometric transfer",
      care: [
        "Dishwasher-safe (top rack recommended for longest matte finish)",
        "Microwave-safe",
        "Packed in double-wall recyclable protective box",
      ],
    },
    gpsr: {
      ...DEFAULT_GPSR,
      batchRef: "TO-2026-D01-HI02",
    },
    bundleCrossSellSlug: "dharma-and-dawn-tee",
    bundleDiscountPct: 15,
  },
];

const UNISEX_ADULT_PRODUCTS: Product[] = ADULT_PRODUCTS.map((product) =>
  product.categories.includes("t-shirts")
    ? { ...product, audience: "unisex" }
    : product
);

const KIDS_SIZES: Product["sizes"] = [
  "2-3Y",
  "4-5Y",
  "6-7Y",
  "8-9Y",
  "10-11Y",
  "12-13Y",
];

const KIDS_TEE_PRODUCTS: Product[] = UNISEX_ADULT_PRODUCTS.filter(
  (product) => product.category === "t-shirts"
).map((product) => ({
  ...product,
  id: `kids-${product.id}`,
  slug: `kids-${product.slug}`,
  sku: product.sku.replace("TO-", "TO-KD-"),
  title: `Kids' ${product.title}`,
  subtitle: `Unisex kids' fit • ${product.subtitle}`,
  audience: "kids",
  pricePLN: product.pricePLN,
  priceEUR: product.priceEUR,
  sizes: KIDS_SIZES,
  description: `A kids' version of ${product.title}, printed on the same soft, heavyweight cotton. Designed as an easy-wearing unisex fit for young cinema fans.`,
  designStory: `${product.designStory} This kids' edition keeps the original artwork and adapts the fit and size range for younger fans.`,
  variantOptions: undefined,
  bundleCrossSellSlug: undefined,
  bundleDiscountPct: undefined,
  gpsr: {
    ...product.gpsr,
    batchRef: `${product.gpsr.batchRef}-KIDS`,
  },
}));

export const PRODUCTS: Product[] = [...UNISEX_ADULT_PRODUCTS, ...KIDS_TEE_PRODUCTS];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByLanguage(language: string): Product[] {
  return PRODUCTS.filter((p) => p.language.toLowerCase() === language.toLowerCase());
}

export function getProductsByCollection(slug: string): Product[] {
  const s = slug.toLowerCase();
  if (s === "all" || s === "drop-01") return PRODUCTS;
  if (s === "men" || s === "women") {
    return PRODUCTS.filter(
      (p) => p.audience !== "kids" && p.categories.includes("t-shirts")
    );
  }
  if (s === "kids") {
    return PRODUCTS.filter(
      (p) => p.audience === "kids" && p.categories.includes("t-shirts")
    );
  }
  if (s === "mugs-bundles" || s === "mugs-and-bundles") {
    return PRODUCTS.filter(
      (p) => p.categories.includes("mugs") || p.categories.includes("bundles")
    );
  }
  if (s === "t-shirts" || s === "mugs" || s === "bundles") {
    return PRODUCTS.filter((p) => p.categories.includes(s));
  }
  return getProductsByLanguage(s);
}
