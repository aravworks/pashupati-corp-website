import type { ProductRecord } from "@/types/catalogue";

interface ProductImageFrameProps {
  variant: ProductRecord["imageVariant"];
  alt: string;
  aspect?: "4/3" | "square";
  isPlaceholder?: boolean;
}

const VARIANT_LABELS: Record<ProductRecord["imageVariant"], { title: string; motif: string }> = {
  confectionery: { title: "Confectionery Trade Format", motif: "Division A · FMCG" },
  spread: { title: "Glass Jar & Case Format", motif: "Division A · FMCG" },
  mints: { title: "Display Tray Format", motif: "Division A · FMCG" },
  biscuits: { title: "Ambient Carton Format", motif: "Division A · FMCG" },
  beverages: { title: "24-Unit Tray Format", motif: "Division A · FMCG" },
  agarbatti: { title: "Hand-Rolled Incense Box", motif: "Pashupati Corp · Pooja" },
  dhoop: { title: "Botanical Dhoop Sticks", motif: "Pashupati Corp · Pooja" },
  cones: { title: "Aromatic Dhoop Cones", motif: "Pashupati Corp · Pooja" },
  "cotton-wicks": { title: "Hand-Rolled Cotton Wicks", motif: "Pashupati Corp · Pooja" },
  "pooja-hamper": { title: "Curated Pooja Gift Hamper", motif: "Pashupati Corp · Pooja" },
  "havan-cakes": { title: "Havan Cakes · Gated Review", motif: "Admissibility Review" },
  "agricultural-soil": { title: "Soil Product · In Development", motif: "Division C · Isolated" },
};

export function ProductImageFrame({
  variant,
  alt,
  aspect = "4/3",
  isPlaceholder = true,
}: ProductImageFrameProps) {
  const meta = VARIANT_LABELS[variant];
  const isFmcg =
    variant === "confectionery" ||
    variant === "spread" ||
    variant === "mints" ||
    variant === "biscuits" ||
    variant === "beverages";
  const isRestricted = variant === "havan-cakes" || variant === "agricultural-soil";

  const bgClass = isRestricted
    ? "bg-sand-muted/70"
    : isFmcg
      ? "bg-sand/70"
      : "bg-[#EDE5D5]";

  const strokeHex = isRestricted ? "#5B554E" : isFmcg ? "#392C25" : "#52614A";

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex w-full flex-col justify-between overflow-hidden border border-hairline p-5 ${
        aspect === "square" ? "aspect-square" : "aspect-[4/3]"
      } ${bgClass}`}
    >
      {/* Subtle architectural corner marks */}
      <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
        <span>{meta.motif}</span>
        {isPlaceholder && (
          <span className="border border-hairline bg-ivory/80 px-2 py-0.5 text-[9px] text-brown">
            Illustrative Placeholder
          </span>
        )}
      </div>

      {/* Restrained geometric packaging silhouette */}
      <div className="my-auto flex items-center justify-center py-4">
        <svg
          width="92"
          height="92"
          viewBox="0 0 96 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="opacity-75"
        >
          <rect x="14" y="14" width="68" height="68" rx="2" stroke={strokeHex} strokeWidth="1.2" />
          <rect
            x="22"
            y="22"
            width="52"
            height="52"
            stroke={strokeHex}
            strokeWidth="0.9"
            strokeDasharray="3 3"
          />
          {isFmcg ? (
            <>
              <rect x="31" y="34" width="34" height="28" stroke="#A6533B" strokeWidth="1.3" />
              <line x1="31" y1="43" x2="65" y2="43" stroke={strokeHex} strokeWidth="1" />
            </>
          ) : (
            <>
              <path
                d="M34 62V43C34 35.268 40.268 29 48 29C55.732 29 62 35.268 62 43V62"
                stroke="#A6533B"
                strokeWidth="1.3"
              />
              <circle cx="48" cy="45" r="5" stroke={strokeHex} strokeWidth="1.1" />
            </>
          )}
        </svg>
      </div>

      <div className="border-t border-hairline pt-2.5 text-xs font-medium text-brown">
        {meta.title}
      </div>
    </div>
  );
}
