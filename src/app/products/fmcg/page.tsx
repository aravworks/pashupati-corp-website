import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByDivision } from "@/lib/catalogue";
import { Container } from "@/components/ui/Container";
import { DivisionCatalogView } from "@/components/products/DivisionCatalogView";

export const metadata: Metadata = {
  title: "FMCG & Confectionery Catalogue",
  description:
    "Merchant-traded chocolates, spreads, mints, packaged biscuits, and beverages for Middle East & GCC wholesale importers.",
};

export default function FmcgCatalogPage() {
  const products = getProductsByDivision("FMCG");

  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="border-b border-hairline pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
            Division A · Merchant Trader &amp; Exporter
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-brown sm:text-5xl">
            FMCG &amp; Confectionery
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Pashupati Corp operates strictly as an independent trader and exporter for FMCG lines—never
            claiming authorized manufacturer distributorship unless verified. Indicative Ex-India
            INR trade rates are shown for active SKUs (`PC-26-01`–`PC-26-10`), with USD/AED export
            quotations prepared per destination and tray configuration.
          </p>
          <div className="mt-6">
            <Link
              href="/request-a-quote?division=FMCG"
              className="inline-flex items-center rounded-sm bg-brown px-5 py-2.5 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-terracotta"
            >
              Request Multi-SKU FMCG Quote
            </Link>
          </div>
        </div>

        <div className="mt-10">
          <DivisionCatalogView products={products} divisionLabel="FMCG & Confectionery" />
        </div>
      </Container>
    </div>
  );
}
