const STOREFRONT_API_VERSION = "2026-10";

export function hasShopifyStorefrontConfig() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim().toLowerCase();
  const accessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();
  return Boolean(
    domain &&
      accessToken &&
      /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(domain)
  );
}

interface ShopifyGraphQLError {
  message: string;
}

interface ShopifyGraphQLResponse<T> {
  data?: T;
  errors?: ShopifyGraphQLError[];
}

export function getShopifyStorefrontConfig() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim().toLowerCase();
  const accessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim();
  if (!domain || !accessToken) return null;
  if (!/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(domain)) {
    throw new Error("SHOPIFY_STORE_DOMAIN must be a *.myshopify.com hostname.");
  }

  return {
    domain,
    accessToken,
    endpoint: `https://${domain}/api/${STOREFRONT_API_VERSION}/graphql.json`,
  };
}

export async function shopifyStorefrontRequest<T>(
  query: string,
  variables: Record<string, unknown>
): Promise<T> {
  const config = getShopifyStorefrontConfig();
  if (!config) {
    throw new Error("Shopify Storefront API credentials are not configured.");
  }

  const response = await fetch(config.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": config.accessToken,
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  const payload =
    (await response.json()) as ShopifyGraphQLResponse<T>;
  if (!response.ok || payload.errors?.length || !payload.data) {
    const details =
      payload.errors?.map((error) => error.message).join("; ") ||
      `Shopify returned HTTP ${response.status}.`;
    throw new Error(details);
  }

  return payload.data;
}
