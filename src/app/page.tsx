import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Globe2, PackageCheck, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/ui/Container";

export default function HomePage() {
  return (
    <>
      {/* 1. Editorial Hero Section */}
      <section className="border-b border-hairline bg-ivory">
        <Container className="py-14 sm:py-20 lg:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
                Pashupati Corp · India to International Markets
              </p>
              <h1 className="mt-4 font-editorial text-4xl leading-[1.08] font-medium text-brown sm:text-5xl lg:text-6xl">
                Rooted in India. Connected to Global Markets.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal/90 sm:text-lg">
                Pashupati Corp connects international buyers with selected consumer goods and
                traditional Indian products through a focused, relationship-led approach to sourcing
                and trade.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-brown px-6 py-3 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-terracotta"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/request-a-quote"
                  className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-brown/30 bg-ivory px-6 py-3 text-sm font-semibold tracking-wide text-brown transition-colors hover:bg-sand"
                >
                  <span>Request a Trade Quote</span>
                </Link>
              </div>
            </div>

            {/* Architectural Editorial Frame (No fake metrics or stock illusions) */}
            <div className="lg:col-span-5">
              <div className="border border-hairline bg-sand/55 p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-hairline pb-3 text-[11px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
                  <span>Active Trade Focus</span>
                  <span>Phase 1 · B2B</span>
                </div>

                <div className="mt-6 space-y-6">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-terracotta uppercase">
                      Primary Region
                    </p>
                    <p className="mt-1 font-editorial text-2xl font-medium text-brown">
                      Middle East &amp; GCC Wholesale
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      Serving importers, distributors, and supermarkets across the UAE and wider GCC
                      with transparent pricing and case-pack specifications.
                    </p>
                  </div>

                  <div className="motif-rule" />

                  <div>
                    <p className="text-xs font-semibold tracking-wider text-olive uppercase">
                      Near-Future Consumer Path
                    </p>
                    <p className="mt-1 font-editorial text-2xl font-medium text-brown">
                      United States Pooja Retail
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      Preparing Pashupati Corp house-brand incense and ritual essentials for
                      eligible US households, subject to product admissibility.
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-hairline pt-4 text-xs text-ink-muted">
                  <span>Standard Payment Policy</span>
                  <span className="font-semibold text-brown">70% Advance (Negotiable)</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Primary Commercial Divisions (FMCG & Traditional strictly separated from Agricultural) */}
      <section className="border-b border-hairline bg-ivory py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
              Core Commercial Divisions
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-medium text-brown sm:text-4xl">
              Two Dedicated Catalogues Built for Distinct Buyers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              We maintain strict commercial separation between fast-moving consumer goods trading
              and our traditional Indian pooja product line so every buyer engages only with
              relevant categories.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Division A: FMCG & Confectionery */}
            <article className="flex flex-col justify-between border border-hairline bg-sand/40 p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold tracking-[0.14em] uppercase">
                  <span className="text-terracotta">Division A · Merchant Trading</span>
                  <span className="text-ink-muted">UAE &amp; GCC Focus</span>
                </div>
                <h3 className="mt-4 font-editorial text-3xl font-medium text-brown">
                  FMCG &amp; Confectionery
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/90 sm:text-base">
                  International merchant trading across chocolates, hazelnut cocoa spreads, pocket
                  mints, packaged biscuits, and ambient beverages. Sourced against active trade
                  availability with indicative B2B pricing and case-pack confirmation.
                </p>

                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-hairline pt-5 text-xs text-brown sm:text-sm">
                  <li>· Chocolate &amp; Confectionery</li>
                  <li>· Packaged Snacks &amp; Biscuits</li>
                  <li>· Chocolate Spreads</li>
                  <li>· Mint &amp; Sugar Confectionery</li>
                  <li>· Packaged Beverages</li>
                  <li>· Mixed Container Enquiries</li>
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-hairline pt-6">
                <Link
                  href="/products/fmcg"
                  className="inline-flex items-center gap-2 rounded-sm bg-brown px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-terracotta"
                >
                  <span>Browse FMCG Catalogue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/request-a-quote?division=FMCG"
                  className="text-sm font-medium text-brown underline decoration-brown/30 underline-offset-4 hover:text-terracotta"
                >
                  Request FMCG Quote
                </Link>
              </div>
            </article>

            {/* Division B: Traditional Indian & Pooja Products */}
            <article className="flex flex-col justify-between border border-hairline bg-[#EFE7D6] p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold tracking-[0.14em] uppercase">
                  <span className="text-olive">Division B · House Brand</span>
                  <span className="text-ink-muted">Middle East Trade &amp; US Preview</span>
                </div>
                <h3 className="mt-4 font-editorial text-3xl font-medium text-brown">
                  Traditional Indian &amp; Pooja Products
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/90 sm:text-base">
                  Pashupati Corp&apos;s own house-brand line of agarbatti, herbal dhoop sticks,
                  sambrani cups, havan samagri, and pooja camphor—prepared for diaspora grocers,
                  temple suppliers, and future US household delivery.
                </p>

                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-hairline pt-5 text-xs text-brown sm:text-sm">
                  <li>· Agarbatti &amp; Incense Sticks</li>
                  <li>· Dhoopbatti &amp; Dhoop Sticks</li>
                  <li>· Sambrani Cones &amp; Cups</li>
                  <li>· Havan Samagri Blends</li>
                  <li>· Pooja Camphor Tablets</li>
                  <li>· Retail-Ready Packaging</li>
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-hairline pt-6">
                <Link
                  href="/products/traditional"
                  className="inline-flex items-center gap-2 rounded-sm bg-olive px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-brown"
                >
                  <span>Browse Traditional Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/markets/united-states"
                  className="text-sm font-medium text-brown underline decoration-brown/30 underline-offset-4 hover:text-terracotta"
                >
                  US Market Preview
                </Link>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* 3. Trade Proposition (Warm Sand Band) */}
      <section className="border-b border-hairline surface-sand py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
                Operational Discipline
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-brown sm:text-4xl">
                How We Work With International Buyers
              </h2>
            </div>
            <Link
              href="/trade"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown underline decoration-brown/30 underline-offset-4 hover:text-terracotta"
            >
              <span>Read Full Trade &amp; Payment Policy</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                icon: FileText,
                title: "Specification Enquiry",
                body: "Submit target SKUs, quantities, packaging notes, and destination port through our structured RFQ.",
              },
              {
                step: "02",
                icon: PackageCheck,
                title: "Live Availability & Price",
                body: "We verify batch availability, shelf-life windows, and confirm formal B2B pricing against active supply.",
              },
              {
                step: "03",
                icon: ShieldCheck,
                title: "Trade & Payment Terms",
                body: "Align on Incoterms (EXW, FOB, CIF, CFR) and our 70% advance standard or an agreed payment plan.",
              },
              {
                step: "04",
                icon: Globe2,
                title: "Export Coordination",
                body: "Preparation of commercial invoice, packing lists, and destination compliance checks prior to dispatch.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="bg-ivory p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-terracotta">
                      {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-brown/70" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-editorial text-2xl font-medium text-brown">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. Market-Specific Pathways */}
      <section className="border-b border-hairline bg-ivory py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
              Market Pathways
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-medium text-brown sm:text-4xl">
              Direct Entry Points by Buyer Profile
            </h2>
          </div>

          <div className="mt-10 divide-y divide-hairline border-y border-hairline">
            <div className="grid items-center gap-4 py-7 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-wider text-terracotta uppercase">
                  Primary Phase 1 Market
                </p>
                <h3 className="mt-1 font-editorial text-2xl font-medium text-brown">
                  Middle East &amp; GCC Importers
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-ink-muted lg:col-span-5">
                Wholesalers, supermarkets, and trading companies across the UAE and GCC seeking
                FMCG confectionery or traditional Indian pooja supplies.
              </p>
              <div className="lg:col-span-3 lg:text-right">
                <Link
                  href="/markets/middle-east"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown hover:text-terracotta"
                >
                  <span>GCC Trade Pathway</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid items-center gap-4 py-7 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-wider text-olive uppercase">
                  Direct Retail Preparation
                </p>
                <h3 className="mt-1 font-editorial text-2xl font-medium text-brown">
                  US Pooja Consumers &amp; Grocers
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-ink-muted lg:col-span-5">
                Discover Pashupati Corp&apos;s house-brand incense and pooja essentials ahead of our
                cleared US direct-to-consumer rollout.
              </p>
              <div className="lg:col-span-3 lg:text-right">
                <Link
                  href="/markets/united-states"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown hover:text-terracotta"
                >
                  <span>US Market Preview</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid items-center gap-4 py-7 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  Custom Volume Orders
                </p>
                <h3 className="mt-1 font-editorial text-2xl font-medium text-brown">
                  Retailers &amp; Temple Distributors
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-ink-muted lg:col-span-5">
                Build a multi-SKU trade enquiry with preferred Incoterms and payment plan terms in
                under three minutes.
              </p>
              <div className="lg:col-span-3 lg:text-right">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brown hover:text-terracotta"
                >
                  <span>Open Multi-SKU RFQ</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Compact Company Introduction (Editable ~600-char placeholder) */}
      <section className="border-b border-hairline bg-sand/35 py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
                About Pashupati Corp
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-brown sm:text-4xl">
                Built on Straightforward Communication &amp; Sourcing Discipline
              </h2>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brown underline decoration-brown/30 underline-offset-4 hover:text-terracotta"
              >
                <span>View Company Profile &amp; Registrations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-hairline bg-ivory p-6 sm:p-8">
                {siteConfig.companyStoryPlaceholder.isPlaceholder && (
                  <p className="mb-3 inline-block border border-terracotta/30 bg-terracotta/10 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-terracotta uppercase">
                    Placeholder Company Story (~600 chars — Editable Before Launch)
                  </p>
                )}
                <p className="text-sm leading-relaxed text-charcoal sm:text-base">
                  {siteConfig.companyStoryPlaceholder.text}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Final Trade Enquiry CTA */}
      <section className="bg-ivory py-16 sm:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 border border-hairline bg-sand/50 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-editorial text-3xl font-medium text-brown sm:text-4xl">
                Ready to Discuss Product Availability or Quotations?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Share your product list, destination market, and preferred terms. Direct trade desk:{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-medium text-brown underline decoration-brown/30 underline-offset-4"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                ·{" "}
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-medium text-brown underline decoration-brown/30 underline-offset-4"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <Link
              href="/request-a-quote"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-sm bg-terracotta px-7 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-terracotta-hover"
            >
              <span>Request a Trade Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
