"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Plus, Trash2, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import type { ProductRecord } from "@/types/catalogue";
import { CUSTOMER_TYPES, TRADING_TERMS, rfqSubmissionSchema } from "@/lib/validation/rfq";

interface RfqFormProps {
  quotableProducts: ProductRecord[];
}

interface LineItemState {
  skuCode: string;
  requestedQuantity: string;
  quantityUnit: "Cases / Cartons" | "Units / Packs" | "Kg" | "Pallets" | "Container (20ft/40ft)";
  packagingRequirements: string;
  targetPrice: string;
}

interface SubmitSuccessState {
  referenceCode: string;
  mode: "demo" | "live";
  message: string;
}

export function RfqForm({ quotableProducts }: RfqFormProps) {
  const searchParams = useSearchParams();
  const querySku = searchParams.get("sku") ?? "";
  const queryDiv = searchParams.get("division");
  const initialDivision: "FMCG" | "TRADITIONAL" | "ALL" =
    queryDiv === "FMCG" || queryDiv === "TRADITIONAL" ? queryDiv : "ALL";

  const [divisionContext, setDivisionContext] = useState<"FMCG" | "TRADITIONAL" | "ALL">(
    initialDivision,
  );

  // Strict division isolation in the RFQ product selector
  const availableProducts = useMemo(() => {
    if (divisionContext === "ALL") return quotableProducts;
    return quotableProducts.filter((p) => p.division === divisionContext);
  }, [quotableProducts, divisionContext]);

  const defaultSku = useMemo(() => {
    if (querySku && quotableProducts.some((p) => p.skuCode === querySku)) {
      return querySku;
    }
    return availableProducts[0]?.skuCode ?? "";
  }, [querySku, quotableProducts, availableProducts]);

  const [buyerName, setBuyerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [phoneWhatsapp, setPhoneWhatsapp] = useState("");
  const [destinationCountry, setDestinationCountry] = useState("United Arab Emirates");
  const [destinationPortCity, setDestinationPortCity] = useState("");
  const [customerType, setCustomerType] = useState<(typeof CUSTOMER_TYPES)[number]>("Importer");
  const [tradingTerms, setTradingTerms] = useState<(typeof TRADING_TERMS)[number]>("FOB");
  const [paymentTermsChoice, setPaymentTermsChoice] = useState<
    "ADVANCE_70_PERCENT" | "CUSTOM_PLAN_PROPOSED"
  >("ADVANCE_70_PERCENT");
  const [proposedPaymentPlan, setProposedPaymentPlan] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [companyWebsiteTrap, setCompanyWebsiteTrap] = useState("");

  const [items, setItems] = useState<LineItemState[]>([
    {
      skuCode: defaultSku,
      requestedQuantity: "100",
      quantityUnit: "Cases / Cartons",
      packagingRequirements: "",
      targetPrice: "",
    },
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successState, setSuccessState] = useState<SubmitSuccessState | null>(null);

  useEffect(() => {
    if (queryDiv === "FMCG" || queryDiv === "TRADITIONAL") {
      setDivisionContext(queryDiv);
    }
    if (querySku && quotableProducts.some((p) => p.skuCode === querySku)) {
      setItems((prev) =>
        prev.map((item, idx) => (idx === 0 ? { ...item, skuCode: querySku } : item)),
      );
    }
  }, [queryDiv, querySku, quotableProducts]);

  function addLineItem() {
    setItems((prev) => [
      ...prev,
      {
        skuCode: availableProducts[0]?.skuCode ?? "",
        requestedQuantity: "50",
        quantityUnit: "Cases / Cartons",
        packagingRequirements: "",
        targetPrice: "",
      },
    ]);
  }

  function removeLineItem(index: number) {
    setItems((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== index) : prev));
  }

  function updateLineItem<K extends keyof LineItemState>(
    index: number,
    field: K,
    value: LineItemState[K],
  ) {
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    const payload = {
      buyerName,
      companyName,
      businessEmail,
      phoneWhatsapp,
      destinationCountry,
      destinationPortCity,
      customerType,
      tradingTerms,
      paymentTermsChoice,
      proposedPaymentPlan,
      divisionContext,
      items: items.map((item) => ({
        ...item,
        requestedQuantity: Number(item.requestedQuantity),
      })),
      additionalNotes,
      privacyConsent,
      companyWebsiteTrap,
    };

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      const parsed = rfqSubmissionSchema.safeParse(payload);
      if (!parsed.success) {
        const firstIssue = parsed.error.issues[0]?.message;
        setErrorMessage(firstIssue ?? "Please review the highlighted fields.");
        setSubmitting(false);
        return;
      }

      const previewCode = `PC-RFQ-PREVIEW-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      setSuccessState({
        referenceCode: previewCode,
        mode: "demo",
        message:
          "Static Preview Mode (GitHub Pages): All RFQ fields passed validation, but no live backend database or email relay is attached to this static preview. Please click the email button below or message +91 83170 32417 directly.",
      });
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        accepted?: boolean;
        mode?: "demo" | "live";
        referenceCode?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.accepted || !data.referenceCode) {
        setErrorMessage(
          data.error ?? "Unable to submit quotation request. Please check your details.",
        );
        return;
      }

      setSuccessState({
        referenceCode: data.referenceCode,
        mode: data.mode ?? "demo",
        message: data.message ?? "Enquiry received.",
      });
    } catch {
      setErrorMessage(
        `Network error submitting your enquiry. Please contact ${siteConfig.contact.email} directly.`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (successState) {
    return (
      <div className="border border-hairline bg-ivory p-8 sm:p-10">
        <div className="flex items-start gap-3">
          {successState.mode === "demo" ? (
            <Info className="mt-1 h-6 w-6 shrink-0 text-terracotta" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-olive" aria-hidden="true" />
          )}
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-terracotta uppercase">
              {successState.mode === "demo" ? "Validation Demo Mode" : "Quotation Logged"}
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-medium text-brown">
              Reference: <span className="font-mono text-2xl">{successState.referenceCode}</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal">
              {successState.message}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 border-t border-hairline pt-6">
          <a
            href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(`Trade RFQ ${successState.referenceCode} - ${companyName}`)}`}
            className="rounded-sm bg-brown px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-terracotta"
          >
            Email {siteConfig.contact.email}
          </a>
          <button
            type="button"
            onClick={() => setSuccessState(null)}
            className="rounded-sm border border-hairline px-5 py-3 text-sm font-medium text-brown transition-colors hover:bg-sand"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10 border border-hairline bg-ivory p-6 sm:p-10">
      {/* Honeypot anti-spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsiteTrap">Leave blank</label>
        <input
          id="companyWebsiteTrap"
          name="companyWebsiteTrap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsiteTrap}
          onChange={(e) => setCompanyWebsiteTrap(e.target.value)}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-terracotta/40 bg-terracotta/10 p-4 text-sm text-brown"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
          <p>{errorMessage}</p>
        </div>
      )}

      {/* Section 1: Buyer & Destination Details */}
      <fieldset className="space-y-5">
        <legend className="font-editorial text-2xl font-medium text-brown">
          1. Buyer &amp; Destination Details
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="buyerName" className="block text-xs font-semibold tracking-wider text-brown uppercase">
              Buyer Name *
            </label>
            <input
              id="buyerName"
              required
              type="text"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              placeholder="Full name"
              className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-ink-muted/60"
            />
          </div>

          <div>
            <label htmlFor="companyName" className="block text-xs font-semibold tracking-wider text-brown uppercase">
              Company Name *
            </label>
            <input
              id="companyName"
              required
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Registered business name"
              className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-ink-muted/60"
            />
          </div>

          <div>
            <label htmlFor="businessEmail" className="block text-xs font-semibold tracking-wider text-brown uppercase">
              Business Email *
            </label>
            <input
              id="businessEmail"
              required
              type="email"
              value={businessEmail}
              onChange={(e) => setBusinessEmail(e.target.value)}
              placeholder="buyer@company.com"
              className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-ink-muted/60"
            />
          </div>

          <div>
            <label htmlFor="phoneWhatsapp" className="block text-xs font-semibold tracking-wider text-brown uppercase">
              Phone / WhatsApp (Optional)
            </label>
            <input
              id="phoneWhatsapp"
              type="tel"
              value={phoneWhatsapp}
              onChange={(e) => setPhoneWhatsapp(e.target.value)}
              placeholder="+971 50 ..."
              className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-ink-muted/60"
            />
          </div>

          <div>
            <label htmlFor="destinationCountry" className="block text-xs font-semibold tracking-wider text-brown uppercase">
              Destination Country *
            </label>
            <input
              id="destinationCountry"
              required
              type="text"
              value={destinationCountry}
              onChange={(e) => setDestinationCountry(e.target.value)}
              placeholder="e.g. United Arab Emirates, Saudi Arabia, United States"
              className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-ink-muted/60"
            />
          </div>

          <div>
            <label htmlFor="destinationPortCity" className="block text-xs font-semibold tracking-wider text-brown uppercase">
              Destination Port / City (Optional)
            </label>
            <input
              id="destinationPortCity"
              type="text"
              value={destinationPortCity}
              onChange={(e) => setDestinationPortCity(e.target.value)}
              placeholder="e.g. Jebel Ali, Dubai"
              className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-ink-muted/60"
            />
          </div>

          <div>
            <label htmlFor="customerType" className="block text-xs font-semibold tracking-wider text-brown uppercase">
              Customer Type *
            </label>
            <select
              id="customerType"
              value={customerType}
              onChange={(e) => setCustomerType(e.target.value as (typeof CUSTOMER_TYPES)[number])}
              className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal"
            >
              {CUSTOMER_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="divisionContext" className="block text-xs font-semibold tracking-wider text-brown uppercase">
              Product Division Scope *
            </label>
            <select
              id="divisionContext"
              value={divisionContext}
              onChange={(e) => setDivisionContext(e.target.value as "FMCG" | "TRADITIONAL" | "ALL")}
              className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal"
            >
              <option value="FMCG">FMCG &amp; Confectionery</option>
              <option value="TRADITIONAL">Traditional Indian &amp; Pooja</option>
              <option value="ALL">Both FMCG &amp; Traditional</option>
            </select>
          </div>
        </div>
      </fieldset>

      {/* Section 2: Commercial Trading & Payment Terms */}
      <fieldset className="space-y-5 border-t border-hairline pt-8">
        <legend className="font-editorial text-2xl font-medium text-brown">
          2. Trading &amp; Payment Terms
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="tradingTerms" className="block text-xs font-semibold tracking-wider text-brown uppercase">
              Preferred Trading Terms (Incoterms) *
            </label>
            <select
              id="tradingTerms"
              value={tradingTerms}
              onChange={(e) => setTradingTerms(e.target.value as (typeof TRADING_TERMS)[number])}
              className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal"
            >
              {TRADING_TERMS.map((term) => (
                <option key={term} value={term}>
                  {term}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-semibold tracking-wider text-brown uppercase">
              Payment Terms (Standard: 70% Advance) *
            </span>
            <div className="mt-2 space-y-2.5">
              <label className="flex cursor-pointer items-start gap-2.5 border border-hairline p-3 text-sm hover:bg-sand/40">
                <input
                  type="radio"
                  name="paymentTermsChoice"
                  checked={paymentTermsChoice === "ADVANCE_70_PERCENT"}
                  onChange={() => setPaymentTermsChoice("ADVANCE_70_PERCENT")}
                  className="mt-0.5 accent-terracotta"
                />
                <span>
                  <strong className="font-medium text-brown">
                    Comfortable with 70% Advance Payment
                  </strong>
                  <span className="block text-xs text-ink-muted">
                    Standard Pashupati Corp term (balance 30% prior to dispatch / against documents).
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-2.5 border border-hairline p-3 text-sm hover:bg-sand/40">
                <input
                  type="radio"
                  name="paymentTermsChoice"
                  checked={paymentTermsChoice === "CUSTOM_PLAN_PROPOSED"}
                  onChange={() => setPaymentTermsChoice("CUSTOM_PLAN_PROPOSED")}
                  className="mt-0.5 accent-terracotta"
                />
                <span>
                  <strong className="font-medium text-brown">
                    Propose an Alternative Payment Plan
                  </strong>
                  <span className="block text-xs text-ink-muted">
                    Specify your preferred structure below for trade desk review.
                  </span>
                </span>
              </label>
            </div>
          </div>
        </div>

        {paymentTermsChoice === "CUSTOM_PLAN_PROPOSED" && (
          <div>
            <label
              htmlFor="proposedPaymentPlan"
              className="block text-xs font-semibold tracking-wider text-brown uppercase"
            >
              Your Proposed Payment Plan *
            </label>
            <textarea
              id="proposedPaymentPlan"
              required
              rows={2}
              value={proposedPaymentPlan}
              onChange={(e) => setProposedPaymentPlan(e.target.value)}
              placeholder="e.g. 50% advance, 50% against Bill of Lading / Confirmed L/C at sight"
              className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-ink-muted/60"
            />
          </div>
        )}
      </fieldset>

      {/* Section 3: Multi-Product Line Items */}
      <fieldset className="space-y-5 border-t border-hairline pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <legend className="font-editorial text-2xl font-medium text-brown">
            3. Requested Products &amp; Quantities
          </legend>
          <button
            type="button"
            onClick={addLineItem}
            className="inline-flex items-center gap-1.5 rounded-sm border border-hairline bg-sand/60 px-3.5 py-2 text-xs font-semibold text-brown transition-colors hover:bg-sand"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Another Product</span>
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="border border-hairline bg-sand/30 p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  Line Item #{idx + 1}
                </span>
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLineItem(idx)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-terracotta hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <label
                    htmlFor={`sku-${idx}`}
                    className="block text-xs font-medium text-brown"
                  >
                    Product &amp; SKU *
                  </label>
                  <select
                    id={`sku-${idx}`}
                    value={item.skuCode}
                    onChange={(e) => updateLineItem(idx, "skuCode", e.target.value)}
                    className="mt-1 w-full rounded-sm border border-hairline bg-ivory px-3 py-2 text-sm text-charcoal"
                  >
                    {availableProducts.map((p) => (
                      <option key={p.skuCode} value={p.skuCode}>
                        {p.skuCode} — {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor={`qty-${idx}`}
                    className="block text-xs font-medium text-brown"
                  >
                    Quantity *
                  </label>
                  <input
                    id={`qty-${idx}`}
                    type="number"
                    min={1}
                    required
                    value={item.requestedQuantity}
                    onChange={(e) => updateLineItem(idx, "requestedQuantity", e.target.value)}
                    className="mt-1 w-full rounded-sm border border-hairline bg-ivory px-3 py-2 text-sm text-charcoal tabular-nums-b2b"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor={`unit-${idx}`}
                    className="block text-xs font-medium text-brown"
                  >
                    Unit *
                  </label>
                  <select
                    id={`unit-${idx}`}
                    value={item.quantityUnit}
                    onChange={(e) =>
                      updateLineItem(
                        idx,
                        "quantityUnit",
                        e.target.value as LineItemState["quantityUnit"],
                      )
                    }
                    className="mt-1 w-full rounded-sm border border-hairline bg-ivory px-3 py-2 text-sm text-charcoal"
                  >
                    <option value="Cases / Cartons">Cases / Cartons</option>
                    <option value="Units / Packs">Units / Packs</option>
                    <option value="Kg">Kg</option>
                    <option value="Pallets">Pallets</option>
                    <option value="Container (20ft/40ft)">Container (20ft/40ft)</option>
                  </select>
                </div>

                <div className="sm:col-span-7">
                  <label
                    htmlFor={`pack-${idx}`}
                    className="block text-xs font-medium text-brown"
                  >
                    Packaging / Case-Pack / Labelling Notes (Optional)
                  </label>
                  <input
                    id={`pack-${idx}`}
                    type="text"
                    value={item.packagingRequirements}
                    onChange={(e) => updateLineItem(idx, "packagingRequirements", e.target.value)}
                    placeholder="e.g. Arabic/English shelf-ready stickers, palletized"
                    className="mt-1 w-full rounded-sm border border-hairline bg-ivory px-3 py-2 text-sm text-charcoal placeholder:text-ink-muted/60"
                  />
                </div>

                <div className="sm:col-span-5">
                  <label
                    htmlFor={`target-${idx}`}
                    className="block text-xs font-medium text-brown"
                  >
                    Target Price (Optional)
                  </label>
                  <input
                    id={`target-${idx}`}
                    type="text"
                    value={item.targetPrice}
                    onChange={(e) => updateLineItem(idx, "targetPrice", e.target.value)}
                    placeholder="e.g. $38.00 / case FOB"
                    className="mt-1 w-full rounded-sm border border-hairline bg-ivory px-3 py-2 text-sm text-charcoal placeholder:text-ink-muted/60"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      {/* Section 4: Notes & Consent */}
      <div className="space-y-5 border-t border-hairline pt-8">
        <div>
          <label
            htmlFor="additionalNotes"
            className="block text-xs font-semibold tracking-wider text-brown uppercase"
          >
            Additional Commercial or Compliance Notes (Optional)
          </label>
          <textarea
            id="additionalNotes"
            rows={3}
            value={additionalNotes}
            onChange={(e) => setAdditionalNotes(e.target.value)}
            placeholder="Share container consolidation needs, required shelf-life balance, or import documentation questions."
            className="mt-1.5 w-full rounded-sm border border-hairline bg-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-ink-muted/60"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink-muted">
          <input
            type="checkbox"
            required
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-terracotta"
          />
          <span>
            I agree to Pashupati Corp processing these trade enquiry details in accordance with the{" "}
            <Link href="/privacy" className="text-brown underline underline-offset-2 hover:text-terracotta">
              Privacy Policy
            </Link>{" "}
            for preparing a commercial quotation.
          </span>
        </label>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-ink-muted">
            Direct trade desk: <span className="font-medium text-brown">{siteConfig.contact.email}</span>
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-sm bg-terracotta px-7 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-terracotta-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Submitting Enquiry..." : "Submit Trade Quotation Request"}
          </button>
        </div>
      </div>
    </form>
  );
}
