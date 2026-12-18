import { Suspense } from "react";
import type { Metadata } from "next";
import { getProductsByDivision } from "@/lib/catalogue";
import { Container } from "@/components/ui/Container";
import { LocaleAndModeProvider } from "@/components/traditional/LocaleAndModeProvider";
import { TraditionalCatalogExperience } from "@/components/traditional/TraditionalCatalogExperience";
import { PreLaunchWaitlistForm } from "@/components/traditional/PreLaunchWaitlistForm";

export const metadata: Metadata = {
  title: "Traditional Indian & Pooja Products",
  description:
    "Pashupati Corp house-brand Sambrani Cups, Dhoopbatti, Agarbatti, Dhoop Cones, Cotton Wicks, and Pooja Hampers for daily home worship and wholesale trade.",
};

export default function TraditionalCatalogPage() {
  const allTraditional = getProductsByDivision("TRADITIONAL");
  const corePooja = allTraditional.filter((p) => !p.isRitualCowDung);
  const gatedItems = allTraditional.filter((p) => p.isRitualCowDung);

  return (
    <div className="py-10 sm:py-16">
      <Container>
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

        <div className="mt-14">
          <PreLaunchWaitlistForm />
        </div>
      </Container>
    </div>
  );
}
