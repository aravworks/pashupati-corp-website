"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/data/site-config";

interface NavItem {
  label: string;
  href: string;
}

interface MobileMenuProps {
  navItems: readonly NavItem[];
}

export function MobileMenu({ navItems }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-hairline bg-ivory text-brown transition-colors hover:bg-sand"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-x-0 top-[72px] bottom-0 z-50 overflow-y-auto border-t border-hairline bg-ivory px-6 py-8 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-hairline">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-h-12 items-center justify-between py-3 text-base font-medium transition-colors ${
                    active ? "text-terracotta" : "text-brown hover:text-terracotta"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 space-y-4">
            <Link
              href="/request-a-quote"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-terracotta px-5 py-3 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-terracotta-hover"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <div className="border-t border-hairline pt-6 text-sm text-ink-muted">
              <p className="text-xs font-semibold tracking-wider text-brown uppercase">
                Direct Trade Desk
              </p>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="mt-3 flex items-center gap-2.5 py-1.5 text-charcoal hover:text-terracotta"
              >
                <Mail className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="mt-1 flex items-center gap-2.5 py-1.5 text-charcoal hover:text-terracotta"
              >
                <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
