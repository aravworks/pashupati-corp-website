import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy (Template)",
  description: "Draft privacy policy template for Pashupati Corp — review before production.",
};

export default function PrivacyPage() {
  return (
    <div className="py-14 sm:py-16">
      <Container className="max-w-3xl">
        <p className="inline-block border border-terracotta/30 bg-terracotta/10 px-2.5 py-1 text-xs font-semibold text-terracotta uppercase">
          Legal Template — Review With Counsel Before Launch
        </p>
        <h1 className="mt-4 font-editorial text-4xl font-medium text-brown">Privacy Policy</h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-charcoal">
          <p>
            <strong>1. Information We Collect:</strong> When you submit a Request for Quotation
            (RFQ) on {siteConfig.domain}, Pashupati Corp collects your name, company name, business
            email, optional phone/WhatsApp number, destination country, and product inquiry details.
          </p>
          <p>
            <strong>2. Purpose of Processing:</strong> Submitted business contact details are used
            solely to evaluate product availability, verify destination import requirements, prepare
            commercial quotations, and communicate regarding trade orders.
          </p>
          <p>
            <strong>3. Data Retention &amp; Contact:</strong> To request correction or deletion of
            your submitted trade inquiry records, email{" "}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-medium text-brown underline"
            >
              {siteConfig.contact.email}
            </a>
            .
          </p>
        </div>
      </Container>
    </div>
  );
}
