# Pashupati Corp — System & Technical Architecture (`ARCHITECTURE.md`)

> **Status:** Initial Architecture Specification (Pending Review)  
> **Hosting Target:** Google Cloud Platform (GCP) Compute Engine VM — Unified App + Backend + Database  
> **Domain:** `pashupaticorp.com`

---

## 1. Architectural Principles

1. **Single Controlled GCP Environment (No Vercel Split):**
   The Next.js web application, server-side API / Server Actions, and PostgreSQL database run together inside a hardened GCP environment so all B2B commercial data, indicative pricing, and buyer RFQs remain under direct infrastructure control.
2. **Division Isolation at Data & UI Boundaries:**
   Product queries, navigation menus, and related-item lookups are strictly scoped by commercial division (`FMCG`, `TRADITIONAL`, `AGRICULTURAL`). No query or UI component may leak Division C (`AGRICULTURAL` / manure) items into Division A (`FMCG`) views.
3. **Server-Side Authority for Eligibility & Validation:**
   Client UI never decides whether a product is sellable, quotable, or eligible for a market. Publication status, export eligibility, and pricing rules are enforced on the server and mirrored in UI states.
4. **Commerce-Ready Without Overengineering:**
   Phase 1 serves B2B product discovery, updatable B2B pricing, and multi-SKU RFQs without customer login friction. B2C retail for Division B (`TRADITIONAL`) lives directly inside Pashupati Corp's own Next.js + PostgreSQL architecture on GCP (no Shopify dependency).

---

## 2. High-Level Deployment Topology (GCP Machine)

```text
Internet (HTTPS :443)
        │
        ▼
┌──────────────────────────────────────────────────────────┐
│  GCP Compute Engine VM (Ubuntu LTS / Hardened Firewall)  │
│  Allowed Ports: 80, 443, SSH (key-only / restricted IP)  │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │ Reverse Proxy (Caddy or Nginx + Let's Encrypt TLS) │  │
│  │  • Terminates SSL for pashupaticorp.com            │  │
│  │  • Enforces security headers (HSTS, CSP, X-Frame)  │  │
│  │  • Proxies to localhost/internal Docker network    │  │
│  └────────────────────────┬───────────────────────────┘  │
│                           │                              │
│  ┌────────────────────────▼───────────────────────────┐  │
│  │ Next.js App Container (Node.js Standalone Build)   │  │
│  │  • SSR / ISR Public Pages (App Router)             │  │
│  │  • Server-side RFQ API (/api/rfq) + Zod Validation │  │
│  │  • Admin / Pricing Update Endpoints (Protected)    │  │
│  │  • Rate Limiter + Honeypot Anti-Spam               │  │
│  └──────┬──────────────────────────────────┬──────────┘  │
│         │ (Private Docker Network Only)    │ (HTTPS Out) │
│         ▼                                  ▼             │
│  ┌──────────────────────────┐    ┌────────────────────┐  │
│  │ PostgreSQL Container     │    │ Email Provider     │  │
│  │ (Not exposed to internet)│    │ (Resend / SMTP)    │  │
│  │  • products & pricing    │    └────────────────────┘  │
│  │  • rfq_submissions       │                            │
│  │  • market_compliance     │                            │
│  │  • Automated daily dump  │                            │
│  │    to encrypted GCS/disk │                            │
│  └──────────────────────────┘                            │
└──────────────────────────────────────────────────────────┘
```

### Why This Architecture Fits a B2B Trading Site
- **Data Residency & Security:** PostgreSQL binds only to the private internal Docker bridge (`5432` never exposed on the public NIC).
- **Predictable Performance & Cost:** Zero cold-starts on B2B RFQ submissions or SSR product pages; runs cleanly on a modest GCP VM (`e2-small` or `e2-medium` to start) with room to scale or attach Cloud SQL later.
- **Zero Vendor Lock-in:** Standard Docker Compose setup; portable across GCP regions or VMs.

---

## 3. Application Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router, Standalone Output)** | Server-rendered HTML for SEO, speed, and minimal client JS; unified full-stack API routes. |
| **Language** | **TypeScript (`strict: true`)** | Compile-time safety across DB schemas, Zod payloads, and UI props. |
| **Styling** | **Tailwind CSS + Custom CSS Variables** | Design token consistency (`#F7F3EA`, `#E9DDC8`, `#392C25`, `#A6533B`, `#52614A`, `#262622`) with editorial typography. |
| **Icons** | **Lucide React** | Selective, restrained UI iconography only. |
| **ORM / DB Access** | **PostgreSQL + Drizzle ORM** *(proposed — or Prisma)* | Type-safe SQL migrations, clean relational joins for multi-item RFQs and pricing updates. |
| **Validation** | **Zod** | Single source of truth for RFQ payloads, product schemas, and environment variable validation. |
| **Email** | **Resend SDK or Nodemailer (SMTP)** | Transactional internal RFQ alerts + buyer confirmation (with explicit Demo Mode flag if unconfigured). |
| **Testing** | **Vitest + Playwright** | Unit tests for validation/eligibility logic + E2E tests for navigation, division isolation, and RFQ submission. |

---

## 4. Core Domain Data Model (PostgreSQL)

### 4.1 `products`
Stores all core SKU metadata across divisions.
- `id` (UUID, PK)
- `slug` (Text, Unique)
- `name` (Text)
- `division` (`FMCG` | `TRADITIONAL` | `AGRICULTURAL`)
- `category` (Text) & `subcategory` (Text)
- `brand_ownership` (`TRADER_THIRD_PARTY` | `PASHUPATI_HOUSE_BRAND`)
- `brand_name` (Text, nullable)
- `sku_code` (Text, Unique)
- `description` (Text)
- `intended_use` (Text)
- `pack_size` (Text, nullable — shown only when verified)
- `case_pack` (Text, nullable — shown only when verified)
- `country_of_origin` (Text, nullable — shown only when verified)
- `moq` (Text, nullable — shown only when confirmed)
- `is_placeholder_sample` (Boolean — visually labels sample data during pre-launch)
- `publication_status` (`DRAFT` | `PUBLISHED` | `UNDER_DEVELOPMENT` | `ARCHIVED`)
- `availability_status` (`IN_STOCK` | `AVAILABILITY_TO_BE_CONFIRMED` | `ENQUIRY_ONLY` | `NOT_AVAILABLE`)
- `b2b_quotable` (Boolean)
- `b2c_purchasable` (Boolean — `false` across all items in Phase 1)
- `created_at`, `updated_at` (Timestamps)

### 4.2 `product_pricing` (Updatable B2B & Future B2C Pricing)
Separated from core product identity so B2B prices can be updated frequently without risking product metadata corruption.
- `id` (UUID, PK)
- `product_id` (FK -> `products.id`)
- `channel` (`B2B_INDICATIVE` | `B2C_USD_FUTURE`)
- `currency` (`USD` | `AED` | `INR`)
- `unit_price` (Numeric(12, 2))
- `pricing_unit` (Text, e.g., `per case`, `per kg`, `per unit`)
- `price_note` (Text, e.g., `Indicative Ex-Works / Subject to RFQ confirmation`)
- `is_placeholder_price` (Boolean)
- `effective_from` (Timestamp)
- `updated_at` (Timestamp)

### 4.3 `product_market_eligibility`
Controls per-country regulatory readiness (especially critical for US & GCC cow-dung / pooja / agri rules).
- `id` (UUID, PK)
- `product_id` (FK -> `products.id`)
- `market_code` (`GCC_UAE` | `GCC_KSA` | `GCC_OMAN` | `GCC_QATAR` | `GCC_KUWAIT` | `GCC_BAHRAIN` | `US` | `EU` | `AU` | `AF`)
- `eligibility_status` (`ELIGIBLE_FOR_RFQ` | `UNDER_REGULATORY_REVIEW` | `RESTRICTED_NOT_PERMITTED` | `B2C_FUTURE_PLANNED`)
- `permits_required` (Text)
- `testing_documentation_notes` (Text)
- `last_reviewed_at` (Timestamp, nullable)

### 4.4 `rfq_submissions` & `rfq_items`
Normalized multi-product quotation storage.
- **`rfq_submissions`:**
  - `id` (UUID, PK), `reference_code` (Unique, e.g., `PC-RFQ-2026-0001`)
  - `buyer_name`, `company_name`, `business_email`, `phone_whatsapp`
  - `destination_country`, `destination_city_port` (optional)
  - `customer_type` (`IMPORTER` | `WHOLESALER` | `DISTRIBUTOR` | `RETAILER` | `TEMPLE_POOOJA_STORE` | `TRADING_COMPANY` | `OTHER`)
  - `trading_terms` (`EXW` | `FOB` | `CIF` | `CFR` | `TO_BE_DISCUSSED`)
  - `payment_terms_accepted` (`ADVANCE_70_PERCENT` | `CUSTOM_PLAN_PROPOSED`)
  - `proposed_payment_plan` (Text, required when `CUSTOM_PLAN_PROPOSED`)
  - `division_context` (`FMCG` | `TRADITIONAL` | `AGRICULTURAL` | `MIXED`)
  - `additional_notes`, `privacy_consent` (Boolean + timestamp)
  - `status` (`NEW` | `REVIEWING` | `QUOTED` | `NEGOTIATING` | `WON` | `LOST`)
  - `created_at` (Timestamp)
- **`rfq_items`:**
  - `id` (UUID, PK), `rfq_id` (FK -> `rfq_submissions.id`)
  - `product_id` (FK -> `products.id`), `sku_snapshot`, `product_name_snapshot`
  - `requested_quantity` (Numeric), `quantity_unit` (Text)
  - `packaging_requirements` (Text, nullable), `target_price` (Text, nullable)

---

## 5. Security, Anti-Abuse & Operational Safeguards

1. **Zero Secret Exposure:** Only `NEXT_PUBLIC_*` non-sensitive variables (like canonical site URL) reach the browser. Database URLs, email API keys, and admin tokens remain strictly server-side.
2. **RFQ Endpoint Protection (`POST /api/rfq`):**
   - Strict **Zod** schema validation (rejects invalid product IDs, non-positive quantities, missing privacy consent, or missing `proposed_payment_plan` when 70% advance is declined).
   - Server-side **rate limiting** per IP + email fingerprint.
   - Hidden **honeypot field** + timing check to block automated spam bots without resorting to intrusive CAPTCHAs initially.
   - **Honest Delivery Confirmation:** Returns `201 Created` only after the DB transaction commits. If email dispatch fails or runs in Demo Mode, this is explicitly surfaced and logged—never faked.
3. **Database Backups:** Automated daily `pg_dump` cron on the GCP VM with retention rotation (and optional upload to private GCS bucket).
4. **Admin / Price Update Strategy (Phase 1 -> Phase 2):**
   - *Phase 1:* Products and updatable B2B prices managed via versioned seed/sync scripts or a lightweight authenticated internal Admin route (`/admin` protected by basic auth / signed session, `noindex`, excluded from sitemap).
   - *Phase 2:* Full internal CRM/catalogue dashboard for updating prices & RFQ statuses (`New -> Reviewing -> Quoted -> Won/Lost`).

---

## 6. Owned B2C Architecture & Payment Boundary (No Shopify)

Pashupati Corp owns the entire B2C storefront, variant catalogue, localized multi-currency pricing (`USD`, `AUD`, `AED`), and waitlist/order records directly on its GCP infrastructure:
- **Buyer Mode Switch:** Division B (`/products/traditional` and eligible PDPs) switches cleanly between **Personal Shopping (B2C)** and **Wholesale (B2B)**. Division A (`FMCG`) remains strictly B2B-only.
- **Localized Pricing Table:** `product_pricing` supports `B2C_RETAIL` rows per currency (`USD`, `AUD`, `AED`) and variant (`fragrance` + `pack_count` 3–10).
- **Waitlist Capture:** `b2c_waitlist` stores pre-launch consumer signups (`email`, `locality`, `preferred_category`, `created_at`).
- **Payment Security Gate:** Never build a homemade card processor or store raw card numbers. When B2C checkout is activated for legally cleared destinations, payments will use an official PCI-compliant gateway (e.g., Stripe / Razorpay hosted checkout). Restricted or unverified items can never enter B2C checkout.

---

## 7. Project Folder Structure

The codebase uses a modular `src/` layout under Next.js App Router so UI components, division-scoped product data, regulatory checklists, database schemas, and GCP deployment files remain strictly separated and maintainable:

```text
pashupati-corp-website/
├── README.MD                         # Project Bible (identity, brand, strategy, rules)
├── ARCHITECTURE.md                   # System architecture, DB schema, GCP & folder layout
├── package.json                      # Scripts, dependencies (Next.js, React, Zod, Lucide)
├── tsconfig.json                     # Strict TypeScript config (@/* -> ./src/*)
├── next.config.ts                    # Next.js config (output: 'standalone' for GCP Docker)
├── postcss.config.mjs                # Tailwind v4 / PostCSS setup
├── .env.example                      # Safe placeholder environment variables template
├── .gitignore                        # Excludes node_modules, .next, .env*, local DB data
│
├── docs/                             # Living product, UX & compliance documentation
│   ├── PAGES_AND_SITEMAP.md          # Complete 15-route + 404 inventory & isolation rules
│   ├── B2C_POOJA_SPEC.md             # B2C Pooja storefront, variants, localization & waitlist
│   ├── PRODUCT_DATA_AND_CATALOGUE.md # (Next) SKU schema, pricing updates & sample list
│   ├── RFQ_AND_WORKFLOWS.md          # (Next) Multi-product RFQ, 70% advance & Incoterms
│   └── REGULATORY_COMPLIANCE.md      # (Next) US & GCC country verification matrix
│
├── deploy/                           # GCP VM deployment & infrastructure configs
│   ├── README.md                     # GCP VM setup checklist
│   ├── Dockerfile                    # Multi-stage Next.js standalone production build
│   ├── docker-compose.yml            # Next.js app + private PostgreSQL + Caddy TLS
│   ├── Caddyfile                     # HTTPS reverse proxy & security headers for pashupaticorp.com
│   └── remote-deploy.sh              # Idempotent VM pull, rebuild & healthcheck script
│
├── public/                           # Static assets & genuine/placeholder product imagery
│   └── images/
│       ├── brand/                    # Geometric emblem & wordmark assets
│       ├── fmcg/                     # Division A placeholders/verified SKU images
│       ├── traditional/              # Division B pooja/incense placeholders/images
│       └── agricultural/             # Division C isolated placeholders
│
├── src/
│   ├── app/                          # Next.js App Router (15 public routes + 404 + API)
│   │   ├── layout.tsx                # Root layout (Typography, Header, Footer, Metadata)
│   │   ├── globals.css               # Design tokens (#F7F3EA, #E9DDC8, #392C25, #A6533B, #52614A)
│   │   ├── page.tsx                  # / — Editorial Homepage
│   │   ├── not-found.tsx             # Accessible 404 page
│   │   ├── sitemap.ts                # Dynamic XML sitemap (excludes noindex routes)
│   │   ├── robots.ts                 # Crawler directives
│   │   ├── products/
│   │   │   ├── page.tsx              # /products — Directory (Division C isolated at end)
│   │   │   ├── fmcg/page.tsx         # /products/fmcg — FMCG & Confectionery
│   │   │   ├── traditional/page.tsx  # /products/traditional — Pooja & Traditional
│   │   │   ├── agricultural/page.tsx # /products/agricultural — Under Development (noindex)
│   │   │   └── [slug]/page.tsx       # /products/[slug] — Dynamic PDP with pricing & RFQ CTA
│   │   ├── trade/page.tsx            # /trade — Wholesale, Incoterms & 70% Advance policy
│   │   ├── request-a-quote/page.tsx  # /request-a-quote — Multi-SKU B2B RFQ page
│   │   ├── markets/
│   │   │   ├── page.tsx              # /markets — Regional segments overview
│   │   │   ├── middle-east/page.tsx  # /markets/middle-east — GCC & UAE trade focus
│   │   │   └── united-states/page.tsx# /markets/united-states — US Pooja & future B2C preview
│   │   ├── about/page.tsx            # /about — Story placeholder + 4 registration placeholders
│   │   ├── contact/page.tsx          # /contact — Verified email, phone/WhatsApp & inquiry info
│   │   ├── privacy/page.tsx          # /privacy — Privacy Policy template
│   │   ├── terms/page.tsx            # /terms — Terms of Trade template
│   │   └── api/
│   │       ├── health/route.ts       # GCP container healthcheck endpoint
│   │       └── rfq/route.ts          # Validated RFQ POST endpoint + rate limiter
│   │
│   ├── components/                   # Reusable, domain-organized React components
│   │   ├── ui/                       # Base design primitives (Button, Badge, Section, Container)
│   │   ├── layout/                   # SiteHeader, MobileDrawer, SiteFooter, BrandMark
│   │   ├── home/                     # HeroEditorial, DivisionPathways, TradeProcess, MarketCards
│   │   ├── products/                 # ProductCard, DivisionFilter, PriceTagB2B, EligibilityPanel
│   │   └── rfq/                      # RfqForm, RfqLineItems, PaymentTermsField
│   │
│   ├── data/                         # Versioned seed & placeholder catalogue/site config
│   │   ├── site-config.ts            # Verified contact info, 4 reg placeholders, 600-char story
│   │   └── sample-products.ts        # Clearly flagged sample SKUs & indicative B2B pricing
│   │
│   ├── db/                           # PostgreSQL schema & migrations (Drizzle / SQL)
│   │   ├── schema.ts                 # Tables: products, product_pricing, eligibility, rfqs
│   │   └── index.ts                  # Server-only DB pool singleton
│   │
│   ├── lib/                          # Pure utilities, validation & service adapters
│   │   ├── validation/rfq.ts         # Zod schemas for RFQ + 70% advance / custom plan rule
│   │   ├── catalogue.ts              # Division-isolated product & pricing query helpers
│   │   ├── email.ts                  # Resend / SMTP dispatcher with honest Demo Mode state
│   │   └── rate-limit.ts             # In-memory / DB-backed anti-abuse rate limiter
│   │
│   └── types/                        # Shared TypeScript domain interfaces
│       └── catalogue.ts              # Product, Pricing, Eligibility & Division enums
│
└── tests/                            # Automated verification
    ├── unit/                         # Zod RFQ validation, division isolation, eligibility checks
    └── e2e/                          # Playwright navigation, RFQ submission & mobile checks
```

---

## 8. Phase 1 Frontend Build Defaults

- **Default B2B Indicative Currency:** `USD` (per unit / per case), with pricing records designed to support `AED` or `INR` updates via `product_pricing`.
- **Homepage Isolation Default:** The homepage highlights **Division A (FMCG & Confectionery)** and **Division B (Traditional Indian & Pooja Products)** as the primary commercial showcase. **Division C (Agricultural & Soil)** is omitted from the main top navigation and top hero/division grid, accessible strictly at the end of `/products`, `/markets`, and the footer.
- **Standalone Build Target:** Configured via `output: 'standalone'` in `next.config.ts` for single-container deployment alongside PostgreSQL on GCP.
