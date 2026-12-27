import type { DropEvent } from "@/types/store";

export const DROP_EVENTS: DropEvent[] = [
  {
    id: "drop-01",
    code: "DROP 01",
    title: "The Opening Weekend Capsule",
    language: "Tamil",
    releaseDate: "2026-12-20T18:00:00Z",
    windowLabel: "LIVE NOW • EU-WIDE DISPATCH",
    cities: ["Warsaw", "Kraków", "Wrocław", "Berlin", "Prague"],
    teaser:
      "8 minimalist silhouettes celebrating Tamil, Malayalam, Telugu & Hindi cinema culture. Printed on heavyweight 200 GSM cotton & matte ceramic in Poland.",
    status: "live",
    image: "/images/hero-editorial.jpg",
    linkedSlugs: [
      "hukum-mode-round-2-oversized-tee",
      "pure-mass-no-filter-tee-mug",
      "oct-2-3-alibi-oversized-tee",
      "first-ball-last-stand-tee",
    ],
  },
  {
    id: "drop-02",
    code: "DROP 02",
    title: "Midnight Matinee — Pongal / Sankranti Edition",
    language: "Telugu",
    releaseDate: "2027-01-14T17:00:00+01:00",
    windowLabel: "JAN 14, 2027 • PRE-ORDER OPENS",
    cities: ["Warsaw", "Kraków", "Gdańsk", "Amsterdam", "Vienna"],
    teaser:
      "Strictly limited 220 GSM boxy heavyweight tees and collector ticket-sleeve mugs tied to the January theatrical release weekend across Poland & Central Europe.",
    status: "upcoming",
    image: "/images/drop-banner.jpg",
    linkedSlugs: ["royal-chaos-club-tee", "first-ball-last-stand-tee"],
  },
  {
    id: "drop-03",
    code: "DROP 03",
    title: "Monsoon Noir & Courtyard Classics",
    language: "Malayalam",
    releaseDate: "2027-02-19T17:00:00+01:00",
    windowLabel: "FEB 19, 2027 • EARLY ACCESS WAITLIST",
    cities: ["Warsaw", "Poznań", "Munich", "Dublin", "Stockholm"],
    teaser:
      "Understated dark-olive, charcoal, and navy archival pieces honoring quiet psychological thrillers and nostalgic college dramas.",
    status: "waitlist",
    image: "/images/product-oct-tee.jpg",
    linkedSlugs: ["oct-2-3-alibi-oversized-tee", "billion-bros-alumni-tee"],
  },
  {
    id: "drop-04",
    code: "DROP 04",
    title: "Epic Horizons — Spring Festival Capsule",
    language: "Hindi",
    releaseDate: "2027-03-26T17:00:00+01:00",
    windowLabel: "MAR 26, 2027 • EARLY ACCESS WAITLIST",
    cities: ["Warsaw", "Łódź", "Frankfurt", "Paris", "Milan"],
    teaser:
      "Fine-line gold foil emblems on sand and bone 220 GSM cotton inspired by grand mythological arcs and late-night chai table debates.",
    status: "waitlist",
    image: "/images/product-dharma-tee.jpg",
    linkedSlugs: ["dharma-and-dawn-tee", "bhaiyya-energy-only-matte-mug"],
  },
];

export const COLLECTIONS_META = [
  {
    slug: "tamil",
    title: "Tamil",
    subtitle: "Filter coffee, sharp silhouettes & midnight whistle energy",
    image: "/images/product-hukum-tee.jpg",
    accent: "#D4A853",
  },
  {
    slug: "malayalam",
    title: "Malayalam",
    subtitle: "Subtle thriller callbacks & campus nostalgia in deep tones",
    image: "/images/product-oct-tee.jpg",
    accent: "#2D5A45",
  },
  {
    slug: "telugu",
    title: "Telugu",
    subtitle: "Red-earth grit, courtyard grandeur & unapologetic scale",
    image: "/images/product-firstball-tee.svg",
    accent: "#A64B33",
  },
  {
    slug: "hindi",
    title: "Hindi",
    subtitle: "Mythic fine-line geometry & commanding matte deskware",
    image: "/images/product-dharma-tee.jpg",
    accent: "#C2A16B",
  },
  {
    slug: "mugs-bundles",
    title: "Mugs & Bundles",
    subtitle: "330 ml matte stoneware & matched tee sets with 15% off",
    image: "/images/product-puremass-mug.svg",
    accent: "#141414",
  },
] as const;
