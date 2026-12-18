# Pashupati Corp — B2C Traditional Indian & Pooja Specification (`docs/B2C_POOJA_SPEC.md`)

> **Status:** Specification Draft (Ready for Feature-by-Feature Implementation)  
> **Scope:** Division B (`TRADITIONAL`) only — strictly isolated from Division A (`FMCG`, B2B only) and Division C (`AGRICULTURAL`, Under Development)  
> **Commerce Ownership:** **100% Pashupati Corp-owned platform on GCP** (No Shopify)

---

## 1. Strategic & UX Architecture

### 1.1 Option A — B2B vs. B2C Buyer Mode Switch & B2C De-Cluttering
Traditional Indian & Pooja products serve both wholesale importers and direct retail consumers. Rather than duplicating catalogues or overwhelming personal shoppers with export trade paperwork, Division B (`/products/traditional` and eligible `/products/[slug]` PDPs) provides a persistent **Buyer Mode Switch**:

- **Personal Shopping (B2C) — De-Cluttered Consumer View:**
  - Hides all B2B export jargon (`HSN Codes`, `Case Packs`, `ELIGIBLE_FOR_RFQ` tables, `Export Status`, and top `"Request B2B Quote"` buttons).
  - Displays localized **retail pricing** (`USD`, `AUD`, or `AED`), **Fragrance** selector, **Pack Size (`Pack of 3`, `Pack of 5`, `Pack of 10`)**, simple **"In the Box & Usage"** notes, and **Pre-Launch Waitlist / Notify Me**.
- **Wholesale / B2B Ordering:**
  - Reveals full trade specifications (`HSN Code`, `Case Pack`, `Shelf Life`, `Documentation`, `Market Eligibility`), B2B indicative **box/carton pricing**, and direct **`Add to Trade Quote`** (`/request-a-quote?sku=...&division=TRADITIONAL`).

*(Switching mode preserves the shopper's current page and remembers preference in `localStorage` / URL query `?mode=b2c|b2b`.)*

---

## 2. Initial B2C Product Scope (7 Placeholder Products)

Until the confirmed SKU Excel sheet is supplied, the Traditional Indian & Pooja lineup covers **7 core products** (supporting both **Personal Shopping B2C** and **Wholesale B2B**), each marked `[Sample Placeholder — Replace From SKU Sheet]`:

1. **Agarbatti** — Multi-fragrance incense sticks (`Pack of 3`, `Pack of 5`, `Pack of 10`).
2. **Dhoopbatti** — Charcoal-free botanical dhoop sticks (`Pack of 3`, `Pack of 5`, `Pack of 10`).
3. **Sambrani Cups** — Ready-to-light resin sambrani cups (`Pack of 3`, `Pack of 5`, `Pack of 10`).
4. **Dhoop Cones** — Aromatic masala/herbal dhoop cones (`Pack of 3`, `Pack of 5`, `Pack of 10`).
5. **Cotton Wicks** — Hand-rolled round & long pooja baati cotton wicks (`Pack of 3`, `Pack of 5`, `Pack of 10`).
6. **Pooja Hamper** — Curated festival & daily prayer gift hamper (`Pack of 3`, `Pack of 5`, `Pack of 10` / curated tiers).
7. **Havan Cakes** — Ceremonial havan cakes *(clearly marked `Market Eligibility Under Review` — excluded from live checkout until composition and destination import clearance are verified)*.

---

## 3. Variant & SKU Matrix (`Fragrance` + `Pack of 3 / 5 / 10`)

Every B2C Pooja item supports structured SKU variants:
- **Fragrance:** Defined per SKU (e.g., `Sandalwood (Chandan)`, `Loban`, `Mogra`, `Rose`, `Guggal`, or `Unscented Pure Cotton` for Cotton Wicks).
- **Pack Size Tiers:** **`Pack of 3`**, **`Pack of 5`**, and **`Pack of 10`**, each mapping to a distinct variant SKU suffix (e.g., `PC-PJ-AG-CHANDAN-P3`, `PC-PJ-AG-CHANDAN-P5`, `PC-PJ-AG-CHANDAN-P10`) and distinct localized price points in `USD`, `AUD`, and `AED`.

---

## 4. Location Detection & Localized Pricing (`USD`, `AUD`, `AED`)

Shoppers see prices in their local currency automatically, with a clean manual switcher in the B2C toolbar so visitors on VPNs (or internal reviewers) can inspect any region:

| Region / Locality | Currency | Display Format | Detection Signals |
| :--- | :---: | :--- | :--- |
| **United States** *(Default fallback)* | `USD` | `$XX.XX` | Timezone `America/*` or locale `en-US` |
| **Australia** | `AUD` | `A$XX.XX` | Timezone `Australia/*` or locale `en-AU` |
| **UAE & Middle East** | `AED` | `AED XX.XX` | Timezone `Asia/Dubai`, `Asia/Riyadh`, `Asia/Qatar`, etc., or `ar-*` |

### Technical Implementation (Works on Both Static Preview & GCP Server)
- **Client Detection (`LocalePricingContext`):** Reads `Intl.DateTimeFormat().resolvedOptions().timeZone` and `navigator.languages` on mount (safe for GitHub Pages static export without needing edge GeoIP), overridable via a compact locality pill (`US ($)` | `AU (A$)` | `UAE (AED)`).
- **Server Enhancement (GCP Phase 2):** Optional `Accept-Language` / reverse-proxy geo headers can pre-select SSR defaults without changing UI contracts.
- **Placeholder Labelling:** Sample USD/AUD/AED prices are clearly tagged `[Sample Price — Update From SKU Sheet]` until confirmed values are entered.

---

## 5. Pre-Launch Waitlist & Direct Checkout Path (No Shopify)

- **Waitlist Capture (`B2CWaitlistForm`):**
  - Collects email, detected/selected locality (`US`, `AU`, `UAE/GCC`), and optional product category interest (`Agarbatti`, `Dhoop`, `Havan/Pooja Essentials`).
  - Validates with Zod, shows honest Demo/Preview mode notice until PostgreSQL (`b2c_waitlist` table) & transactional email are connected.
- **Checkout & Payment Architecture (Owned by Pashupati Corp):**
  - No Shopify dependency anywhere.
  - When legally cleared to take live B2C orders, checkout will use a vetted **PCI-compliant payment gateway SDK/hosted session** (e.g., **Stripe** for US/AU/Global cards and/or **Razorpay** — never storing raw card numbers in our database or writing homemade payment processing).
  - Until legal admissibility and fulfilment are confirmed, **"Buy / Checkout" buttons remain disabled** and route shoppers to the Pre-Launch Waitlist.

---

## 6. Incremental Implementation Plan (1 Small Slice per Commit)

1. **Slice 1 — B2C Data Model, Variants (`Fragrance` + `Pack 3–10`) & Multi-Currency Pricing (`USD`/`AUD`/`AED`)**
2. **Slice 2 — Location Detection Hook + Locality/Currency Switcher + Buyer Mode (`B2C` / `B2B`) Toggle**
3. **Slice 3 — B2C Product Cards & PDP Variant/Pack Selector + Shipping/Tax/Returns Disclosure Slots**
4. **Slice 4 — Pre-Launch Waitlist Component, Zod Schema & `/api/waitlist` Route (with Static Preview Demo Support)**
5. **Slice 5 — Update `/markets/united-states` & `/products/traditional` with B2C Storytelling & Waitlist**
