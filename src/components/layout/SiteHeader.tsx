import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "./BrandMark";
import { MobileMenu } from "./MobileMenu";

// Strict division isolation: Agricultural/cow-dung is deliberately excluded from primary top nav
const PRIMARY_NAV = [
  { label: "Products", href: "/products" },
  { label: "FMCG", href: "/products/fmcg" },
  { label: "Traditional Products", href: "/products/traditional" },
  { label: "Trade", href: "/trade" },
  { label: "About", href: "/about" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-ivory/95 backdrop-blur-sm">
      {/* Subtle trade contact bar */}
      <div className="hidden border-b border-hairline bg-sand/55 lg:block">
        <Container className="flex h-9 items-center justify-between text-xs text-ink-muted">
          <p className="tracking-wide">
            B2B Export &amp; Sourcing Desk · Middle East Focus · Future US Consumer Readiness
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-brown"
            >
              <Mail className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </a>
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-brown"
            >
              <Phone className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </Container>
      </div>

      {/* Main navigation bar */}
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <BrandMark />

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-charcoal transition-colors hover:text-terracotta"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/request-a-quote"
            className="hidden rounded-sm bg-brown px-4 py-2.5 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-terracotta sm:inline-flex"
          >
            Request a Quote
          </Link>
          <MobileMenu navItems={PRIMARY_NAV} />
        </div>
      </Container>
    </header>
  );
}
