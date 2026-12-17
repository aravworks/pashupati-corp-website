import { z } from "zod";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";

export const CUSTOMER_TYPES = [
  "Importer",
  "Wholesaler",
  "Distributor",
  "Supermarket / Retailer",
  "Temple / Pooja Store",
  "Regional Trading Company",
  "Other",
] as const;

export const TRADING_TERMS = ["EXW", "FOB", "CIF", "CFR", "To Be Discussed"] as const;

export const rfqLineItemSchema = z.object({
  skuCode: z.string().trim().min(1, "Please select a product SKU"),
  requestedQuantity: z.coerce
    .number()
    .positive("Quantity must be greater than zero")
    .max(10_000_000, "Please enter a realistic commercial quantity"),
  quantityUnit: z.enum(["Cases / Cartons", "Units / Packs", "Kg", "Pallets", "Container (20ft/40ft)"]),
  packagingRequirements: z.string().trim().max(300).optional().default(""),
  targetPrice: z.string().trim().max(120).optional().default(""),
});

export const rfqSubmissionSchema = z
  .object({
    buyerName: z.string().trim().min(2, "Buyer name is required").max(120),
    companyName: z.string().trim().min(2, "Company name is required").max(160),
    businessEmail: z.string().trim().email("Please enter a valid business email address").max(180),
    phoneWhatsapp: z.string().trim().max(40).optional().default(""),
    destinationCountry: z.string().trim().min(2, "Destination country is required").max(100),
    destinationPortCity: z.string().trim().max(120).optional().default(""),
    customerType: z.enum(CUSTOMER_TYPES),
    tradingTerms: z.enum(TRADING_TERMS),
    paymentTermsChoice: z.enum(["ADVANCE_70_PERCENT", "CUSTOM_PLAN_PROPOSED"]),
    proposedPaymentPlan: z.string().trim().max(400).optional().default(""),
    divisionContext: z.enum(["FMCG", "TRADITIONAL", "ALL"]),
    items: z
      .array(rfqLineItemSchema)
      .min(1, "Please add at least one product to your quote request")
      .max(20, "Maximum 20 products per quotation request"),
    additionalNotes: z.string().trim().max(1500).optional().default(""),
    privacyConsent: z.literal(true, {
      errorMap: () => ({ message: "Please confirm consent to the privacy notice before submitting" }),
    }),
    // Honeypot anti-spam field — must remain empty
    companyWebsiteTrap: z.string().max(0, "Spam check triggered").optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (
      data.paymentTermsChoice === "CUSTOM_PLAN_PROPOSED" &&
      data.proposedPaymentPlan.trim().length < 5
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["proposedPaymentPlan"],
        message: "Please specify your preferred payment plan if 70% advance does not suit your terms.",
      });
    }

    // Enforce server-side check that every SKU is valid and B2B-quotable
    const quotableSkus = new Set(
      SAMPLE_PRODUCTS.filter((p) => p.b2bQuotable).map((p) => p.skuCode),
    );
    data.items.forEach((item, index) => {
      if (!quotableSkus.has(item.skuCode)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["items", index, "skuCode"],
          message: "Selected SKU is not currently eligible for B2B quotation.",
        });
      }
    });
  });

export type RfqSubmissionInput = z.infer<typeof rfqSubmissionSchema>;
