import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms of Trade & Use (Template)",
  description: "Draft terms template for Pashupati Corp — review before production.",
};

export default function TermsPage() {
  return (
    <div className="py-14 sm:py-16">
      <Container className="max-w-3xl">
        <p className="inline-block border border-terracotta/30 bg-terracotta/10 px-2.5 py-1 text-xs font-semibold text-terracotta uppercase">
          Legal Template — Review With Counsel Before Launch
        </p>
        <h1 className="mt-4 font-editorial text-4xl font-medium text-brown">
          Terms of Trade &amp; Website Use
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-charcoal">
          <p>
            <strong>1. Indicative Catalogue Information:</strong> Product specifications, pack
            configurations, and indicative B2B prices displayed on {siteConfig.domain} are for
            commercial evaluation only and do not constitute a binding offer or confirmed inventory.
          </p>
          <p>
            <strong>2. Quotations &amp; Payment Terms:</strong> Formal orders require a written
            proforma invoice. Pashupati Corp&apos;s standard trade term is{" "}
            <strong>70% Advance Payment</strong> unless an alternative plan is explicitly agreed in
            writing.
          </p>
          <p>
            <strong>3. Destination Import Compliance:</strong> Buyers and importers are responsible
            for confirming local customs admissibility, product registrations, and labelling rules
            in the destination country prior to shipment.
          </p>
        </div>
      </Container>
    </div>
  );
}
