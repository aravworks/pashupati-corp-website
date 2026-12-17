export const siteConfig = {
  brandName: "Pashupati Corp",
  domain: "pashupaticorp.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pashupaticorp.com",
  contact: {
    email: "business@pashupaticorp.com",
    phoneDisplay: "+91 83170 32417",
    phoneHref: "tel:+918317032417",
    whatsappHref: "https://wa.me/918317032417",
    locationPlaceholder: "[PLACEHOLDER: City, State, India — Add Verified Office Address]",
  },
  registrations: [
    {
      label: "IEC Code",
      value: "[PLACEHOLDER_IEC_CODE]",
      note: "Importer-Exporter Code — update with issued registration number",
    },
    {
      label: "GSTIN",
      value: "[PLACEHOLDER_GSTIN]",
      note: "Goods & Services Tax Identification Number",
    },
    {
      label: "FSSAI",
      value: "[PLACEHOLDER_FSSAI_NUMBER]",
      note: "Food Safety and Standards Authority of India License",
    },
    {
      label: "MSME / Udyam",
      value: "[PLACEHOLDER_MSME_NUMBER]",
      note: "Udyam Registration Number",
    },
  ],
  companyStoryPlaceholder: {
    isPlaceholder: true,
    // ~600-character editable placeholder for layout validation before final B2C/company narrative
    text: "Pashupati Corp is an India-based trading and export enterprise focused on building dependable supply relationships across selected consumer goods and traditional Indian essentials. Operating with a disciplined approach to product sourcing, transparent commercial communication, and structured export preparation, we work alongside importers, distributors, and retail partners across priority Middle Eastern markets while laying the groundwork for future international consumer access. Every catalogue line is backed by clear specification sharing, verifiable packaging details, and straightforward trade terms built for long-term commercial trust.",
  },
  commercialPolicy: {
    defaultPaymentTerms: "70% Advance Payment (remaining 30% prior to dispatch or against documents, subject to agreement)",
    supportedIncoterms: ["EXW", "FOB", "CIF", "CFR", "To Be Discussed"] as const,
  },
} as const;
