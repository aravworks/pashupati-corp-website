import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByDivision } from "@/lib/catalogue";
import { Container } from "@/components/ui/Container";
import { LocaleAndModeProvider } from "@/components/traditional/LocaleAndModeProvider";
import { TraditionalCatalogExperience } from "@/components/traditional/TraditionalCatalogExperience";
import { PreLaunchWaitlistForm } from "@/components/traditional/PreLaunchWaitlistForm";

export const metadata: Metadata = {
  title: "Traditional Indian & Pooja Products",
  description:
    "Pashupati Corp house-brand Sambrani Cups, Dhoopbatti, Agarbatti, Dhoop Cones, Cotton Wicks, and Pooja Hampers — switch between Personal Shopping (B2C) and Wholesale (B2B).",
};

export default function TraditionalCatalogPage() {
  const allTraditional = getProductsByDivision("TRADITIONAL");
  const corePooja = allTraditional.filter((p) => !p.isRitualCowDung);
  const gatedItems = allTraditional.filter((p) => p.isRitualCowDung);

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
            Switch seamlessly between <strong>Personal Shopping (B2C)</strong> with localized USD,
            AUD, and AED pricing across Pack of 3 / 5 / 10 bundles and{" "}
            <strong>Wholesale / Trade (B2B)</strong> master-carton enquiries.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/request-a-quote?division=TRADITIONAL"
              className="inline-flex items-center rounded-sm bg-brown px-5 py-2.5 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-terracotta"
            >
              Request Traditional B2B Quote
            </Link>
            <Link
              href="/markets/united-states"
              className="inline-flex items-center rounded-sm border border-hairline px-5 py-2.5 text-xs font-semibold text-brown transition-colors hover:bg-sand"
            >
              US Retail Preview
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <Suspense
            fallback={
              <div className="border border-hairline bg-ivory p-8 text-sm text-ink-muted">
                Loading traditional pooja catalogue...
              </div>
            }
          >
            <LocaleAndModeProvider defaultMode="b2c">
              <TraditionalCatalogExperience
                coreProducts={corePooja}
                gatedProducts={gatedItems}
              />
            </LocaleAndModeProvider>
          </Suspense>
        </div>

        <div className="mt-14">
          <PreLaunchWaitlistForm />
        </div>
      </Container>
    </div>
  );
}
