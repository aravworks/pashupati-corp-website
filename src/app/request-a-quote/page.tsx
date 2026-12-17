import type { Metadata } from "next";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import { Container } from "@/components/ui/Container";
import { RfqForm } from "@/components/rfq/RfqForm";

export const metadata: Metadata = {
  title: "Request a Trade Quote (RFQ)",
  description:
    "Submit a multi-product B2B quotation request to Pashupati Corp with preferred trading terms and payment plan details.",
};

interface RequestQuotePageProps {
  searchParams: Promise<{ sku?: string; division?: string }>;
}

export default async function RequestQuotePage({ searchParams }: RequestQuotePageProps) {
  const params = await searchParams;
  const quotableProducts = SAMPLE_PRODUCTS.filter((p) => p.b2bQuotable);

  const initialDivision =
    params.division === "FMCG" || params.division === "TRADITIONAL" ? params.division : "ALL";

  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="max-w-3xl pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
            B2B Quotation Desk
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-brown sm:text-5xl">
            Request a Trade Quote
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Add one or more products below, confirm your destination country and trading terms, and
            let us know if our standard 70% advance payment policy fits your procurement process.
          </p>
        </div>

        <RfqForm
          quotableProducts={quotableProducts}
          initialSku={params.sku ?? ""}
          initialDivision={initialDivision}
        />
      </Container>
    </div>
  );
}
