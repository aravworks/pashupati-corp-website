import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PreLaunchWaitlistForm } from "@/components/traditional/PreLaunchWaitlistForm";

export const metadata: Metadata = {
  title: "United States Market Preview",
  description:
    "Future US consumer retail and Indian grocery trade for eligible Pashupati Corp traditional pooja products.",
};

export default function UnitedStatesMarketPage() {
  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="max-w-3xl border-b border-hairline pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-olive uppercase">
            United States · Direct Retail Preview &amp; Wholesale Enquiries
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-brown sm:text-5xl">
            Authentic Indian Ritual Essentials—Prepared for US Homes
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            We are building Pashupati Corp&apos;s own direct-to-consumer storefront for Sambrani
            Cups, Dhoopbatti, Agarbatti, Dhoop Cones, Cotton Wicks, and Pooja Hampers—with
            transparent USD pricing across Pack of 3, 5, and 10 tiers once US admissibility and
            fulfilment clearances are finalized.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <section className="border border-hairline bg-ivory p-7">
              <h2 className="font-editorial text-2xl font-medium text-brown">
                Admissibility Before Checkout
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                Being sold traditionally in India does not automatically make an item admissible
                into the United States. Core botanical incense, dhoop, and cotton wicks are targeted
                for initial US launch, while Havan Cakes remain strictly gated until federal
                USDA/APHIS and US CBP requirements are verified.
              </p>
            </section>

            <section className="flex items-start gap-3 border border-terracotta/30 bg-sand/45 p-6 text-sm">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
              <div>
                <p className="font-semibold text-brown">
                  Direct US Consumer Checkout Not Yet Active
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Online payment capture remains intentionally disabled until US fulfilment and
                  product clearance are live. Join the launch waitlist below or submit a B2B
                  inquiry for US Indian grocery stores and temple supply.
                </p>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-hairline bg-[#EFE7D6] p-7">
              <h2 className="font-editorial text-2xl font-medium text-brown">
                Explore Traditional Catalogue
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                Preview fragrance options, Pack of 3 / 5 / 10 bundles, and localized USD pricing
                across our Pashupati Corp pooja collection.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/products/traditional?mode=b2c"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-olive px-5 py-3 text-xs font-semibold tracking-wide text-ivory hover:bg-brown"
                >
                  <span>Browse B2C Pooja Preview</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/request-a-quote?division=TRADITIONAL"
                  className="inline-flex items-center justify-center rounded-sm border border-hairline bg-ivory px-5 py-3 text-xs font-semibold text-brown hover:bg-sand"
                >
                  US Wholesale / Store Enquiry
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-12">
          <PreLaunchWaitlistForm />
        </div>
      </Container>
    </div>
  );
}
