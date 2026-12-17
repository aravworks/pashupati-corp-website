import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-brown text-ivory">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Column 1: Identity & Verified Registration Placeholders */}
          <div className="lg:col-span-4">
            <BrandMark inverted />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand/85">
              India-based trading and export enterprise supplying selected consumer goods and
              traditional Indian pooja essentials to international trade partners.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-sand/15 pt-5 text-xs">
              {siteConfig.registrations.map((reg) => (
                <div key={reg.label}>
                  <dt className="text-sand/60 uppercase tracking-wider">{reg.label}</dt>
                  <dd className="mt-0.5 font-mono text-[11px] text-sand/90">{reg.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Column 2: Product Divisions (Division C placed strictly last and isolated) */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-sand/70 uppercase">
              Product Divisions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/products" className="text-ivory/90 transition-colors hover:text-sand">
                  All Product Catalogues
                </Link>
              </li>
              <li>
                <Link
                  href="/products/fmcg"
                  className="text-ivory/90 transition-colors hover:text-sand"
                >
                  FMCG &amp; Confectionery
                </Link>
              </li>
              <li>
                <Link
                  href="/products/traditional"
                  className="text-ivory/90 transition-colors hover:text-sand"
                >
                  Traditional Indian &amp; Pooja
                </Link>
              </li>
            </ul>

            <div className="mt-5 border-t border-sand/15 pt-4">
              <p className="text-[11px] tracking-wider text-sand/55 uppercase">
                Separate Division (Under Development)
              </p>
              <Link
                href="/products/agricultural"
                className="mt-1.5 inline-block text-xs text-sand/80 underline decoration-sand/30 underline-offset-4 transition-colors hover:text-ivory"
              >
                Agricultural &amp; Soil Products →
              </Link>
            </div>
          </div>

          {/* Column 3: Trade & Target Markets */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-sand/70 uppercase">
              Trade &amp; Markets
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/trade" className="text-ivory/90 transition-colors hover:text-sand">
                  Wholesale &amp; Trade Terms
                </Link>
              </li>
              <li>
                <Link
                  href="/request-a-quote"
                  className="text-ivory/90 transition-colors hover:text-sand"
                >
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link href="/markets" className="text-ivory/90 transition-colors hover:text-sand">
                  Markets Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/markets/middle-east"
                  className="text-ivory/90 transition-colors hover:text-sand"
                >
                  Middle East &amp; GCC
                </Link>
              </li>
              <li>
                <Link
                  href="/markets/united-states"
                  className="text-ivory/90 transition-colors hover:text-sand"
                >
                  United States (Preview)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Legal */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-sand/70 uppercase">
              Contact &amp; Corporate
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-ivory/90 transition-colors hover:text-sand"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-ivory/90 transition-colors hover:text-sand"
                >
                  {siteConfig.contact.phoneDisplay} (Call / WhatsApp)
                </a>
              </li>
              <li className="text-xs text-sand/70">{siteConfig.contact.locationPlaceholder}</li>
            </ul>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-sand/15 pt-4 text-xs text-sand/75">
              <li>
                <Link href="/about" className="hover:text-ivory">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ivory">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-ivory">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-ivory">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-sand/15 pt-6 text-xs text-sand/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.</p>
          <p>
            Indicative catalogue information subject to formal quotation, availability, and
            destination import compliance.
          </p>
        </div>
      </Container>
    </footer>
  );
}
