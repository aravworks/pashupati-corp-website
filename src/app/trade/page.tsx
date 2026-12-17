import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Wholesale & International Trade",
  description:
    "Pashupati Corp B2B trade process, Incoterms options, and 70% advance payment terms for international buyers.",
};

export default function TradePage() {
  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="max-w-3xl border-b border-hairline pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
            Commercial Operations
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-brown sm:text-5xl">
            Wholesale, Distribution &amp; Export Trade
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Pashupati Corp works on clear specifications, verifiable packaging configurations, and
            explicit commercial terms—without unsubstantiated dispatch promises or fabricated SLAs.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section className="border border-hairline bg-ivory p-6 sm:p-8">
              <h2 className="font-editorial text-2xl font-medium text-brown">
                Payment Terms Policy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                Our standard commercial arrangement is <strong>70% Advance Payment</strong> upon
                proforma invoice confirmation, with the remaining 30% settled prior to dispatch or
                against agreed shipping documents.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                If your procurement process requires an alternative structure, our RFQ form lets you
                propose your preferred payment plan directly for review.
              </p>
            </section>

            <section className="border border-hairline bg-ivory p-6 sm:p-8">
              <h2 className="font-editorial text-2xl font-medium text-brown">
                Supported Trading Terms (Incoterms)
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {siteConfig.commercialPolicy.supportedIncoterms.map((term) => (
                  <span
                    key={term}
                    className="border border-hairline bg-sand/50 px-3.5 py-1.5 font-mono text-xs font-semibold text-brown"
                  >
                    {term}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Exact freight responsibility, temperature control (where required for confectionery),
                and marine insurance are confirmed per quotation based on destination port and order
                configuration.
              </p>
            </section>

            <section className="border border-hairline bg-ivory p-6 sm:p-8">
              <h2 className="font-editorial text-2xl font-medium text-brown">
                Indicative Pricing &amp; Availability
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                B2B product pages display indicative pricing so buyers can evaluate commercial fit
                early. Because commodity inputs, branded FMCG sourcing, and freight fluctuate, every
                active enquiry receives a formal quotation confirming live availability, shelf-life
                windows, and exact case-pack counts.
              </p>
            </section>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-hairline bg-sand/45 p-6 sm:p-8">
              <h2 className="font-editorial text-2xl font-medium text-brown">
                Prepare a Trade Enquiry
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Use our multi-product RFQ builder to specify your target SKUs, quantities, preferred
                Incoterms, and payment terms.
              </p>
              <Link
                href="/request-a-quote"
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm bg-terracotta px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-terracotta-hover"
              >
                <span>Open Request for Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="mt-8 border-t border-hairline pt-6 text-xs text-ink-muted">
                <p className="font-semibold tracking-wider text-brown uppercase">
                  Direct Trade Contact
                </p>
                <p className="mt-2">{siteConfig.contact.email}</p>
                <p className="mt-1">{siteConfig.contact.phoneDisplay}</p>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
