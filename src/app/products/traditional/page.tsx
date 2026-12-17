import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByDivision } from "@/lib/catalogue";
import { Container } from "@/components/ui/Container";
import { DivisionCatalogView } from "@/components/products/DivisionCatalogView";

export const metadata: Metadata = {
  title: "Traditional Indian & Pooja Products",
  description:
    "Pashupati Corp house-brand agarbatti, herbal dhoop, sambrani cups, havan samagri, and camphor for international wholesale and US diaspora preview.",
};

export default function TraditionalCatalogPage() {
  const allTraditional = getProductsByDivision("TRADITIONAL");
  const corePooja = allTraditional.filter((p) => !p.isRitualCowDung);
  const gatedRitualItems = allTraditional.filter((p) => p.isRitualCowDung);

  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="border-b border-hairline pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-olive uppercase">
            Division B · Pashupati Corp House Brand
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-brown sm:text-5xl">
            Traditional Indian &amp; Pooja Products
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Prepared under the Pashupati Corp house label for Indian grocery distributors, temple
            stores, Middle East importers, and future US consumer retail. Direct US checkout remains
            disabled until product-by-product admissibility and fulfilment are finalized.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/request-a-quote?division=TRADITIONAL"
              className="inline-flex items-center rounded-sm bg-olive px-5 py-2.5 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-brown"
            >
              Request Traditional Pooja Quote
            </Link>
            <Link
              href="/markets/united-states"
              className="inline-flex items-center rounded-sm border border-hairline px-5 py-2.5 text-xs font-semibold text-brown transition-colors hover:bg-sand"
            >
              US Retail Preview Info
            </Link>
          </div>
        </div>

        <div className="mt-10">
          <DivisionCatalogView products={corePooja} divisionLabel="Traditional Pooja Products" />
        </div>

        {/* Ritual cow-dung products strictly separated at the bottom under admissibility review */}
        {gatedRitualItems.length > 0 && (
          <section className="mt-16 border-t border-hairline pt-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
                Regulated Ritual Items · Placed Separately
              </p>
              <h2 className="mt-2 font-editorial text-2xl font-medium text-brown">
                Items Under Destination Admissibility Review
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Animal-origin ceremonial items are separated from core botanical incense and cannot
                be ordered until destination customs and agricultural quarantine clearance are
                confirmed.
              </p>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <DivisionCatalogView
                products={gatedRitualItems}
                divisionLabel="Regulated Ritual Items"
              />
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
