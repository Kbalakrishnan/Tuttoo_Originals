import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: `${product.title} | Tuttoo Originals`,
      description: product.subtitle,
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const crossSell = product.bundleCrossSellSlug
    ? getProductBySlug(product.bundleCrossSellSlug)
    : undefined;

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <>
      <ProductDetailClient product={product} crossSell={crossSell} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 pt-6 border-t border-border-soft">
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight mb-6">
          More from Drop 01
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </>
  );
}
