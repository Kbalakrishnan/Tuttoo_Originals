import { NextResponse } from "next/server";
import { z } from "zod";
import { PRODUCTS } from "@/data/products";
import { SHOPIFY_MARKETS } from "@/data/markets";
import { getShopifyStorefrontConfig, shopifyStorefrontRequest } from "@/lib/shopify";
import type { Product } from "@/types/store";

const checkoutRequestSchema = z.object({
  countryCode: z.string().refine(
    (code) => SHOPIFY_MARKETS.some((market) => market.code === code),
    "Choose a supported European or UK destination."
  ),
  discountCode: z.string().trim().max(100).optional(),
  items: z
    .array(
      z.object({
        slug: z.string().min(1).max(160),
        color: z.string().min(1).max(80),
        size: z.string().min(1).max(16),
        editionId: z.string().max(40).optional(),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1)
    .max(50),
});

interface ShopifySelectedOption {
  name: string;
  value: string;
}

interface ShopifyProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: ShopifySelectedOption[];
}

interface ShopifyProduct {
  handle: string;
  variants: { nodes: ShopifyProductVariant[] };
}

interface ShopifyProductQuery {
  [alias: string]: ShopifyProduct | null;
}

interface ShopifyCartCreateResponse {
  cartCreate: {
    cart: { checkoutUrl: string } | null;
    userErrors: Array<{ message: string }>;
  };
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function isVariantForItem(
  variant: ShopifyProductVariant,
  product: Product,
  item: z.infer<typeof checkoutRequestSchema>["items"][number]
) {
  const configuredEdition = product.variantOptions?.find(
    (option) => option.id === item.editionId
  );
  if (product.variantOptions?.length && !configuredEdition) return false;

  const selectedOptions = variant.selectedOptions;
  const sizeOption = selectedOptions.find((option) =>
    option.name.toLowerCase().includes("size")
  );
  const colorOption = selectedOptions.find((option) => {
    const name = option.name.toLowerCase();
    return name.includes("color") || name.includes("colour");
  });
  const editionOption = selectedOptions.find((option) => {
    const name = option.name.toLowerCase();
    return name.includes("edition") || name.includes("style");
  });

  const sizes = configuredEdition?.sizes ?? product.sizes;
  if (sizes.length > 1 && !sizeOption) return false;
  if (sizeOption && normalize(sizeOption.value) !== normalize(item.size)) return false;

  if (product.colors.length > 1 && !colorOption) return false;
  if (colorOption && normalize(colorOption.value) !== normalize(item.color)) return false;

  if (configuredEdition) {
    const editionMatches = [configuredEdition.id, configuredEdition.label].some(
      (value) => normalize(value) === normalize(editionOption?.value ?? variant.title)
    );
    if (!editionMatches) return false;
  }

  return variant.availableForSale;
}

function buildVariantQuery(handles: string[]) {
  const declarations = handles
    .map((_, index) => `$handle${index}: String!`)
    .join(", ");
  const products = handles
    .map(
      (_, index) => `
        product${index}: product(handle: $handle${index}) {
          handle
          variants(first: 250) {
            nodes {
              id
              title
              availableForSale
              selectedOptions { name value }
            }
          }
        }
      `
    )
    .join("\n");

  return `query CheckoutVariants(${declarations}) { ${products} }`;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
  }

  const parsed = checkoutRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid checkout request." },
      { status: 400 }
    );
  }

  let config: ReturnType<typeof getShopifyStorefrontConfig>;
  try {
    config = getShopifyStorefrontConfig();
  } catch (error) {
    console.error("[shopify-checkout] Invalid Shopify store configuration.", error);
    return NextResponse.json(
      { error: "Shopify store configuration is invalid. Check SHOPIFY_STORE_DOMAIN." },
      { status: 500 }
    );
  }
  if (!config) {
    return NextResponse.json(
      {
        error:
          "Shopify checkout is not connected yet. Set SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN in your server environment.",
      },
      { status: 503 }
    );
  }

  const catalogBySlug = new Map(PRODUCTS.map((product) => [product.slug, product]));
  const resolvedItems: Array<
    (typeof parsed.data.items)[number] & { product: Product }
  > = [];
  for (const item of parsed.data.items) {
    const product = catalogBySlug.get(item.slug);
    if (!product) {
      return NextResponse.json(
        { error: `Product "${item.slug}" is not in the active catalog.` },
        { status: 400 }
      );
    }
    resolvedItems.push({ ...item, product });
  }

  const handles = Array.from(
    new Set(resolvedItems.map((item) => item.product.slug))
  );
  const variables = Object.fromEntries(
    handles.map((handle, index) => [`handle${index}`, handle])
  );

  try {
    const productData = await shopifyStorefrontRequest<ShopifyProductQuery>(
      buildVariantQuery(handles),
      variables
    );
    const shopifyProducts = new Map(
      handles.map((handle, index) => [
        handle,
        productData[`product${index}`],
      ])
    );

    const lines: Array<{ merchandiseId: string; quantity: number }> = [];
    for (const item of resolvedItems) {
      const product = item.product;
      const shopifyProduct = shopifyProducts.get(product.slug);
      if (!shopifyProduct) {
        return NextResponse.json(
          {
            error: `${product.title} is not in your Shopify catalog. Add a Shopify product with handle "${product.slug}".`,
          },
          { status: 409 }
        );
      }

      const variant = shopifyProduct.variants.nodes.find((candidate) =>
        isVariantForItem(candidate, product, item)
      );
      if (!variant) {
        return NextResponse.json(
          {
            error: `The selected size, color, or edition for ${product.title} is unavailable in Shopify. Check its variant options and inventory.`,
          },
          { status: 409 }
        );
      }
      lines.push({ merchandiseId: variant.id, quantity: item.quantity });
    }

    const mutation = `
      mutation CreateTuttooCart($input: CartInput!) {
        cartCreate(input: $input) {
          cart { checkoutUrl }
          userErrors { message }
        }
      }
    `;
    const cart = await shopifyStorefrontRequest<ShopifyCartCreateResponse>(
      mutation,
      {
        input: {
          lines,
          buyerIdentity: { countryCode: parsed.data.countryCode },
          ...(parsed.data.discountCode
            ? { discountCodes: [parsed.data.discountCode] }
            : {}),
        },
      }
    );

    const result = cart.cartCreate;
    if (result.userErrors.length) {
      return NextResponse.json(
        { error: result.userErrors.map((userError) => userError.message).join(" ") },
        { status: 409 }
      );
    }
    if (!result.cart?.checkoutUrl) {
      throw new Error("Shopify did not return a checkout URL.");
    }

    const checkoutUrl = new URL(result.cart.checkoutUrl);
    if (checkoutUrl.protocol !== "https:" || checkoutUrl.hostname !== config.domain) {
      throw new Error("Shopify returned an unexpected checkout URL.");
    }

    return NextResponse.json({ checkoutUrl: checkoutUrl.toString() });
  } catch (error) {
    console.error("[shopify-checkout] Unable to create Shopify cart.", error);
    return NextResponse.json(
      { error: "Shopify checkout could not be created. Please try again shortly." },
      { status: 502 }
    );
  }
}
