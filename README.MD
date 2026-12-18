# Pashupati Corp — Project Bible

> **Status:** Documentation & Planning Phase (No application code written yet)  
> **Primary Domain:** `https://pashupaticorp.com`  
> **Repository:** `https://github.com/aravworks/pashupati-corp-website`

---

## 1. Purpose of This Document

This `README.MD` is the **Project Bible** for the **Pashupati Corp** commercial web platform. Every architectural, brand, UX, product, and compliance decision flows from this document and the companion specifications in this repository.

**Working Rule:** Every feature—no matter how small—is discussed, documented, reviewed, and committed to GitHub in small atomic commits. Pushes to `origin/main` happen upon explicit approval.

---

## 2. Company Identity & Verified Contact Particulars

| Field | Value / Rule | Status |
| :--- | :--- | :--- |
| **Public Brand / Legal Name** | **Pashupati Corp** *(Do not display entity structure/proprietorship publicly)* | Confirmed |
| **Official Domain** | `pashupaticorp.com` | Confirmed |
| **Business Email** | `business@pashupaticorp.com` | Confirmed |
| **Phone / WhatsApp** | `+91 83170 32417` | Confirmed |
| **IEC Code** | `[PLACEHOLDER_IEC_CODE]` | Placeholder (Required) |
| **GSTIN** | `[PLACEHOLDER_GSTIN]` | Placeholder (Required) |
| **FSSAI License** | `[PLACEHOLDER_FSSAI_NUMBER]` | Placeholder (Required) |
| **MSME / Udyam Registration** | `[PLACEHOLDER_MSME_NUMBER]` | Placeholder (Required) |
| **Registered Address / City** | `[PLACEHOLDER_REGISTERED_ADDRESS_INDIA]` | Placeholder (Required) |
| **Company Story (~600 chars)** | `[PLACEHOLDER_COMPANY_STORY_600_CHARS]` *(See Section 2.1)* | Placeholder (Required) |

> **Strict Rule on Credentials & Registrations:** Only the four registrations listed above (IEC, GSTIN, FSSAI, MSME) exist for Pashupati Corp. Do not add or imply ISO, FDA, USDA, APEDA, organic certifications, or export awards unless explicitly supplied and verified.

### 2.1 Company Story Placeholder (~600 Characters)

Used during design and layout so editorial proportions match final copy without inventing false heritage or metrics:

> `[PLACEHOLDER — REPLACE BEFORE LAUNCH]` Pashupati Corp is an India-based trading and export enterprise focused on building dependable supply relationships across selected consumer goods and traditional Indian essentials. Operating with a disciplined approach to product sourcing, transparent commercial communication, and structured export preparation, we work alongside importers, distributors, and retail partners across priority Middle Eastern markets while laying the groundwork for future international consumer access. Every catalogue line is backed by clear specification sharing, verifiable packaging details, and straightforward trade terms built for long-term commercial trust.

*(Exact length: ~598 characters — replace with verified company narrative before production launch, especially ahead of US B2C activation.)*

---

## 3. Commercial Strategy & Division Isolation

Pashupati Corp operates across **three strictly separated commercial divisions**. A core UX and brand requirement is **Division Isolation**:

> **Critical Rule:** A buyer browsing **FMCG & Confectionery** must **never** see cow-dung or agricultural manure products cross-promoted, mixed into navigation previews, or placed adjacent to food & confectionery. Cow-dung / agricultural manure products must appear **only at the very end** of the commercial hierarchy and strictly in their own isolated section.

### Division A: FMCG & Confectionery (Trader Model)
- **Commercial Role:** **Trader / Merchant Exporter** (Pashupati Corp does **not** claim to be an authorized brand manufacturer distributor).
- **Target Buyers:** UAE & GCC importers, FMCG wholesalers, distributors, supermarkets, independent retailers, regional trading companies.
- **Categories:** Chocolates & confectionery, packaged snacks & biscuits, chocolate spreads, mints & sugar confectionery, packaged beverages & energy drinks, other sourced consumer goods.
- **Launch Data Rule:** Initial SKUs use **clearly labelled placeholder values and imagery** until exact exportable SKUs, pack formats, case-packs, and sourcing visuals are finalized.

### Division B: Traditional Indian & Pooja Products (House Brand)
- **Commercial Role:** **Pashupati Corp House Brand** (own household name).
- **Target Buyers:**
  - *Immediate B2B:* Middle East / GCC importers, Indian grocery distributors, temple suppliers, diaspora retailers.
  - *Near-Future B2C:* US-based consumers seeking authentic ritual goods (built with a US-relatable brand voice & future Shopify checkout readiness).
- **Categories:** Agarbatti (incense sticks), dhoopbatti (dhoop sticks), dhoop cones & cups, havan samagri, camphor, and other eligible pooja essentials.
- **Ritual Cow-Dung Rule:** Any ritual cow-dung products are separated from core incense/pooja items, placed at the end / gated by market eligibility, and **never** enabled for US/international sale until USDA/APHIS & destination import clearance is verified.

### Division C: Agricultural & Soil Products (House Brand — Isolated & Last)
- **Commercial Role:** **Pashupati Corp House Brand** (separate SKUs from ritual pooja items).
- **Target Buyers:** Eligible Middle Eastern agricultural, landscaping, and soil-amendment importers.
- **Visibility & Ordering Rule:** Placed **last** in sitemap/directory order and isolated from Division A (FMCG) and general pooja browsing. Marked as **Under Development / Regulatory Verification Required** until processing specs, lab testing, and destination permits (e.g., UAE MoCCAE / KSA / Oman) are verified. Zero unverified nutrient, organic, or growth claims.

---

## 4. Target Markets & Phasing

| Phase | Priority Markets | Focus |
| :--- | :--- | :--- |
| **Phase 1 (Launch)** | **Middle East (GCC)** — UAE primary, wider GCC supported | B2B wholesale catalogues, indicative pricing, multi-SKU RFQ workflow, trade terms alignment. |
| **Phase 1 (Narrative)** | **United States (US)** | Relatable brand storytelling, US-facing pooja market preview page (`/markets/united-states`), future B2C readiness (checkout disabled until cleared). |
| **Phase 2+ (Future)** | **US B2C, Europe, Australia, Africa** | Market expansion once logistics, labelling, and import compliance are verified per country. |

---

## 5. Commercial Terms & B2B Pricing Policy

- **B2B Pricing Display:** Indicative B2B pricing **is displayed** on B2B product cards and detail pages so buyers have commercial transparency, designed to be **easily updated from time to time** in the database.
  - *Pre-launch safeguard:* Sample/placeholder SKUs carry clearly tagged `[SAMPLE / INDICATIVE PLACEHOLDER]` pricing with currency/unit (e.g., `AED` / `USD` per case) and a note that final pricing is confirmed via formal quotation.
- **Standard Payment Policy:** **70% Advance Payment** (standard Pashupati Corp trading term).
  - In the RFQ form, buyers must indicate whether they are comfortable with **70% Advance Payment** or select an option to **propose their preferred payment plan**.
- **Trading Terms (Incoterms):** Captured explicitly in every RFQ (e.g., EXW, FOB, CIF, CFR, To be discussed).

---

## 6. Brand & Art Direction

**Concept:** *Indian Heritage, Contemporary International Trade* — understated editorial design inspired by Indian paper, natural fibres, and architectural geometry, never generic AI/SaaS gradients.

### Design Tokens (Starting System)
| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Natural Ivory** | `#F7F3EA` | Primary page canvas / paper surface |
| **Warm Sand** | `#E9DDC8` | Secondary surfaces, subtle bands, dividers |
| **Charcoal** | `#262622` | Primary body copy & UI ink (high contrast) |
| **Deep Earthy Brown** | `#392C25` | Editorial headings, footer ground, primary anchors |
| **Muted Terracotta** | `#A6533B` | Selective CTAs, active highlights, heritage accents |
| **Olive / Forest Green** | `#52614A` | Division B / verified status / natural accents |

### Typography
- **Display Serif:** Restrained editorial serif (e.g., *Cormorant Garamond* or *Fraunces* / *Playfair Display* — finalized in UI spec) for editorial headlines and storytelling only.
- **UI & Data Sans:** Highly legible sans-serif (e.g., *Plus Jakarta Sans* or *Inter*) for navigation, B2B tables, prices, SKUs, forms, and operational specs.

### Anti-AI Aesthetic Guardrails
- No purple/blue gradients, no glassmorphism, no floating decorative blobs, no fake stats/counters, no invented certification badges, no fabricated testimonials or partner logos.

---

## 7. Technology Stack & Hosting Direction

Unlike generic serverless deployments, this platform is engineered to run on **Pashupati Corp's own GCP infrastructure** with the application server, backend APIs, and database secured together in one controlled environment.

- **Frontend & Full-Stack Framework:** Next.js (App Router, `output: 'standalone'`), React, TypeScript (strict), Tailwind CSS + custom CSS tokens, Lucide icons.
- **Validation & API Layer:** Next.js Route Handlers / Server Actions + **Zod** schema validation + server-side rate limiting & anti-abuse.
- **Database:** **PostgreSQL** hosted securely alongside the backend on the GCP environment (managed via Drizzle ORM or Prisma — to be finalized in `ARCHITECTURE.md` review).
- **Transactional Email:** Resend API or authenticated SMTP relay (via environment variables) for RFQ notifications + graceful fallback logging if unconfigured in dev.
- **Hosting & Infrastructure:** **Google Cloud Platform (GCP)** VM (Docker Compose: Next.js app + PostgreSQL + Caddy/Nginx reverse proxy with automated HTTPS/TLS for `pashupaticorp.com`).
- **Future B2C Commerce:** Owned directly by **Pashupati Corp** on the same GCP platform (no third-party storefront lock-in like Shopify), supporting localized `USD`/`AUD`/`AED` pricing, SKU variants, and a future PCI-compliant gateway (e.g., Stripe/Razorpay) activated only once target-market legal eligibility and fulfilment are verified.

---

## 8. Documentation Index

| Document | Purpose | Status |
| :--- | :--- | :--- |
| [README.MD](./README.MD) | **Project Bible** — Strategy, brand rules, identity, commercial policies | Drafted |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | **Technical Architecture** — GCP infrastructure, database schema, security, B2B/B2C boundaries | Drafted |
| [docs/PAGES_AND_SITEMAP.md](./docs/PAGES_AND_SITEMAP.md) | **Pages & Sitemap** — Exact page count, route inventory, division isolation UX | Drafted |
| [docs/B2C_POOJA_SPEC.md](./docs/B2C_POOJA_SPEC.md) | **B2C Pooja Segment** — B2B/B2C switch, variants, USD/AUD/AED localization & waitlist | Drafted |
| *Upcoming:* `docs/PRODUCT_DATA_AND_CATALOGUE.md` | Product data model, pricing updates, status matrix, sample SKU template | Planned (Next) |
| *Upcoming:* `docs/RFQ_AND_WORKFLOWS.md` | Complete RFQ fields (70% advance, Incoterms), validation, admin status flow | Planned |
| *Upcoming:* `docs/REGULATORY_COMPLIANCE.md` | US & GCC country-by-country compliance checklist & gatekeepers | Planned |
| *Upcoming:* `docs/CONTENT_AND_LAUNCH_CHECKLIST.md` | Master placeholder tracker, GCP deployment runbook, QA tests | Planned |
