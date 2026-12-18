export type ProductDivision = "FMCG" | "TRADITIONAL" | "AGRICULTURAL";

export type BrandOwnership = "TRADER_THIRD_PARTY" | "PASHUPATI_HOUSE_BRAND";

export type PublicationStatus =
  | "DRAFT"
  | "PUBLISHED"
  | "UNDER_DEVELOPMENT"
  | "ARCHIVED";

export type AvailabilityStatus =
  | "AVAILABLE"
  | "SOON_TO_BE_LAUNCHED"
  | "ENQUIRY_ONLY"
  | "AVAILABILITY_TO_BE_CONFIRMED"
  | "UNDER_REGULATORY_REVIEW"
  | "NOT_AVAILABLE";

export type MarketEligibilityStatus =
  | "ELIGIBLE_FOR_RFQ"
  | "UNDER_REGULATORY_REVIEW"
  | "RESTRICTED_NOT_PERMITTED"
  | "B2C_FUTURE_PLANNED";

export type LocalityCode = "US" | "AU" | "UAE";
export type RetailCurrency = "USD" | "AUD" | "AED";
export type PackCount = 3 | 5 | 10;

export interface LocalizedPrices {
  USD: number;
  AUD: number;
  AED: number;
}

export interface B2CPackTier {
  packCount: PackCount;
  label: string;
  prices: LocalizedPrices;
}

export interface B2CRetailConfig {
  fragrances: string[];
  packTiers: B2CPackTier[];
  checkoutEligibility: "WAITLIST_PRELAUNCH" | "UNDER_REGULATORY_REVIEW";
  isPlaceholderPrice: boolean;
  netWeightNote: string;
  shippingDisclosure: string;
  returnsAndTaxDisclosure: string;
}

export interface ProductPricing {
  channel: "B2B_INDICATIVE";
  currency: "INR" | "USD" | "AED";
  unitPrice: number;
  pricingUnit: string;
  pricePrefix?: string;
  priceNote: string;
  isPlaceholderPrice: boolean;
  updatedAt: string;
}

export interface MarketEligibilityRecord {
  market: "Middle East (GCC)" | "United States" | "Australia" | "Future Markets (EU/AF)";
  status: MarketEligibilityStatus;
  notes: string;
}

export interface ProductRecord {
  id: string;
  slug: string;
  skuCode: string;
  name: string;
  division: ProductDivision;
  category: string;
  subcategory: string;
  brandOwnership: BrandOwnership;
  brandName: string;
  manufacturerName?: string;
  shortSummary: string;
  description: string;
  intendedUse: string;
  packSize: string | null;
  casePack: string | null;
  countryOfOrigin: string | null;
  shelfLife: string | null;
  bestBefore: string | null;
  hsnCode: string | null;
  exportAvailabilityNote: string;
  moq: string | null;
  imageAlt: string;
  imageVariant:
    | "confectionery"
    | "spread"
    | "mints"
    | "biscuits"
    | "beverages"
    | "agarbatti"
    | "dhoop"
    | "cones"
    | "cotton-wicks"
    | "pooja-hamper"
    | "havan-cakes"
    | "agricultural-soil";
  publicationStatus: PublicationStatus;
  availabilityStatus: AvailabilityStatus;
  documentationStatus: string;
  b2bQuotable: boolean;
  b2cPurchasable: boolean;
  isPlaceholderSample: boolean;
  isRitualCowDung?: boolean;
  pricing: ProductPricing | null;
  b2cRetail?: B2CRetailConfig;
  marketEligibility: MarketEligibilityRecord[];
}
