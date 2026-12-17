import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About Pashupati Corp",
  description:
    "Company overview, commercial divisions, and verified registration placeholders for Pashupati Corp.",
};

export default function AboutPage() {
  return (
    <div className="py-14 sm:py-16">
      <Container>
        <div className="max-w-3xl border-b border-hairline pb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-terracotta uppercase">
            Company Profile
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-medium text-brown sm:text-5xl">
            About Pashupati Corp
          </h1>
          <p className="mt-4 text-sm text-ink-muted">
            {siteConfig.contact.locationPlaceholder}
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="border border-hairline bg-ivory p-6 sm:p-8">
              <p className="mb-3 inline-block border border-terracotta/30 bg-terracotta/10 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-terracotta uppercase">
                Editable Placeholder Story (~600 chars)
              </p>
              <p className="text-base leading-relaxed text-charcoal">
                {siteConfig.companyStoryPlaceholder.text}
              </p>
            </div>

            <div className="border border-hairline bg-sand/35 p-6 sm:p-8">
              <h2 className="font-editorial text-2xl font-medium text-brown">
                Commercial Structure
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal">
                <li>
                  <strong>FMCG &amp; Confectionery:</strong> Independent merchant trading and export
                  sourcing—without claiming authorized manufacturer distributorship unless verified.
                </li>
                <li>
                  <strong>Traditional Indian &amp; Pooja Products:</strong> Marketed under the
                  Pashupati Corp house brand for wholesale trade and future US direct retail.
                </li>
                <li>
                  <strong>Agricultural &amp; Soil Products:</strong> Managed strictly as a separate
                  Pashupati Corp division under technical and regulatory development.
                </li>
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-hairline bg-ivory p-6 sm:p-8">
              <h2 className="font-editorial text-2xl font-medium text-brown">
                Registrations &amp; Particulars
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                Placeholder values for the four registrations held by Pashupati Corp—replace with
                verified numbers prior to launch.
              </p>

              <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
                {siteConfig.registrations.map((reg) => (
                  <div key={reg.label} className="py-3.5">
                    <dt className="text-xs font-semibold tracking-wider text-terracotta uppercase">
                      {reg.label}
                    </dt>
                    <dd className="mt-1 font-mono text-sm text-brown">{reg.value}</dd>
                    <dd className="mt-0.5 text-xs text-ink-muted">{reg.note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
