import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/products";
import { ACTIVE_CAMPAIGN } from "@/data/active-campaign";
import { FAN_COLLECTIONS } from "@/data/fan-collections";
import { COLLECTIONS_META, DROP_EVENTS } from "@/data/drops";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { FanCollectionLanding } from "@/components/FanCollectionLanding";
import type {
  CinemaLanguage,
  ProductAudience,
  ProductCategory,
} from "@/types/store";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

const SLUG_CONFIG: Record<
  string,
  {
    eyebrow: string;
    title: string;
    description: string;
    moodNote: string;
    heroImage: string;
    accentColor: string;
    lockedLanguage?: CinemaLanguage;
    lockedCategory?: ProductCategory;
    lockedAudience?: ProductAudience;
  }
> = {
  tamil: {
    eyebrow: "Archive 01 • Tamil Cinema",
    title: "Tamil Cinema Collection",
    description:
      "Distressed whistle & sunglasses nostalgia, minimalist filter-coffee tumblers, and heavyweight matte black streetwear built for midnight matinee energy.",
    moodNote: "Matte Black & Cinema Gold • 200 GSM / 330 ml",
    heroImage: "/images/product-hukum-tee.jpg",
    accentColor: "#D4A853",
    lockedLanguage: "Tamil",
  },
  malayalam: {
    eyebrow: "Archive 02 • Malayalam Cinema",
    title: "Malayalam Cinema Collection",
    description:
      "Deep forest green and varsity navy pieces nodding to razor-sharp thriller alibis and unforgettable hostel friendships — subtle in a Kraków café, unmistakable at a screening.",
    moodNote: "Forest Green & Varsity Navy • 200 GSM Boxy Fit",
    heroImage: "/images/product-oct-tee.jpg",
    accentColor: "#3D8060",
    lockedLanguage: "Malayalam",
  },
  telugu: {
    eyebrow: "Archive 03 • Telugu Cinema",
    title: "Telugu Cinema Collection",
    description:
      "Terracotta rust grit and warm cream architectural courtyard motifs cut in a relaxed European oversized silhouette.",
    moodNote: "Terracotta Rust & Heritage Cream • 200 GSM",
    heroImage: "/images/product-royal-tee.jpg",
    accentColor: "#A64B33",
    lockedLanguage: "Telugu",
  },
  hindi: {
    eyebrow: "Archive 04 • Hindi Cinema",
    title: "Hindi Cinema Collection",
    description:
      "Fine-line mythic horizons on warm desert sand cotton paired with stark geometric matte black stoneware.",
    moodNote: "Desert Sand & Matte Black • Tee & 330 ml Mug",
    heroImage: "/images/product-dharma-tee.jpg",
    accentColor: "#D4A853",
    lockedLanguage: "Hindi",
  },
  "mugs-bundles": {
    eyebrow: "Archive 05 • Deskware & Sets",
    title: "Mugs & Bundles",
    description:
      "330 ml dishwasher-safe matte ceramic mugs and matched Tee + Mug bundles with 15% savings built right in.",
    moodNote: "Lead-Free Stoneware • Crush-Proof PL Dispatch",
    heroImage: "/images/product-puremass-mug.svg",
    accentColor: "#D4A853",
  },
  "t-shirts": {
    eyebrow: "Category • Heavyweight Tees",
    title: "Heavyweight T-Shirts",
    description:
      "200 GSM combed organic cotton cut in a relaxed European boxy oversized fit with dropped shoulders.",
    moodNote: "EU Sizes S–XXL • Pre-Shrunk Jersey",
    heroImage: "/images/hero-editorial.jpg",
    accentColor: ACTIVE_CAMPAIGN.accentColor,
    lockedCategory: "t-shirts",
  },
  mugs: {
    eyebrow: "Category • Ceramic Ware",
    title: "Matte Ceramic Mugs",
    description:
      "330 ml (11 oz) lead-free stoneware mugs dispatched in crush-proof Polish packaging.",
    moodNote: "Dishwasher & Microwave Safe",
    heroImage: "/images/product-bhaiyya-mug.svg",
    accentColor: ACTIVE_CAMPAIGN.accentColor,
    lockedCategory: "mugs",
  },
  bundles: {
    eyebrow: "Category • Save 15%",
    title: "Collector Bundles",
    description: "Match an oversized tee with its paired matte ceramic mug and save 15%.",
    moodNote: "Automatic 15% Bundle Pricing",
    heroImage: "/images/drop-banner.jpg",
    accentColor: ACTIVE_CAMPAIGN.accentColor,
    lockedCategory: "bundles",
  },
  men: {
    eyebrow: "Unisex essentials • Adult collection",
    title: "Men",
    description:
      "Relaxed, unisex heavyweight tees in the same original cinema-inspired designs. Pick your fit and wear it your way.",
    moodNote: "Unisex fit • Sizes S–XXL",
    heroImage: "/images/hero-editorial.jpg",
    accentColor: ACTIVE_CAMPAIGN.accentColor,
    lockedCategory: "t-shirts",
    lockedAudience: "unisex",
  },
  women: {
    eyebrow: "Unisex essentials • Adult collection",
    title: "Women",
    description:
      "The same relaxed, unisex heavyweight tees and original cinema-inspired designs, curated for women who want an easy everyday fit.",
    moodNote: "Unisex fit • Sizes S–XXL",
    heroImage: "/images/hero-editorial.jpg",
    accentColor: ACTIVE_CAMPAIGN.accentColor,
    lockedCategory: "t-shirts",
    lockedAudience: "unisex",
  },
  kids: {
    eyebrow: "Little fans • Kids collection",
    title: "Kids",
    description:
      "Young fans get the same original cinema-inspired artwork, on a dedicated unisex kids' tee with age-based size options.",
    moodNote: "Kids' unisex fit • Sizes 2–13 years",
    heroImage: "/images/hero-editorial.jpg",
    accentColor: ACTIVE_CAMPAIGN.accentColor,
    lockedCategory: "t-shirts",
    lockedAudience: "kids",
  },
  exclusive: {
    eyebrow: "Fan Edits & Limited Drops",
    title: "Exclusive",
    description:
      "Limited-run theatrical drops and dedicated fan edits — Thalapathy, Thala, Thalaivar, and upcoming capsule releases in one place.",
    moodNote: "Limited Runs • Fan Edits & Theatrical Drops",
    heroImage: "/images/drop-banner.jpg",
    accentColor: ACTIVE_CAMPAIGN.accentColor,
  },
};

export async function generateStaticParams() {
  return [
    ...COLLECTIONS_META.map((c) => ({ slug: c.slug })),
    ...FAN_COLLECTIONS.map((collection) => ({ slug: collection.slug })),
    { slug: "t-shirts" },
    { slug: "mugs" },
    { slug: "bundles" },
    { slug: "men" },
    { slug: "women" },
    { slug: "kids" },
    { slug: "exclusive" },
  ];
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cfg = SLUG_CONFIG[slug.toLowerCase()];
  if (!cfg) {
    const fanCollection = FAN_COLLECTIONS.find(
      (collection) => collection.slug === slug.toLowerCase()
    );
    return fanCollection
      ? {
          title: `${fanCollection.title} Fan Edit`,
          description: fanCollection.subtitle,
        }
      : { title: "Collection" };
  }
  return { title: cfg.title, description: cfg.description };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const key = slug.toLowerCase();
  const cfg = SLUG_CONFIG[key];
  if (!cfg) {
    const fanCollection = FAN_COLLECTIONS.find(
      (collection) => collection.slug === key
    );
    if (!fanCollection) notFound();

    const fanProducts = PRODUCTS.filter((product) =>
      product.fanCollections?.includes(fanCollection.slug)
    );
    if (fanProducts.length === 0) {
      return <FanCollectionLanding collection={fanCollection} />;
    }

    return (
      <CatalogBrowser
        initialProducts={fanProducts}
        activeCollectionSlug={key}
        eyebrow={`Tamil cinema • ${fanCollection.title} fan edit`}
        title={`${fanCollection.title} Fan Edit`}
        description={fanCollection.subtitle}
        moodNote="Original designs • Adult unisex and kids' fits"
        heroImage={fanCollection.image}
        accentColor={fanCollection.accent}
      />
    );
  }

  const dropSlugs = new Set<string>(DROP_EVENTS.flatMap((d) => d.linkedSlugs));

  const items =
    key === "mugs-bundles"
      ? PRODUCTS.filter((p) => p.categories.includes("mugs") || p.categories.includes("bundles"))
      : key === "men" || key === "women"
        ? PRODUCTS.filter((p) => p.category === "t-shirts")
      : key === "kids"
        ? PRODUCTS.filter((p) => p.category === "t-shirts" && p.audience === "kids")
        : key === "exclusive"
          ? PRODUCTS.filter(
              (p) => (p.fanCollections?.length ?? 0) > 0 || dropSlugs.has(p.slug)
            )
          : PRODUCTS.filter((p) => p.audience !== "kids");

  return (
    <CatalogBrowser
      initialProducts={items}
      activeCollectionSlug={key}
      eyebrow={cfg.eyebrow}
      lockedLanguage={cfg.lockedLanguage}
      lockedCategory={cfg.lockedCategory}
      lockedAudience={cfg.lockedAudience}
      title={cfg.title}
      description={cfg.description}
      moodNote={cfg.moodNote}
      heroImage={cfg.heroImage}
      accentColor={cfg.accentColor}
    />
  );
}
