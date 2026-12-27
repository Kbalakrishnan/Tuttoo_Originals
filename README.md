# Tuttoo Originals

Cinema-culture apparel and accessories, made in Poland for fans across Poland, Europe, and the UK.

## Storefront

- Next.js App Router storefront with a white, charcoal, and campaign-accent design system.
- Men and Women collections share the adult unisex tees; Kids has its own age-based sizes.
- Dedicated Thalapathy, Thala, and Thalaivar fan-edit landing pages. They show a launch state until products are assigned to a fan collection.
- Change the seasonal home campaign in [`src/data/active-campaign.ts`](src/data/active-campaign.ts).
- Assign products to a fan edit using `fanCollections` in [`src/data/products.ts`](src/data/products.ts), after confirming the artwork and rights are cleared.
- Product pages include size selection, image/color options, product details, and the existing cart.
- `/checkout` creates a Shopify Storefront cart and redirects to Shopify-hosted checkout. Shopify handles customer details, payment, market prices, tax, discounts, and delivery options.

## Local development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Connect Shopify

1. Enable Shopify Markets for Poland, the EU countries you plan to serve, and the United Kingdom. Configure PLN, EUR, and GBP pricing in Shopify; the storefront does not invent exchange rates.
2. Configure shipping zones and rates, payment methods, tax collection, and the UK import VAT/duty treatment in Shopify. Confirm the final destination-specific totals in checkout before launch.
3. Create a Shopify Storefront API access token. Copy `.env.example` to `.env.local` and set `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_ACCESS_TOKEN`. Keep the token server-side; never commit `.env.local` or send private credentials in chat.
4. Create Shopify products using the exact handles in `src/data/products.ts` (`slug` is the handle). Add matching product variants: options named `Color` and `Size`; bundle products also need an `Edition` option whose values match the catalog edition label or ID. Keep variant values and inventory in sync.
5. Configure Shopify discount codes or automatic discounts to match the storefront's promo and bundle offers. Catalog/cart discounts are estimates; only Shopify discounts change the amount charged.
6. Test unavailable variants, discount codes, all enabled shipping destinations, and payment methods in a Shopify test environment before taking live orders.

The checkout API returns an explicit setup error until the Shopify environment variables are present. Product descriptions, artwork, and collection metadata are still maintained in this app; Shopify products are matched by handle and variant selection.
The storefront catalog displays PLN/EUR prices; GBP market pricing is applied in Shopify checkout when the UK market is configured.

## Go-live checks

- Replace placeholder manufacturer and GPSR details in `src/data/products.ts` and review the legal pages with qualified EU/UK counsel.
- Confirm that all actor names, product art, film references, and merchandise rights are cleared for each sales territory.
- Verify UK consumer returns, import/VAT handling, shipping rates, and delivery estimates against your actual fulfillment setup.
- Connect the existing newsletter, contact, and fulfillment stubs to production services.
