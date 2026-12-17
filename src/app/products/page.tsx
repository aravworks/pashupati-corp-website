import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { getAllProductsOrdered } from "@/lib/catalogue";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata: Metadata = {
  title: "Product Directory",
  description:
    "Explore Pashupati Corp's separated commercial divisions: FMCG & Confectionery trading and Traditional Indian Pooja Products.",
};

export default function ProductsDirectoryPage() {
  const { fmcg, traditional, agricultural } = getAllProductsOrdered();

  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="max-w-3xl border-b border-hairline pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
            Product Directory
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-brown sm:text-5xl">
            Commercial Catalogues by Division
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Each commercial division is maintained independently. Prices displayed on B2B items are
            indicative sample values designed to be updated from time to time and confirmed on
            formal quotation.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#division-fmcg"
              className="rounded-sm border border-hairline bg-sand/55 px-4 py-2 text-xs font-semibold text-brown hover:bg-sand"
            >
              1. FMCG &amp; Confectionery
            </a>
            <a
              href="#division-traditional"
              className="rounded-sm border border-hairline bg-sand/55 px-4 py-2 text-xs font-semibold text-brown hover:bg-sand"
            >
              2. Traditional Indian &amp; Pooja
            </a>
          </div>
        </div>

        {/* Division A: FMCG */}
        <section id="division-fmcg" className="border-b border-hairline py-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
                Division A · Trader / Merchant Exporter
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-brown">
                FMCG &amp; Confectionery
              </h2>
            </div>
            <Link
              href="/products/fmcg"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown hover:text-terracotta"
            >
              <span>Open Full FMCG Catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {fmcg.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Division B: Traditional Indian & Pooja */}
        <section id="division-traditional" className="border-b border-hairline py-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-olive uppercase">
                Division B · Pashupati Corp House Brand
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-brown">
                Traditional Indian &amp; Pooja Products
              </h2>
            </div>
            <Link
              href="/products/traditional"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown hover:text-terracotta"
            >
              <span>Open Full Traditional Catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {traditional
              .filter((p) => !p.isRitualCowDung)
              .slice(0, 3)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </section>

        {/* Division C: Strictly Placed Last & Isolated */}
        <section
          aria-labelledby="division-agri-heading"
          className="mt-14 border border-hairline bg-sand/35 p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-ink-muted uppercase">
                <ShieldAlert className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <span>Division C · Separate Agricultural Scope (Under Development)</span>
              </div>
              <h2
                id="division-agri-heading"
                className="mt-2 font-editorial text-2xl font-medium text-brown"
              >
                Agricultural &amp; Soil Products ({agricultural.length} exploratory record)
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Maintained completely separate from consumer food and ritual goods. Processed
                cow-dung soil products remain under testing and country-specific Middle East import
                verification; orders are not currently accepted.
              </p>
            </div>
            <Link
              href="/products/agricultural"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-hairline bg-ivory px-5 py-3 text-xs font-semibold tracking-wide text-brown hover:bg-sand"
            >
              <span>View Division Status</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
