import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import type {
  LocalityCode,
  ProductDivision,
  ProductRecord,
  RetailCurrency,
} from "@/types/catalogue";

export interface LocalityMeta {
  code: LocalityCode;
  label: string;
  shortLabel: string;
  currency: RetailCurrency;
}

export const LOCALITIES: Record<LocalityCode, LocalityMeta> = {
  US: {
    code: "US",
    label: "United States (USD)",
    shortLabel: "US · USD",
    currency: "USD",
  },
  AU: {
    code: "AU",
    label: "Australia (AUD)",
    shortLabel: "AU · AUD",
    currency: "AUD",
  },
  UAE: {
    code: "UAE",
    label: "UAE & Middle East (AED)",
    shortLabel: "UAE · AED",
    currency: "AED",
  },
};

/**
 * Infers visitor locality safely in the browser (works in static GitHub Pages & GCP).
 * Defaults to US (USD) when timezone/locale does not clearly indicate Australia or Middle East.
 */
export function detectLocalityFromBrowser(): LocalityCode {
  if (typeof window === "undefined") return "US";

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    const langs = (navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language]
    ).map((l) => l.toLowerCase());

    if (
      tz.startsWith("Australia/") ||
      langs.some((l) => l.endsWith("-au") || l === "en-au")
    ) {
      return "AU";
    }

    if (
      tz === "Asia/Dubai" ||
      tz === "Asia/Muscat" ||
      tz === "Asia/Riyadh" ||
      tz === "Asia/Qatar" ||
      tz === "Asia/Bahrain" ||
      tz === "Asia/Kuwait" ||
      langs.some((l) => l.startsWith("ar-"))
    ) {
      return "UAE";
    }
  } catch {
    return "US";
  }

  return "US";
}

export function formatRetailPrice(amount: number, currency: RetailCurrency): string {
  const locale =
    currency === "AUD" ? "en-AU" : currency === "AED" ? "en-AE" : "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Strictly division-isolated product queries.
 * FMCG queries never return TRADITIONAL or AGRICULTURAL items.
 */
export function getProductsByDivision(division: ProductDivision): ProductRecord[] {
  const items = SAMPLE_PRODUCTS.filter((p) => p.division === division);

  // Within Traditional, keep gated Havan Cakes strictly at the end
  if (division === "TRADITIONAL") {
    return [...items].sort(
      (a, b) => Number(Boolean(a.isRitualCowDung)) - Number(Boolean(b.isRitualCowDung)),
    );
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
  const locale =
    product.pricing.currency === "INR"
      ? "en-IN"
      : product.pricing.currency === "AED"
        ? "en-AE"
        : "en-US";
  const formatted = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: product.pricing.currency,
    minimumFractionDigits: product.pricing.currency === "INR" ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(product.pricing.unitPrice);
  const prefix = product.pricing.pricePrefix ? `${product.pricing.pricePrefix} ` : "";
  return `${prefix}${formatted} / ${product.pricing.pricingUnit}`;
}
