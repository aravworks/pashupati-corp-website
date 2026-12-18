"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldAlert, Sparkles } from "lucide-react";
import { formatRetailPrice } from "@/lib/catalogue";
import type { PackCount, ProductRecord } from "@/types/catalogue";
import { ProductImageFrame } from "@/components/products/ProductImageFrame";
import { ProductCard } from "@/components/products/ProductCard";
import { useLocaleAndMode } from "./LocaleAndModeProvider";
import { TraditionalToolbar } from "./TraditionalToolbar";

interface TraditionalCatalogExperienceProps {
  coreProducts: ProductRecord[];
  gatedProducts: ProductRecord[];
}

function B2CProductCard({ product }: { product: ProductRecord }) {
  const { currency } = useLocaleAndMode();
  const retail = product.b2cRetail;
  const [selectedPack, setSelectedPack] = useState<PackCount>(3);

  const activeTier =
    retail?.packTiers.find((t) => t.packCount === selectedPack) ?? retail?.packTiers[0];
  const localizedAmount = activeTier ? activeTier.prices[currency] : null;
  const isGated = retail?.checkoutEligibility === "UNDER_REGULATORY_REVIEW";

  return (
    <article className="flex h-full flex-col justify-between border border-hairline bg-ivory p-5 transition-colors hover:border-olive/50 sm:p-6">
      <div>
        <Link href={`/products/${product.slug}?mode=b2c`} className="block">
          <ProductImageFrame
            variant={product.imageVariant}
            alt={product.imageAlt}
            isPlaceholder={product.isPlaceholderSample}
          />
        </Link>

        <div className="mt-4 flex items-center justify-between gap-2 text-[11px] font-medium tracking-wider uppercase">
          <span className="text-olive">{product.category}</span>
          {retail && retail.fragrances.length > 1 && (
            <span className="text-ink-muted">{retail.fragrances.length} Fragrances</span>
          )}
        </div>

        <h3 className="mt-2 font-editorial text-2xl font-medium leading-snug text-brown">
          <Link href={`/products/${product.slug}?mode=b2c`} className="hover:text-terracotta">
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {retail?.netWeightNote ?? product.shortSummary}
        </p>
      </div>

      <div className="mt-5 border-t border-hairline pt-4">
        {/* Pack of 3 / Pack of 5 / Pack of 10 Selector */}
        {retail && (
          <div className="mb-4">
            <span className="block text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
              Pack Size
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {retail.packTiers.map((tier) => {
                const active = selectedPack === tier.packCount;
                return (
                  <button
                    key={tier.packCount}
                    type="button"
                    onClick={() => setSelectedPack(tier.packCount)}
                    className={`min-h-9 rounded-sm border py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-brown bg-brown text-ivory"
                        : "border-hairline bg-ivory text-brown hover:bg-sand"
                    }`}
                  >
                    {tier.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Localized Retail Price */}
        {isGated ? (
          <div className="mb-4 flex items-start gap-2 border border-hairline bg-sand/40 p-2.5 text-xs text-ink-muted">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
            <span>Availability varies by country — coming separately.</span>
          </div>
        ) : (
          localizedAmount !== null && (
            <div className="mb-4 flex items-baseline justify-between gap-2">
              <span className="text-lg font-semibold text-brown tabular-nums-b2b">
                {formatRetailPrice(localizedAmount, currency)}
              </span>
              <span className="text-[11px] text-ink-muted">
                {retail?.isPlaceholderPrice ? `Sample ${currency}` : currency}
              </span>
            </div>
          )
        )}

        <Link
          href={`/products/${product.slug}?mode=b2c`}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm bg-olive px-4 py-2.5 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-brown"
        >
          <span>{isGated ? "View Availability Info" : "Choose Fragrance & Pack"}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function TraditionalCatalogExperience({
  coreProducts,
  gatedProducts,
}: TraditionalCatalogExperienceProps) {
  const { mode, setMode } = useLocaleAndMode();

  return (
    <div className="space-y-8">
      {/* Mode-aware editorial header: clean & warm for B2C, structured for B2B */}
      <div className="border-b border-hairline pb-7">
        <p className="text-xs font-semibold tracking-[0.18em] text-olive uppercase">
          {mode === "b2c" ? "Pashupati Pooja Range · Home & Ritual" : "Division B · Wholesale & Export"}
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-medium text-brown sm:text-5xl">
          Traditional Indian &amp; Pooja Products
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {mode === "b2c"
            ? "Handcrafted incense, sambrani cups, dhoop, cotton wicks, and festive pooja hampers prepared for daily prayer and home worship in Pack of 3, 5, and 10."
            : "Pashupati Corp house-brand pooja collection available in wholesale boxes and export master cartons with indicative Ex-India INR pricing and formal RFQ support."}
        </p>

        {mode === "b2b" && (
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/request-a-quote?division=TRADITIONAL"
              className="inline-flex items-center rounded-sm bg-brown px-5 py-2.5 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-terracotta"
            >
              Request Traditional B2B Quote
            </Link>
            <Link
              href="/trade"
              className="inline-flex items-center rounded-sm border border-hairline px-5 py-2.5 text-xs font-semibold text-brown transition-colors hover:bg-sand"
            >
              View Trade &amp; 70% Advance Terms
            </Link>
          </div>
        )}
      </div>

      <TraditionalToolbar />

      {mode === "b2c" ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreProducts.map((product) => (
            <B2CProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Separated bottom section: subtle for B2C shoppers, detailed for B2B */}
      {gatedProducts.length > 0 && (
        <section className="border-t border-hairline pt-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{mode === "b2c" ? "Launching Separately" : "Regulated Ritual Items"}</span>
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-medium text-brown">
              {mode === "b2c"
                ? "Havan Cakes (Regional Availability Pending)"
                : "Items Under Destination Admissibility Review"}
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              {mode === "b2c"
                ? "Availability of ceremonial havan cakes depends on local import rules in your country and will open separately once cleared."
                : "Havan cakes remain gated from live online purchase and open quotation until composition and destination agricultural/customs import clearances are confirmed."}
            </p>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gatedProducts.map((product) =>
              mode === "b2c" ? (
                <B2CProductCard key={product.id} product={product} />
              ) : (
                <ProductCard key={product.id} product={product} />
              ),
            )}
          </div>
        </section>
      )}

      {mode === "b2c" && (
        <div className="border-t border-hairline pt-6 text-xs text-ink-muted">
          Buying master cartons for a grocery store, temple, or distributor?{" "}
          <button
            type="button"
            onClick={() => setMode("b2b")}
            className="font-semibold text-brown underline underline-offset-4 hover:text-terracotta"
          >
            Switch to Wholesale / B2B View →
          </button>
        </div>
      )}
    </div>
  );
}
