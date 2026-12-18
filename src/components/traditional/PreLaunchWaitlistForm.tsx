"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, Bell, CheckCircle2, Info } from "lucide-react";
import { LOCALITIES, detectLocalityFromBrowser } from "@/lib/catalogue";
import { siteConfig } from "@/data/site-config";
import { WAITLIST_PRODUCT_INTERESTS, waitlistSchema } from "@/lib/validation/waitlist";
import type { LocalityCode } from "@/types/catalogue";

export function PreLaunchWaitlistForm() {
  const [email, setEmail] = useState("");
  const [locality, setLocality] = useState<LocalityCode>("US");
  const [preferredProduct, setPreferredProduct] = useState<
    (typeof WAITLIST_PRODUCT_INTERESTS)[number]
  >("All Pooja Essentials");
  const [consent, setConsent] = useState(false);
  const [websiteTrap, setWebsiteTrap] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<{
    referenceCode: string;
    mode: "demo" | "live";
    message: string;
  } | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("pc_locality");
      if (saved === "US" || saved === "AU" || saved === "UAE") {
        setLocality(saved);
        return;
      }
    } catch {
      // Ignore storage access errors
    }
    setLocality(detectLocalityFromBrowser());
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    const payload = {
      email,
      locality,
      preferredProduct,
      consent,
      websiteTrap,
    };

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      const parsed = waitlistSchema.safeParse(payload);
      if (!parsed.success) {
        setErrorMessage(parsed.error.issues[0]?.message ?? "Please check your details.");
        setSubmitting(false);
        return;
      }
      setResult({
        referenceCode: `PC-WL-PREVIEW-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
        mode: "demo",
        message:
          "Static Preview Mode (GitHub Pages): Validation succeeded, but live waitlist storage is not attached on this static preview. You can also message business@pashupaticorp.com to be notified at launch.",
      });
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        accepted?: boolean;
        mode?: "demo" | "live";
        referenceCode?: string;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.accepted || !data.referenceCode) {
        setErrorMessage(data.error ?? "Unable to register waitlist entry.");
        return;
      }
      setResult({
        referenceCode: data.referenceCode,
        mode: data.mode ?? "demo",
        message: data.message ?? "Registered for launch updates.",
      });
    } catch {
      setErrorMessage(
        `Network error registering waitlist. Please write to ${siteConfig.contact.email}.`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-heading"
      className="border border-hairline bg-sand/45 p-6 sm:p-8 lg:p-10"
    >
      <div className="max-w-2xl">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-olive uppercase">
          <Bell className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Pre-Launch Consumer Waitlist</span>
        </p>
        <h2 id="waitlist-heading" className="mt-2 font-editorial text-3xl font-medium text-brown">
          Be Notified When Direct Pooja Retail Launches
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Direct checkout opens once product admissibility, packaging, and regional fulfilment are
          finalized for the United States, Australia, and the UAE.
        </p>
      </div>

      {result ? (
        <div className="mt-6 border border-hairline bg-ivory p-5">
          <div className="flex items-start gap-3">
            {result.mode === "demo" ? (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
            )}
            <div>
              <p className="font-mono text-xs font-semibold text-brown">{result.referenceCode}</p>
              <p className="mt-1 text-sm text-charcoal">{result.message}</p>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="wl-trap">Website</label>
            <input
              id="wl-trap"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={websiteTrap}
              onChange={(e) => setWebsiteTrap(e.target.value)}
            />
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 border border-terracotta/40 bg-terracotta/10 p-3 text-xs text-brown"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="wl-email" className="block text-xs font-semibold text-brown uppercase">
                Email Address *
              </label>
              <input
                id="wl-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-ink-muted/60"
              />
            </div>

            <div>
              <label
                htmlFor="wl-locality"
                className="block text-xs font-semibold text-brown uppercase"
              >
                Your Region *
              </label>
              <select
                id="wl-locality"
                value={locality}
                onChange={(e) => setLocality(e.target.value as LocalityCode)}
                className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal"
              >
                {(Object.keys(LOCALITIES) as LocalityCode[]).map((code) => (
                  <option key={code} value={code}>
                    {LOCALITIES[code].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="wl-product"
                className="block text-xs font-semibold text-brown uppercase"
              >
                Primary Interest
              </label>
              <select
                id="wl-product"
                value={preferredProduct}
                onChange={(e) =>
                  setPreferredProduct(
                    e.target.value as (typeof WAITLIST_PRODUCT_INTERESTS)[number],
                  )
                }
                className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal"
              >
                {WAITLIST_PRODUCT_INTERESTS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
            <label className="flex cursor-pointer items-start gap-2.5 text-xs text-ink-muted">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-olive"
              />
              <span>
                Notify me once B2C Pooja ordering opens in my region (
                <Link href="/privacy" className="text-brown underline underline-offset-2">
                  Privacy Policy
                </Link>
                ).
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="shrink-0 rounded-sm bg-olive px-6 py-3 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-brown disabled:opacity-60"
            >
              {submitting ? "Registering..." : "Join Launch Waitlist"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
