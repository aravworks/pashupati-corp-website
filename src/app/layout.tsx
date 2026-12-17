import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import { siteConfig } from "@/data/site-config";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Pashupati Corp — India-Based International Trade & Export",
    template: "%s | Pashupati Corp",
  },
  description:
    "Pashupati Corp connects international buyers with selected FMCG goods and traditional Indian pooja essentials through transparent, relationship-led sourcing and trade.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Pashupati Corp",
    title: "Pashupati Corp — Rooted in India. Connected to Global Markets.",
    description:
      "International B2B sourcing and export across FMCG & Confectionery and Traditional Indian Pooja Products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col surface-paper text-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-brown focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
