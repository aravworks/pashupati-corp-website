import Link from "next/link";
import { ArrowRight, Building2, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/ui/Container";

export default function HomePage() {
  return (
    <>
      {/* 1. Opening Section: About Pashupati Corp (Mobile & Desktop Entry) */}
      <section className="border-b border-hairline bg-ivory">
        <Container className="py-12 sm:py-20 lg:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-terracotta uppercase">
                About Pashupati Corp · India
              </p>
              <h1 className="mt-3 font-editorial text-4xl leading-[1.08] font-medium text-brown sm:text-5xl lg:text-6xl">
                Rooted in India. Connected to Global Markets.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/90 sm:text-lg">
                Pashupati Corp brings authentic Indian pooja essentials and trusted consumer goods to
                both everyday homes and international wholesale partners through honest sourcing and
                thoughtful craft.
              </p>
            </div>

            {/* Heritage Story Card (Editable Placeholder until final copy arrives) */}
            <div className="lg:col-span-5">
              <div className="border border-hairline bg-sand/45 p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-hairline pb-3 text-[11px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
                  <span>Our Story</span>
                  {siteConfig.companyStoryPlaceholder.isPlaceholder && (
                    <span className="text-terracotta">Story Placeholder</span>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-charcoal">
                  {siteConfig.companyStoryPlaceholder.text}
                </p>
                <div className="mt-5 border-t border-hairline pt-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brown hover:text-terracotta"
                  >
                    <span>Read Full Company Profile</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Buyer Intent Selector: Small Quantities (B2C) vs Bulk Trade (B2B) */}
      <section className="border-b border-hairline surface-sand py-14 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
              Choose Your Experience
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium text-brown sm:text-4xl">
              Are You Looking for Small Quantities or Bulk Trade?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
              Pick the path that fits your visit—personal shopping stays simple and clutter-free,
              while wholesale buyers go straight to trade catalogues and quotations.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Small Quantities / Personal B2C */}
            <article className="flex flex-col justify-between border border-hairline bg-ivory p-7 transition-colors hover:border-olive sm:p-9">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-olive uppercase">
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Personal &amp; Home · Small Quantities</span>
                  </span>
                  <span className="text-xs text-ink-muted">Pack of 3 · 5 · 10</span>
                </div>

                <h3 className="mt-4 font-editorial text-3xl font-medium text-brown">
                  Shop Traditional Pooja Essentials
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/90 sm:text-base">
                  Explore Sambrani Cups, Dhoopbatti, Agarbatti, Dhoop Cones, Cotton Wicks, and
                  curated Pooja Hampers across classic Indian fragrances—with clean local pricing
                  in USD, AUD, or AED.
                </p>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5 text-xs text-brown">
                  <li className="border border-hairline bg-sand/40 px-2.5 py-1">Sambrani Cups</li>
                  <li className="border border-hairline bg-sand/40 px-2.5 py-1">Dhoopbatti</li>
                  <li className="border border-hairline bg-sand/40 px-2.5 py-1">Agarbatti</li>
                  <li className="border border-hairline bg-sand/40 px-2.5 py-1">Dhoop Cones</li>
                  <li className="border border-hairline bg-sand/40 px-2.5 py-1">Cotton Wicks</li>
                  <li className="border border-hairline bg-sand/40 px-2.5 py-1">Pooja Hamper</li>
                </ul>
              </div>

              <div className="mt-8 border-t border-hairline pt-6">
                <Link
                  href="/products/traditional?mode=b2c"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-olive px-6 py-3 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-brown sm:w-auto"
                >
                  <span>Browse Personal Pooja Range</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Bulk Trade / Wholesale B2B */}
            <article className="flex flex-col justify-between border border-hairline bg-ivory p-7 transition-colors hover:border-brown sm:p-9">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-terracotta uppercase">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span>Bulk Trade · Wholesale &amp; Export</span>
                  </span>
                  <span className="text-xs text-ink-muted">Cartons &amp; Containers</span>
                </div>

                <h3 className="mt-4 font-editorial text-3xl font-medium text-brown">
                  Wholesale FMCG &amp; Pooja Supply
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/90 sm:text-base">
                  For importers, supermarkets, distributors, and temple stores ordering in bulk
                  across Ferrero/Kinder/Nutella/Tic Tac FMCG lines or Pashupati Pooja master
                  cartons.
                </p>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-5 text-xs text-brown">
                  <li className="border border-hairline bg-sand/40 px-2.5 py-1">
                    FMCG Confectionery
                  </li>
                  <li className="border border-hairline bg-sand/40 px-2.5 py-1">
                    Pooja Wholesale Cartons
                  </li>
                  <li className="border border-hairline bg-sand/40 px-2.5 py-1">
                    Multi-SKU Trade Quotes
                  </li>
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
                <Link
                  href="/products"
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-brown px-5 py-3 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-terracotta sm:flex-initial"
                >
                  <span>Explore Bulk Catalogues</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/request-a-quote"
                  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-sm border border-hairline px-5 py-3 text-sm font-semibold text-brown transition-colors hover:bg-sand sm:flex-initial"
                >
                  <span>Request a Quote</span>
                </Link>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* 3. Calm Scrollable Highlights & Direct Contact */}
      <section className="bg-ivory py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 border border-hairline bg-sand/30 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-olive uppercase">
                Questions or Custom Requests?
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-brown">
                Speak With Pashupati Corp Directly
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                Whether you are exploring pooja essentials for your household or coordinating a
                bulk commercial order, reach us directly at{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-medium text-brown underline decoration-brown/30 underline-offset-4"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                or{" "}
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-medium text-brown underline decoration-brown/30 underline-offset-4"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center rounded-sm border border-hairline bg-ivory px-5 py-2.5 text-sm font-medium text-brown transition-colors hover:bg-sand"
              >
                Contact Details
              </Link>
              <Link
                href="/trade"
                className="inline-flex min-h-11 items-center rounded-sm bg-terracotta px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-terracotta-hover"
              >
                Trade Info
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
