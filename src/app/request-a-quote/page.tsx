import { Suspense } from "react";
import type { Metadata } from "next";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import { Container } from "@/components/ui/Container";
import { RfqForm } from "@/components/rfq/RfqForm";

export const metadata: Metadata = {
  title: "Request a Trade Quote (RFQ)",
  description:
    "Submit a multi-product B2B quotation request to Pashupati Corp with preferred trading terms and payment plan details.",
};

export default function RequestQuotePage() {
  const quotableProducts = SAMPLE_PRODUCTS.filter((p) => p.b2bQuotable);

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

        <Suspense
          fallback={
            <div className="border border-hairline bg-ivory p-8 text-sm text-ink-muted">
              Loading quotation form...
            </div>
          }
        >
          <RfqForm quotableProducts={quotableProducts} />
        </Suspense>
      </Container>
    </div>
  );
}
