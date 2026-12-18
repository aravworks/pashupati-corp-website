import { z } from "zod";

export const WAITLIST_PRODUCT_INTERESTS = [
  "All Pooja Essentials",
  "Agarbatti",
  "Dhoopbatti",
  "Sambrani Cups",
  "Dhoop Cones",
  "Cotton Wicks",
  "Pooja Hamper",
] as const;

export const waitlistSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(180),
  locality: z.enum(["US", "AU", "UAE"]),
  preferredProduct: z.enum(WAITLIST_PRODUCT_INTERESTS),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm consent to receive launch notifications" }),
  }),
  websiteTrap: z.string().max(0).optional().default(""),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
