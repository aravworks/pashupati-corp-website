export type ProductDivision = "FMCG" | "TRADITIONAL" | "AGRICULTURAL";

export type BrandOwnership = "TRADER_THIRD_PARTY" | "PASHUPATI_HOUSE_BRAND";

export type PublicationStatus =
  | "DRAFT"
  | "PUBLISHED"
  | "UNDER_DEVELOPMENT"
  | "ARCHIVED";

export type AvailabilityStatus =
  | "ENQUIRY_ONLY"
  | "AVAILABILITY_TO_BE_CONFIRMED"
  | "UNDER_REGULATORY_REVIEW"
  | "NOT_AVAILABLE";

export type MarketEligibilityStatus =
  | "ELIGIBLE_FOR_RFQ"
  | "UNDER_REGULATORY_REVIEW"
  | "RESTRICTED_NOT_PERMITTED"
  | "B2C_FUTURE_PLANNED";

export interface ProductPricing {
  channel: "B2B_INDICATIVE";
  currency: "USD" | "AED" | "INR";
  unitPrice: number;
  pricingUnit: string;
  priceNote: string;
  isPlaceholderPrice: boolean;
  updatedAt: string;
}

export interface MarketEligibilityRecord {
  market: "Middle East (GCC)" | "United States" | "Future Markets (EU/AU/AF)";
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
  shortSummary: string;
  description: string;
  intendedUse: string;
  packSize: string | null;
  casePack: string | null;
  countryOfOrigin: string | null;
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
    | "havan"
    | "camphor"
    | "ritual-cowdung"
    | "agricultural-soil";
  publicationStatus: PublicationStatus;
  availabilityStatus: AvailabilityStatus;
  documentationStatus: string;
  b2bQuotable: boolean;
  b2cPurchasable: boolean;
  isPlaceholderSample: boolean;
  isRitualCowDung?: boolean;
  pricing: ProductPricing | null;
  marketEligibility: MarketEligibilityRecord[];
}
