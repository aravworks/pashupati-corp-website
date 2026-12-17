import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { getProductsByDivision } from "@/lib/catalogue";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/products/ProductCard";

export const metadata: Metadata = {
  title: "Agricultural & Soil Products (Under Development)",
  description:
    "Separate exploratory agricultural division under regulatory and technical verification.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AgriculturalDivisionPage() {
  const products = getProductsByDivision("AGRICULTURAL");

  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="border border-terracotta/30 bg-sand/50 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
                Division C · Under Development · Not Available for Order
              </p>
              <h1 className="mt-2 font-editorial text-3xl font-medium text-brown sm:text-4xl">
                Agricultural &amp; Soil Products
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-charcoal">
                This division is commercially and visually separated from Pashupati Corp&apos;s FMCG
                and traditional pooja catalogues. Agricultural cow-dung products are treated as
                distinct SKUs requiring independent processing specs, lab testing, labelling, and
                country-specific Middle East import permits before any sale or quote is accepted.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 border-t border-hairline pt-6 text-sm text-ink-muted">
          <p>
            For regulatory or research correspondence only, contact{" "}
            <Link href="/contact" className="font-medium text-brown underline underline-offset-4">
              our trade desk
            </Link>
            . No nutrient, organic, or plant-growth claims are made prior to verified laboratory
            certification.
          </p>
        </div>
      </Container>
    </div>
  );
}
