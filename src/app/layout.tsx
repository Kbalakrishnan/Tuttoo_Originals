import type { Metadata } from "next";
import { Noto_Sans, Barlow } from "next/font/google";
import type { CSSProperties } from "react";
import "./globals.css";
import { ACTIVE_CAMPAIGN } from "@/data/active-campaign";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ToastBanner } from "@/components/ToastBanner";

const notoSans = Noto_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-uniqlo-sans",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-uniqlo-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Tuttoo Originals — Cinema Culture. Everyday Essentials.",
    template: "%s | Tuttoo Originals",
  },
  description:
    "Original cinema-culture tees and matte ceramic mugs, made in Poland for fans in Poland, Europe, and the UK. Secure Shopify checkout with destination-specific pricing.",
  keywords: [
    "Tuttoo Originals",
    "Indian cinema streetwear Europe",
    "Tamil t-shirt Poland",
    "Malayalam apparel EU",
    "Telugu streetwear",
    "Hindi minimalist mug",
    "Shopify cinema streetwear Europe UK",
  ],
  openGraph: {
    type: "website",
    locale: "en_EU",
    siteName: "Tuttoo Originals",
    title: "Tuttoo Originals — Cinema Culture. Everyday Essentials.",
    description:
      "Original cinema-culture tees and matte ceramic mugs, made in Poland for fans across Europe and the UK.",
    images: [{ url: "/images/hero-editorial.jpg", width: 1408, height: 768 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${notoSans.variable} ${barlow.variable}`}
      style={
        {
          "--campaign-accent": ACTIVE_CAMPAIGN.accentColor,
          "--campaign-accent-deep": ACTIVE_CAMPAIGN.accentColorDeep,
        } as CSSProperties
      }
    >
      <body className="min-h-screen flex flex-col bg-cream text-ink antialiased">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <ToastBanner />
      </body>
    </html>
  );
}
