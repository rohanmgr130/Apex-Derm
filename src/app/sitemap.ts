import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.canonicalUrl) return [];
  const staticRoutes = [
    "", "/shop/", "/categories/", "/about/", "/contact/", "/cart/", "/checkout/",
    "/faq/", "/privacy/", "/terms/", "/shipping-returns/",
  ];
  return [
    ...staticRoutes.map((route) => ({ url: new URL(route, siteConfig.canonicalUrl).toString() })),
    ...products.map((product) => ({
      url: new URL(`/products/${product.slug}/`, siteConfig.canonicalUrl).toString(),
    })),
  ];
}
