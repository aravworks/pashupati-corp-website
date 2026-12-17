import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Middle East & GCC Trade",
  description:
    "B2B supply pathways for UAE and GCC importers across FMCG confectionery and traditional Indian pooja essentials.",
};

export default function MiddleEastMarketPage() {
  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="max-w-3xl border-b border-hairline pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
            Phase 1 Primary Market
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-brown sm:text-5xl">
            Middle East &amp; GCC Trade Hub
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Pashupati Corp focuses initially on the UAE and wider GCC import trade—aligning product
            availability, shelf-life requirements, and transparent B2B quotations with regional
            buyers.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="border border-hairline bg-ivory p-7">
            <h2 className="font-editorial text-2xl font-medium text-brown">
              Country-by-Country Compliance Discipline
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              Import rules are never identical across all GCC member states. Every destination—from
              the UAE to Saudi Arabia, Oman, Qatar, Kuwait, and Bahrain—is verified individually with
              the importing buyer and customs broker for labelling, excise, and product registration
              requirements before shipment confirmation.
            </p>
          </div>

          <div className="border border-hairline bg-sand/40 p-7">
            <h2 className="font-editorial text-2xl font-medium text-brown">
              Eligible Phase 1 Catalogues
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              Begin with our active FMCG &amp; Confectionery trading catalogue or Pashupati Corp
              house-brand incense and pooja supplies.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products/fmcg"
                className="inline-flex items-center gap-1.5 rounded-sm bg-brown px-4 py-2.5 text-xs font-semibold text-ivory hover:bg-terracotta"
              >
                <span>FMCG Catalogue</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/products/traditional"
                className="inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-ivory px-4 py-2.5 text-xs font-semibold text-brown hover:bg-sand"
              >
                <span>Traditional Pooja</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
