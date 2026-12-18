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
    <article className="flex h-full flex-col justify-between border border-hairline bg-ivory p-5 transition-colors hover:border-brown/35">
      <div>
        <Link href={`/products/${product.slug}?mode=b2c`} className="block">
          <ProductImageFrame
            variant={product.imageVariant}
            alt={product.imageAlt}
            isPlaceholder={product.isPlaceholderSample}
          />
        </Link>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-wider uppercase">
          <span className="text-olive">Pashupati Corp</span>
          <span className="font-mono text-ink-muted">{product.skuCode}</span>
        </div>

        <h3 className="mt-2 font-editorial text-2xl font-medium leading-snug text-brown">
          <Link href={`/products/${product.slug}?mode=b2c`} className="hover:text-terracotta">
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{product.shortSummary}</p>

        {/* Fragrance options preview */}
        {retail && retail.fragrances.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
              Fragrance / Variant Options
            </p>
            <p className="mt-1 text-xs text-brown">
              {retail.fragrances.slice(0, 3).join(" · ")}
              {retail.fragrances.length > 3 ? ` +${retail.fragrances.length - 3} more` : ""}
            </p>
          </div>
        )}
      </div>

      <div className="mt-5 border-t border-hairline pt-4">
        {/* Pack of 3 / Pack of 5 / Pack of 10 Selector */}
        {retail && (
          <div className="mb-4">
            <span className="block text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
              Select Pack Size
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {retail.packTiers.map((tier) => {
                const active = selectedPack === tier.packCount;
                return (
                  <button
                    key={tier.packCount}
                    type="button"
                    onClick={() => setSelectedPack(tier.packCount)}
                    className={`rounded-sm border py-1.5 text-xs font-medium transition-colors ${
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
          <div className="mb-4 flex items-start gap-2 border border-hairline bg-sand/50 p-2.5 text-xs text-brown">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
            <span>Under destination admissibility review — online purchase disabled.</span>
          </div>
        ) : (
          localizedAmount !== null && (
            <div className="mb-4">
              <p className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                Localized Price ({currency}) ·{" "}
                {retail?.isPlaceholderPrice ? "Sample Placeholder" : "Retail"}
              </p>
              <p className="mt-0.5 text-lg font-semibold text-brown tabular-nums-b2b">
                {formatRetailPrice(localizedAmount, currency)}
              </p>
            </div>
          )
        )}

        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-olive">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isGated ? "Review Pending" : "Pre-Launch Preview"}</span>
          </span>

          <Link
            href={`/products/${product.slug}?mode=b2c`}
            className="inline-flex items-center gap-1.5 rounded-sm bg-olive px-3.5 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-brown"
          >
            <span>{isGated ? "View Status" : "Select Fragrance"}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function TraditionalCatalogExperience({
  coreProducts,
  gatedProducts,
}: TraditionalCatalogExperienceProps) {
  const { mode } = useLocaleAndMode();

  return (
    <div className="space-y-10">
      <TraditionalToolbar />

      {mode === "b2c" ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreProducts.map((product) => (
            <B2CProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Gated Havan Cakes placed strictly at the bottom with explicit admissibility disclosures */}
      {gatedProducts.length > 0 && (
        <section className="border-t border-hairline pt-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
              Regulated Ritual Items · Placed Separately
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-medium text-brown">
              Items Under Destination Admissibility Review
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Havan cakes remain gated from live online purchase and open quotation until
              composition and destination agricultural/customs import clearances are confirmed.
            </p>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
    </div>
  );
}
