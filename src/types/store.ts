export type Currency = "PLN" | "EUR";

export type CinemaLanguage = "Tamil" | "Malayalam" | "Telugu" | "Hindi";

export type ProductCategory = "t-shirts" | "mugs" | "bundles";

export type AvailabilityStatus = "in-stock" | "pre-order";

export type ProductSize =
  | "S"
  | "M"
  | "L"
  | "XL"
  | "XXL"
  | "One Size"
  | "2-3Y"
  | "4-5Y"
  | "6-7Y"
  | "8-9Y"
  | "10-11Y"
  | "12-13Y";

export type ProductAudience = "unisex" | "kids";

export type FanCollectionSlug = "thalapathy" | "thala" | "thalaivar";

export interface ColorOption {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductVariantOption {
  id: string;
  label: string;
  category: ProductCategory;
  pricePLN: number;
  priceEUR: number;
  compareAtPLN?: number;
  compareAtEUR?: number;
  sizes: ProductSize[];
  weightLabel: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  title: string;
  subtitle: string;
  language: CinemaLanguage;
  dropLabel: string;
  category: ProductCategory;
  categories: ProductCategory[];
  audience?: ProductAudience;
  fanCollections?: FanCollectionSlug[];
  availability: AvailabilityStatus;
  releaseNote?: string;
  pricePLN: number;
  priceEUR: number;
  compareAtPLN?: number;
  compareAtEUR?: number;
  featured: boolean;
  isNew: boolean;
  rating: number;
  reviewCount: number;
  description: string;
  designStory: string;
  colors: ColorOption[];
  sizes: ProductSize[];
  images: string[];
  badge?: string;
  variantOptions?: ProductVariantOption[];
  specs: {
    material: string;
    weightOrVolume: string;
    fitOrFinish: string;
    printMethod: string;
    care: string[];
  };
  gpsr: {
    manufacturer: string;
    address: string;
    email: string;
    batchRef: string;
    origin: string;
  };
  bundleCrossSellSlug?: string;
  bundleDiscountPct?: number;
}

export interface CartItem {
  key: string; // productId + color + size + editionId
  productId: string;
  slug: string;
  title: string;
  language: CinemaLanguage;
  image: string;
  color: string;
  colorHex: string;
  size: ProductSize;
  editionId?: string;
  editionLabel?: string;
  pricePLN: number;
  priceEUR: number;
  quantity: number;
  availability: AvailabilityStatus;
}

export interface PromoCode {
  code: string;
  discountPct: number;
  description: string;
}

export interface DropEvent {
  id: string;
  code: string;
  title: string;
  language: CinemaLanguage;
  releaseDate: string; // ISO string
  windowLabel: string;
  cities: string[];
  teaser: string;
  status: "upcoming" | "live" | "waitlist";
  image: string;
  linkedSlugs: string[];
}

export interface CheckoutPayload {
  email: string;
  phone: string;
  countryCode: string;
  firstName: string;
  lastName: string;
  streetAddress: string;
  apartment?: string;
  postalCode: string;
  city: string;
  deliveryMethod: "inpost" | "courier";
  inpostLockerCode?: string;
  paymentMethod: "blik" | "przelewy24" | "card" | "ideal";
  currency: Currency;
  promoCode?: string;
  items: CartItem[];
  marketingOptIn: boolean;
}
