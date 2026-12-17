import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact Pashupati Corp",
  description:
    "Direct trade email, phone, and WhatsApp contact details for Pashupati Corp.",
};

export default function ContactPage() {
  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="max-w-3xl border-b border-hairline pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
            Direct Communication
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-brown sm:text-5xl">
            Contact Pashupati Corp
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Reach our trade desk directly for commercial inquiries, documentation verification, or
            quotation follow-ups.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div className="border border-hairline bg-ivory p-6">
            <Mail className="h-5 w-5 text-terracotta" aria-hidden="true" />
            <h2 className="mt-4 font-editorial text-2xl font-medium text-brown">Business Email</h2>
            <p className="mt-2 text-xs text-ink-muted">For RFQs, price lists, and trade documents</p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-4 inline-block text-sm font-semibold text-brown underline underline-offset-4 hover:text-terracotta"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          <div className="border border-hairline bg-ivory p-6">
            <Phone className="h-5 w-5 text-terracotta" aria-hidden="true" />
            <h2 className="mt-4 font-editorial text-2xl font-medium text-brown">
              Phone &amp; WhatsApp
            </h2>
            <p className="mt-2 text-xs text-ink-muted">Direct business line (India IST)</p>
            <div className="mt-4 flex flex-col gap-2 text-sm font-semibold text-brown">
              <a href={siteConfig.contact.phoneHref} className="hover:text-terracotta">
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-olive underline underline-offset-4"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="border border-hairline bg-sand/40 p-6">
            <h2 className="font-editorial text-2xl font-medium text-brown">Office Location</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {siteConfig.contact.locationPlaceholder}
            </p>
            <Link
              href="/request-a-quote"
              className="mt-6 inline-block rounded-sm bg-brown px-4 py-2.5 text-xs font-semibold text-ivory hover:bg-terracotta"
            >
              Submit Structured RFQ
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
