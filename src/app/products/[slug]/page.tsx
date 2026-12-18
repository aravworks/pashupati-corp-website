import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldAlert } from "lucide-react";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import { formatIndicativePrice, getProductBySlug } from "@/lib/catalogue";
import { Container } from "@/components/ui/Container";
import { ProductImageFrame } from "@/components/products/ProductImageFrame";
import { LocaleAndModeProvider } from "@/components/traditional/LocaleAndModeProvider";
import { ProductDetailInteractive } from "@/components/traditional/ProductDetailInteractive";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SAMPLE_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.shortSummary,
    ...(product.division === "AGRICULTURAL" ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const formattedPrice = formatIndicativePrice(product);
  const divisionHref =
    product.division === "FMCG"
      ? "/products/fmcg"
      : product.division === "TRADITIONAL"
        ? "/products/traditional"
        : "/products/agricultural";
  const divisionTitle =
    product.division === "FMCG"
      ? "FMCG & Confectionery"
      : product.division === "TRADITIONAL"
        ? "Traditional Indian & Pooja"
        : "Agricultural & Soil (Under Development)";

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-ink-muted">
          <Link href="/products" className="hover:text-brown">
            Products
          </Link>
          <span>/</span>
          <Link href={divisionHref} className="hover:text-brown">
            {divisionTitle}
          </Link>
          <span>/</span>
          <span className="text-brown">{product.skuCode}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <ProductImageFrame
              variant={product.imageVariant}
              alt={product.imageAlt}
              aspect="square"
              isPlaceholder={product.isPlaceholderSample}
            />
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold tracking-wider uppercase">
              <span className="border border-hairline bg-sand/70 px-2.5 py-1 text-brown">
                {product.brandOwnership === "PASHUPATI_HOUSE_BRAND"
                  ? "Pashupati Corp House Brand"
                  : "Traded Branded FMCG"}
              </span>
              <span className="font-mono text-ink-muted">{product.skuCode}</span>
              {product.isPlaceholderSample && (
                <span className="border border-terracotta/30 bg-terracotta/10 px-2.5 py-1 text-terracotta">
                  Sample Placeholder Record
                </span>
              )}
            </div>

            <h1 className="mt-4 font-editorial text-3xl font-medium text-brown sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal">{product.description}</p>

            {/* Division B supports Option A B2C/B2B interactive mode + de-cluttered B2C specs */}
            {product.division === "TRADITIONAL" && product.b2cRetail ? (
              <Suspense
                fallback={
                  <div className="mt-8 border border-hairline bg-sand/35 p-6 text-sm text-ink-muted">
                    Loading options...
                  </div>
                }
              >
                <LocaleAndModeProvider defaultMode="b2c">
                  <ProductDetailInteractive product={product} />
                </LocaleAndModeProvider>
              </Suspense>
            ) : (
              <>
                <div className="mt-8 border border-hairline bg-sand/40 p-6">
                  {formattedPrice && product.b2bQuotable ? (
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                          Indicative B2B Pricing{" "}
                          {product.pricing?.isPlaceholderPrice
                            ? "(Placeholder · Updatable)"
                            : "(Ex-India · Updatable)"}
                        </p>
                        <p className="mt-1 text-2xl font-semibold text-brown tabular-nums-b2b">
                          {formattedPrice}
                        </p>
                        <p className="mt-1 text-xs text-ink-muted">{product.pricing?.priceNote}</p>
                      </div>
                      <Link
                        href={`/request-a-quote?sku=${encodeURIComponent(product.skuCode)}&division=${product.division}`}
                        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm bg-terracotta px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-terracotta-hover"
                      >
                        <span>Request a Quote</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  ) : (
                    <div className="flex items-start gap-3">
                      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-brown">
                          {product.availabilityStatus === "NOT_AVAILABLE" &&
                          product.division === "FMCG"
                            ? "Currently Not Available — Contact Trade Desk for Exact Pricing"
                            : "Not Currently Available for Order or Checkout"}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          {product.availabilityStatus === "NOT_AVAILABLE" &&
                          product.division === "FMCG" ? (
                            <>
                              This item is not in active stock right now. Email{" "}
                              <a
                                href={`mailto:business@pashupaticorp.com?subject=${encodeURIComponent(`Availability & Price Inquiry: ${product.skuCode} (${product.name})`)}`}
                                className="font-semibold text-brown underline underline-offset-2"
                              >
                                business@pashupaticorp.com
                              </a>{" "}
                              for restock schedules and exact tray pricing.
                            </>
                          ) : (
                            "This SKU is gated pending destination regulatory permits, testing, or packaging verification."
                          )}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* B2B Specifications Table (FMCG / Agricultural only) */}
                <div className="mt-8">
                  <h2 className="font-editorial text-2xl font-medium text-brown">
                    Specifications &amp; Handling
                  </h2>
                  <dl className="mt-4 divide-y divide-hairline border-y border-hairline text-sm">
                    <div className="grid grid-cols-3 gap-4 py-3">
                      <dt className="font-medium text-ink-muted">Brand / Line</dt>
                      <dd className="col-span-2 text-brown">
                        {product.brandName}
                        {product.manufacturerName &&
                        product.manufacturerName !== product.brandName
                          ? ` (${product.manufacturerName} · Traded SKU)`
                          : ""}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-3">
                      <dt className="font-medium text-ink-muted">Category</dt>
                      <dd className="col-span-2 text-brown">
                        {product.category} — {product.subcategory}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-3">
                      <dt className="font-medium text-ink-muted">Intended Use</dt>
                      <dd className="col-span-2 text-charcoal">{product.intendedUse}</dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-3">
                      <dt className="font-medium text-ink-muted">Pack Variant</dt>
                      <dd className="col-span-2 text-charcoal">{product.packSize ?? "To be confirmed"}</dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-3">
                      <dt className="font-medium text-ink-muted">Case Pack</dt>
                      <dd className="col-span-2 text-charcoal">{product.casePack ?? "To be confirmed"}</dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-3">
                      <dt className="font-medium text-ink-muted">Country of Origin</dt>
                      <dd className="col-span-2 text-charcoal">
                        {product.countryOfOrigin ?? "To be verified"}
                      </dd>
                    </div>
                    {product.shelfLife && (
                      <div className="grid grid-cols-3 gap-4 py-3">
                        <dt className="font-medium text-ink-muted">Approx. Shelf Life</dt>
                        <dd className="col-span-2 text-charcoal">{product.shelfLife}</dd>
                      </div>
                    )}
                    {product.hsnCode && (
                      <div className="grid grid-cols-3 gap-4 py-3">
                        <dt className="font-medium text-ink-muted">HSN Code</dt>
                        <dd className="col-span-2 font-mono text-xs text-brown">{product.hsnCode}</dd>
                      </div>
                    )}
                    <div className="grid grid-cols-3 gap-4 py-3">
                      <dt className="font-medium text-ink-muted">Export Status</dt>
                      <dd className="col-span-2 text-charcoal">{product.exportAvailabilityNote}</dd>
                    </div>
                    <div className="grid grid-cols-3 gap-4 py-3">
                      <dt className="font-medium text-ink-muted">Documentation</dt>
                      <dd className="col-span-2 text-charcoal">{product.documentationStatus}</dd>
                    </div>
                  </dl>
                </div>

                {/* Market Eligibility */}
                <div className="mt-8">
                  <h2 className="font-editorial text-2xl font-medium text-brown">
                    Market Eligibility &amp; Status
                  </h2>
                  <div className="mt-4 space-y-3">
                    {product.marketEligibility.map((entry) => (
                      <div key={entry.market} className="border border-hairline bg-ivory p-4 text-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-brown">{entry.market}</span>
                          <span className="font-mono text-xs text-terracotta">{entry.status}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">{entry.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="mt-8">
              <Link
                href={divisionHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-brown hover:text-terracotta"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to {divisionTitle}</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
