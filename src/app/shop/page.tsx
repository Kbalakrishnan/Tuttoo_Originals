import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { ACTIVE_CAMPAIGN } from "@/data/active-campaign";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Shop All Drop 01",
  description:
    "Browse all heavyweight 200 GSM cinema-culture tees and 330 ml matte mugs inspired by Tamil, Malayalam, Telugu & Hindi cinema. Shipped from Poland across the EU.",
};

export default function ShopPage() {
  return (
    <CatalogBrowser
      initialProducts={PRODUCTS}
      activeCollectionSlug="all"
      eyebrow="Tuttoo Originals • Full Drop 01 Archive"
      title="Shop All Drop 01"
      description="Original heavyweight tees and matte ceramic mugs inspired by regional Indian cinema, made in Poland for fans across Europe and the UK."
      moodNote="Choose your destination • Final pricing and delivery at Shopify checkout"
      heroImage="/images/drop-banner.jpg"
      accentColor={ACTIVE_CAMPAIGN.accentColor}
    />
  );
}
