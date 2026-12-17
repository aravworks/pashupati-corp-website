import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import type { ProductDivision, ProductRecord } from "@/types/catalogue";

/**
 * Strictly division-isolated product queries.
 * FMCG queries never return TRADITIONAL or AGRICULTURAL items.
 */
export function getProductsByDivision(division: ProductDivision): ProductRecord[] {
  const items = SAMPLE_PRODUCTS.filter((p) => p.division === division);

  // Within Traditional, always keep ritual cow-dung items strictly at the end
  if (division === "TRADITIONAL") {
    return [...items].sort((a, b) => Number(Boolean(a.isRitualCowDung)) - Number(Boolean(b.isRitualCowDung)));
  }

  return items;
}

export function getAllProductsOrdered(): {
  fmcg: ProductRecord[];
  traditional: ProductRecord[];
  agricultural: ProductRecord[];
} {
  return {
    fmcg: getProductsByDivision("FMCG"),
    traditional: getProductsByDivision("TRADITIONAL"),
    agricultural: getProductsByDivision("AGRICULTURAL"),
  };
}

export function getProductBySlug(slug: string): ProductRecord | undefined {
  return SAMPLE_PRODUCTS.find((p) => p.slug === slug);
}

export function getQuotableProductsByDivision(division: "FMCG" | "TRADITIONAL"): ProductRecord[] {
  return getProductsByDivision(division).filter((p) => p.b2bQuotable);
}

export function formatIndicativePrice(product: ProductRecord): string | null {
  if (!product.pricing) return null;
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: product.pricing.currency,
    minimumFractionDigits: 2,
  }).format(product.pricing.unitPrice);
  return `${formatted} ${product.pricing.pricingUnit}`;
}
