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
    <div className="mt-8 space-y-6">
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
        <div className="space-y-6 border border-hairline bg-sand/35 p-6">
          {/* Locality Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-ink-muted uppercase">
              <Globe className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>
                Locality ({isAutoDetected ? "Detected" : "Selected"}: {LOCALITIES[locality].shortLabel})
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
              1. Select Fragrance / Variant
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {retail.fragrances.map((fragrance) => {
                const active = selectedFragrance === fragrance;
                return (
                  <button
                    key={fragrance}
                    type="button"
                    onClick={() => setSelectedFragrance(fragrance)}
                    className={`rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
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
              2. Select Pack Size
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
                  Variant SKU: <span className="font-mono text-brown">{activeVariantSku}</span>
                </p>
                <p className="mt-1 text-2xl font-semibold text-brown tabular-nums-b2b">
                  {formatRetailPrice(unitPrice * quantity, currency)}
                </p>
                <p className="text-[11px] text-ink-muted">
                  {retail.isPlaceholderPrice
                    ? `Sample ${currency} retail price — updating from SKU sheet`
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
                <strong>Checkout Disabled:</strong> This item is currently under regulatory
                admissibility review for international markets and cannot be purchased online.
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
                Online ordering activates once regional compliance &amp; fulfilment go live.{" "}
                <Link
                  href="/products/traditional#waitlist"
                  className="font-semibold text-terracotta underline underline-offset-4"
                >
                  Join the Pre-Launch Waitlist →
                </Link>
              </p>
            </div>
          )}

          {/* Consumer Disclosures (Net Weight, Shipping, Returns & Tax) */}
          <div className="space-y-2 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
            <p>
              <strong className="text-brown">Net Weight &amp; Format:</strong> {retail.netWeightNote}
            </p>
            <p>
              <strong className="text-brown">Shipping Expectations:</strong>{" "}
              {retail.shippingDisclosure}
            </p>
            <p>
              <strong className="text-brown">Returns &amp; Taxes:</strong>{" "}
              {retail.returnsAndTaxDisclosure}
            </p>
          </div>
        </div>
      ) : (
        /* Wholesale B2B Ordering Panel */
        <div className="border border-hairline bg-sand/40 p-6">
          {b2bFormatted && product.b2bQuotable ? (
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  Indicative B2B Pricing{" "}
                  {product.pricing?.isPlaceholderPrice ? "(Placeholder · Updatable)" : ""}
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
                  This SKU is gated pending destination regulatory permits, composition verification,
                  and customs clearance.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
