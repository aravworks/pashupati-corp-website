"use client";

import { Building2, Globe, ShoppingBag } from "lucide-react";
import { LOCALITIES } from "@/lib/catalogue";
import type { LocalityCode } from "@/types/catalogue";
import { useLocaleAndMode } from "./LocaleAndModeProvider";

export function TraditionalToolbar() {
  const { mode, setMode, locality, setLocality, isAutoDetected } = useLocaleAndMode();

  return (
    <div className="flex flex-col justify-between gap-4 border border-hairline bg-sand/45 p-4 sm:p-5 lg:flex-row lg:items-center">
      {/* Option A: Personal Shopping (B2C) vs Wholesale Ordering (B2B) */}
      <div>
        <span className="block text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
          Experience Mode
        </span>
        <div
          role="radiogroup"
          aria-label="Choose shopping or wholesale mode"
          className="mt-2 inline-flex flex-wrap gap-1.5 border border-hairline bg-ivory p-1"
        >
          <button
            type="button"
            role="radio"
            aria-checked={mode === "b2c"}
            onClick={() => setMode("b2c")}
            className={`inline-flex min-h-10 items-center gap-2 rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors ${
              mode === "b2c"
                ? "bg-olive text-ivory"
                : "text-brown hover:bg-sand/60"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Personal Shopping (B2C)</span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={mode === "b2b"}
            onClick={() => setMode("b2b")}
            className={`inline-flex min-h-10 items-center gap-2 rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors ${
              mode === "b2b"
                ? "bg-brown text-ivory"
                : "text-brown hover:bg-sand/60"
            }`}
          >
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Wholesale / Trade (B2B)</span>
          </button>
        </div>
      </div>

      {/* Locality & Localized Pricing Selector */}
      {mode === "b2c" ? (
        <div className="flex flex-col items-start lg:items-end">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
            <Globe className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            <span>
              Localized Pricing ({isAutoDetected ? "Auto-detected" : "Selected"}:{" "}
              {LOCALITIES[locality].shortLabel})
            </span>
          </div>
          <div className="mt-2 inline-flex flex-wrap gap-1.5">
            {(Object.keys(LOCALITIES) as LocalityCode[]).map((code) => {
              const active = locality === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocality(code)}
                  className={`min-h-9 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-brown bg-brown text-ivory"
                      : "border-hairline bg-ivory text-brown hover:bg-sand"
                  }`}
                >
                  {LOCALITIES[code].label}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="max-w-md text-xs leading-relaxed text-ink-muted lg:text-right">
          Wholesale mode shows master-carton B2B indicative USD rates and routes directly into
          our 70% advance quotation workflow.
        </p>
      )}
    </div>
  );
}
