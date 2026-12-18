"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Globe, Minus, Plus, ShieldAlert, ShoppingBag } from "lucide-react";
import { LOCALITIES, formatIndicativePrice, formatRetailPrice } from "@/lib/catalogue";
import type { LocalityCode, PackCount, ProductRecord } from "@/types/catalogue";
import { useLocaleAndMode } from "./LocaleAndModeProvider";

interface ProductDetailInteractiveProps {
  product: ProductRecord;
}

export function ProductDetailInteractive({ product }: ProductDetailInteractiveProps) {
  const { mode, setMode, locality, setLocality, currency, isAutoDetected } = useLocaleAndMode();
  const retail = product.b2cRetail;

  const [selectedFragrance, setSelectedFragrance] = useState<string>(
    retail?.fragrances[0] ?? "Classic",
  );
  const [selectedPack, setSelectedPack] = useState<PackCount>(3);
  const [quantity, setQuantity] = useState(1);

  const b2bFormatted = formatIndicativePrice(product);
  const activeTier =
    retail?.packTiers.find((t) => t.packCount === selectedPack) ?? retail?.packTiers[0];
  const unitPrice = activeTier ? activeTier.prices[currency] : null;
  const isGated = retail?.checkoutEligibility === "UNDER_REGULATORY_REVIEW";

  const fragranceSlug = selectedFragrance
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 12);
  const activeVariantSku = `${product.skuCode}-${fragranceSlug}-P${selectedPack}`;

  return (
    <div className="mt-8 space-y-8">
      {/* Option A Mode Switch */}
      <div className="inline-flex flex-wrap gap-1.5 border border-hairline bg-sand/45 p-1">
        <button
          type="button"
          onClick={() => setMode("b2c")}
          className={`inline-flex min-h-10 items-center gap-2 rounded-sm px-4 py-2 text-xs font-semibold transition-colors ${
            mode === "b2c" ? "bg-olive text-ivory" : "text-brown hover:bg-ivory"
          }`}
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Personal Shopping (B2C)</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("b2b")}
          className={`inline-flex min-h-10 items-center gap-2 rounded-sm px-4 py-2 text-xs font-semibold transition-colors ${
            mode === "b2b" ? "bg-brown text-ivory" : "text-brown hover:bg-ivory"
          }`}
        >
          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Wholesale / B2B Quote</span>
        </button>
      </div>

      {mode === "b2c" && retail ? (
        <>
          <div className="space-y-6 border border-hairline bg-sand/35 p-5 sm:p-6">
            {/* Locality Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                <Globe className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>
                  Currency ({isAutoDetected ? "Detected" : "Selected"}:{" "}
                  {LOCALITIES[locality].shortLabel})
                </span>
              </span>

              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(LOCALITIES) as LocalityCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLocality(code)}
                    className={`rounded-sm border px-2.5 py-1 text-xs font-medium transition-colors ${
                      locality === code
                        ? "border-brown bg-brown text-ivory"
                        : "border-hairline bg-ivory text-brown hover:bg-sand"
                    }`}
                  >
                    {LOCALITIES[code].shortLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Fragrance Picker */}
            <div>
              <p className="text-xs font-semibold tracking-wider text-brown uppercase">
                1. Choose Fragrance
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {retail.fragrances.map((fragrance) => {
                  const active = selectedFragrance === fragrance;
                  return (
                    <button
                      key={fragrance}
                      type="button"
                      onClick={() => setSelectedFragrance(fragrance)}
                      className={`min-h-9 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
                        active
                          ? "border-olive bg-olive text-ivory"
                          : "border-hairline bg-ivory text-brown hover:bg-sand"
                      }`}
                    >
                      {fragrance}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pack of 3 / Pack of 5 / Pack of 10 Picker */}
            <div>
              <p className="text-xs font-semibold tracking-wider text-brown uppercase">
                2. Choose Pack Size
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {retail.packTiers.map((tier) => {
                  const active = selectedPack === tier.packCount;
                  return (
                    <button
                      key={tier.packCount}
                      type="button"
                      onClick={() => setSelectedPack(tier.packCount)}
                      className={`rounded-sm border p-3 text-left transition-colors ${
                        active
                          ? "border-brown bg-brown text-ivory"
                          : "border-hairline bg-ivory text-brown hover:bg-sand"
                      }`}
                    >
                      <span className="block text-xs font-semibold">{tier.label}</span>
                      <span
                        className={`mt-1 block text-xs tabular-nums-b2b ${
                          active ? "text-sand" : "text-ink-muted"
                        }`}
                      >
                        {formatRetailPrice(tier.prices[currency], currency)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Localized Total */}
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-hairline pt-5">
              <div>
                <span className="block text-xs font-semibold tracking-wider text-brown uppercase">
                  Quantity
                </span>
                <div className="mt-2 inline-flex items-center border border-hairline bg-ivory">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex h-10 w-10 items-center justify-center text-brown hover:bg-sand"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold text-brown tabular-nums-b2b">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="inline-flex h-10 w-10 items-center justify-center text-brown hover:bg-sand"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {unitPrice !== null && (
                <div className="text-left sm:text-right">
                  <p className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                    Selected: <span className="font-mono text-brown">{activeVariantSku}</span>
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-brown tabular-nums-b2b">
                    {formatRetailPrice(unitPrice * quantity, currency)}
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    {retail.isPlaceholderPrice
                      ? `Sample ${currency} retail price — updating soon`
                      : `${currency} retail price`}
                  </p>
                </div>
              )}
            </div>

            {/* Checkout Gate + Waitlist Link */}
            {isGated ? (
              <div className="flex items-start gap-3 border border-terracotta/30 bg-ivory p-4 text-xs text-brown">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                <p>
                  <strong>Online Ordering Not Yet Open:</strong> This item is pending regional
                  import clearance in selected countries.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-sm border border-hairline bg-sand-muted px-5 py-3 text-sm font-semibold text-brown/70"
                >
                  Direct Checkout Launching Soon ({LOCALITIES[locality].shortLabel})
                </button>
                <p className="text-xs text-ink-muted">
                  Want an alert the day direct ordering opens?{" "}
                  <Link
                    href="/products/traditional#waitlist"
                    className="font-semibold text-terracotta underline underline-offset-4"
                  >
                    Join the Pre-Launch Waitlist →
                  </Link>
                </p>
              </div>
            )}
          </div>

          {/* De-cluttered Consumer Details (No HSN codes, case packs, or export legalese) */}
          <div className="border border-hairline bg-ivory p-5 sm:p-6">
            <h2 className="font-editorial text-2xl font-medium text-brown">
              In the Box &amp; Care
            </h2>
            <dl className="mt-4 divide-y divide-hairline border-t border-hairline text-sm">
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="font-medium text-ink-muted">Contents</dt>
                <dd className="col-span-2 text-charcoal">{retail.netWeightNote}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="font-medium text-ink-muted">Ritual Use</dt>
                <dd className="col-span-2 text-charcoal">{product.intendedUse}</dd>
              </div>
              {product.shelfLife && (
                <div className="grid grid-cols-3 gap-4 py-3">
                  <dt className="font-medium text-ink-muted">Freshness</dt>
                  <dd className="col-span-2 text-charcoal">{product.shelfLife}</dd>
                </div>
              )}
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="font-medium text-ink-muted">Origin</dt>
                <dd className="col-span-2 text-charcoal">{product.countryOfOrigin ?? "India"}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="font-medium text-ink-muted">Delivery</dt>
                <dd className="col-span-2 text-ink-muted">{retail.shippingDisclosure}</dd>
              </div>
            </dl>
          </div>
        </>
      ) : (
        /* Wholesale B2B Ordering Panel + Full Trade Specs */
        <>
          <div className="border border-hairline bg-sand/40 p-6">
            {b2bFormatted && product.b2bQuotable ? (
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                    Indicative B2B Pricing{" "}
                    {product.pricing?.isPlaceholderPrice
                      ? "(Placeholder · Updatable)"
                      : "(Ex-India · Updatable)"}
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-brown tabular-nums-b2b">
                    {b2bFormatted}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">{product.pricing?.priceNote}</p>
                </div>
                <Link
                  href={`/request-a-quote?sku=${encodeURIComponent(product.skuCode)}&division=TRADITIONAL`}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-sm bg-terracotta px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-terracotta-hover"
                >
                  <span>Request a Trade Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-brown">
                    Not Currently Available for Open Trade Quotation
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    This SKU is gated pending destination regulatory permits, composition
                    verification, and customs clearance.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 className="font-editorial text-2xl font-medium text-brown">
              Wholesale Specifications &amp; Handling
            </h2>
            <dl className="mt-4 divide-y divide-hairline border-y border-hairline text-sm">
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="font-medium text-ink-muted">Brand / Line</dt>
                <dd className="col-span-2 text-brown">{product.brandName}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="font-medium text-ink-muted">Pack Variant</dt>
                <dd className="col-span-2 text-charcoal">{product.packSize ?? "To be confirmed"}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="font-medium text-ink-muted">Case Pack</dt>
                <dd className="col-span-2 text-charcoal">{product.casePack ?? "To be confirmed"}</dd>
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

          <div>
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
    </div>
  );
}
