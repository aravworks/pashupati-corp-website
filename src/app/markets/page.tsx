import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Markets & Regional Pathways",
  description:
    "Explore Pashupati Corp's priority Middle East B2B markets, future US pooja retail preview, and planned international regions.",
};

export default function MarketsOverviewPage() {
  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="max-w-3xl border-b border-hairline pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
            Target Regions
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-brown sm:text-5xl">
            Markets &amp; Customer Pathways
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Our commercial rollout prioritizes Middle Eastern trade relationships first while
            building a relatable, compliance-led foundation for US consumers and future international
            regions.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <article className="border border-hairline bg-sand/40 p-7 sm:p-9">
            <p className="text-xs font-semibold tracking-wider text-terracotta uppercase">
              Active Phase 1 Focus
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium text-brown">
              Middle East &amp; GCC
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              Supporting UAE and regional GCC importers, FMCG distributors, supermarkets, and
              traditional retail buyers with country-specific compliance checks.
            </p>
            <Link
              href="/markets/middle-east"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brown hover:text-terracotta"
            >
              <span>Explore Middle East Trade</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>

          <article className="border border-hairline bg-[#EFE7D6] p-7 sm:p-9">
            <p className="text-xs font-semibold tracking-wider text-olive uppercase">
              Future Retail &amp; Diaspora Preview
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium text-brown">
              United States
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              Designed for US-based households and Indian grocers seeking authentic agarbatti,
              dhoop, and ritual essentials once product eligibility and Shopify checkout are active.
            </p>
            <Link
              href="/markets/united-states"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brown hover:text-terracotta"
            >
              <span>Explore US Market Preview</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        </div>

        <section className="mt-10 border border-hairline bg-ivory p-7">
          <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
            Planned Expansion (Post-Phase 1)
          </p>
          <h2 className="mt-2 font-editorial text-2xl font-medium text-brown">
            Europe, Australia &amp; Africa
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
            Future market evaluations are planned for Europe, Australia, and select African trade
            corridors as regional distributor partnerships and regulatory filings mature.
          </p>
        </section>
      </Container>
    </div>
  );
}
