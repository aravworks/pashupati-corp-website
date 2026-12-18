import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import type { ProductRecord } from "@/types/catalogue";
import { formatIndicativePrice } from "@/lib/catalogue";
import { ProductImageFrame } from "./ProductImageFrame";

interface ProductCardProps {
  product: ProductRecord;
}

const AVAILABILITY_LABEL: Record<ProductRecord["availabilityStatus"], string> = {
  AVAILABLE: "Available",
  SOON_TO_BE_LAUNCHED: "Soon to be Launched",
  ENQUIRY_ONLY: "Enquiry Only",
  AVAILABILITY_TO_BE_CONFIRMED: "Availability to be Confirmed",
  UNDER_REGULATORY_REVIEW: "Market Eligibility Under Review",
  NOT_AVAILABLE: "Not Available",
};

export function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = formatIndicativePrice(product);
  const statusLabel = AVAILABILITY_LABEL[product.availabilityStatus];

  return (
    <article className="flex h-full flex-col justify-between border border-hairline bg-ivory p-5 transition-colors hover:border-brown/35">
      <div>
        <Link href={`/products/${product.slug}`} className="block">
          <ProductImageFrame
            variant={product.imageVariant}
            alt={product.imageAlt}
            isPlaceholder={product.isPlaceholderSample}
          />
        </Link>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium tracking-wider uppercase">
          <span className="text-terracotta">
            {product.brandName} · {product.category}
          </span>
          <span className="font-mono text-ink-muted">{product.skuCode}</span>
        </div>

        <h3 className="mt-2 font-editorial text-2xl font-medium leading-snug text-brown">
          <Link href={`/products/${product.slug}`} className="hover:text-terracotta">
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{product.shortSummary}</p>
      </div>

      <div className="mt-6 border-t border-hairline pt-4">
        {/* B2B Pricing Display (Controlled by eligibility & stock) */}
        {formattedPrice && product.b2bQuotable ? (
          <div className="mb-4">
            <p className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
              Indicative B2B Price{" "}
              {product.pricing?.isPlaceholderPrice ? "(Sample · Updatable)" : "(Ex-India)"}
            </p>
            <p className="mt-0.5 text-base font-semibold text-brown tabular-nums-b2b">
              {formattedPrice}
            </p>
          </div>
        ) : (
          <div className="mb-4 flex items-start gap-2 border border-hairline bg-sand/50 p-2.5 text-xs text-brown">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
            <span>
              {product.availabilityStatus === "NOT_AVAILABLE"
                ? "Currently Not Available — mail business@pashupaticorp.com for restock & exact pricing."
                : `${statusLabel} — online ordering disabled pending clearance.`}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-olive">{statusLabel}</span>

          <div className="flex items-center gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="rounded-sm border border-hairline px-3 py-2 text-xs font-medium text-brown transition-colors hover:bg-sand"
            >
              Specifications
            </Link>
            {product.b2bQuotable && (
              <Link
                href={`/request-a-quote?sku=${encodeURIComponent(product.skuCode)}&division=${product.division}`}
                className="inline-flex items-center gap-1.5 rounded-sm bg-brown px-3 py-2 text-xs font-medium text-ivory transition-colors hover:bg-terracotta"
              >
                <span>Quote</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
