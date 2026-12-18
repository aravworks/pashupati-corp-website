import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;

  const staticRoutes = [
    "",
    "/products",
    "/products/fmcg",
    "/products/traditional",
    "/trade",
    "/request-a-quote",
    "/markets",
    "/markets/middle-east",
    "/markets/united-states",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-17"),
  }));

  // Exclude AGRICULTURAL (noindex / under development) from public XML sitemap
  const productRoutes = SAMPLE_PRODUCTS.filter((p) => p.division !== "AGRICULTURAL").map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date("2026-12-17"),
  }));

  return [...staticRoutes, ...productRoutes];
}
