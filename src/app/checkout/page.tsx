import { ShopifyCheckoutPage } from "@/components/ShopifyCheckoutPage";
import { hasShopifyStorefrontConfig } from "@/lib/shopify";

export const dynamic = "force-dynamic";

export default function CheckoutPage() {
  return (
    <ShopifyCheckoutPage
      shopifyConfigured={hasShopifyStorefrontConfig()}
    />
  );
}
