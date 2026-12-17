# Apex Derm storefront

A premium, static-exportable Next.js storefront prototype for Apex Derm. The product catalog, prices, contact details, policies, and order settings are placeholders. Replace and verify them before publishing or accepting orders.

## Requirements

- Node.js 20.9 or newer
- npm

## Install and run

If using nvm, activate the project’s Node version in each new terminal:

```bash
nvm use
```

If `nvm` is not loaded in your shell, run `source ~/.nvm/nvm.sh` first.

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js.

## Checks and production export

```bash
npm run typecheck
npm run lint
npm run build
```

The production build uses `output: "export"` and writes the static site to `out/`. Deploy that directory to a static host. Product images use CSS illustrations in this prototype, so the build does not depend on a remote image service.

## Catalog and images

- Edit sample listings and their typed fields in `src/data/products.ts`.
- Edit the category list in `src/data/categories.ts`.
- Replace the CSS illustration used in `src/components/ProductCard.tsx` with approved product imagery when verified photos are available.
- The supplied brief did not include a logo image. The header and footer currently use a text wordmark; add the official logo to `public/images/brand/` when it is provided, then update the wordmark component without altering the source logo.
- Update product specifications only from verified brand or manufacturer information. Product structured data is intentionally omitted until verified catalog data is available.

## Business configuration

Update `src/data/site-config.ts` before launch:

- `canonicalUrl` for metadata and sitemap generation.
- `contactEmail`, `contactPhone`, `address`, and `businessHours` after confirmation.
- `whatsappNumber` in international digits-only format to enable the WhatsApp order inquiry.
- `shippingCharge` only if a fixed shipping charge has been confirmed. `null` means shipping is not included and must be confirmed by the business.
- `contactFormEndpoint` and `newsletterEndpoint` only when an actual service is configured. The contact form reports an unavailable integration instead of pretending to submit.
- Configure and verify real payment methods in an appropriate backend or payment provider; this frontend does not process payments.

The checkout opens a pre-filled WhatsApp inquiry only when a business number is configured. It does not save orders to a database. There is no fake payment processing, inventory sync, newsletter subscription, order tracking, or contact submission. A real-time inventory system, centralized order management, and integrated online payments require backend or third-party services.

## Before launch

Replace the sample catalog and illustrative brand copy, add approved logo and product imagery, complete the draft policies and FAQs, set verified business/contact/shipping details, and test the final contact and order integrations. Sample data is marked in the interface and is not Apex Derm inventory.
# Apex-Derm
