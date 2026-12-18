# Pashupati Corp — Pages, Sitemap & Division Isolation (`docs/PAGES_AND_SITEMAP.md`)

> **Status:** Initial Page Architecture Specification (Pending Review)  
> **Total Planned Public Routes:** **15 Pages + Custom 404 Page** (16 total views)  
> **Phase 1 Active Public Pages:** **14 Pages + 404** (with `/products/agricultural` isolated, placed last, and marked *Under Development / Regulatory Review*)

---

## 1. Core UX Rule: Strict Commercial Division Isolation

A foundational business rule for Pashupati Corp is **preventing buyer confusion and brand cross-contamination**:

1. **FMCG First, Isolated from Manure/Agricultural:** An international FMCG buyer visiting `/products/fmcg` (or browsing confectionery, snacks, spreads, and beverages) must **never** see cow-dung or agricultural manure products in header menus, cross-sells, "related categories," or adjacent banners.
2. **Traditional Pooja in Its Own Editorial Lane:** `/products/traditional` serves ritual incense, dhoop, havan samagri, and camphor under the Pashupati Corp house brand, relatable to both Middle East trade buyers and US diaspora consumers. Any ritual cow-dung items are kept separated at the bottom/end of that category with strict market-eligibility notices.
3. **Agricultural / Cow-Dung Placed Strictly at the End:** Division C (`/products/agricultural`) is placed **last** in any directory ordering, excluded from the main top navigation bar, linked discreetly in the footer / dedicated market inquiry path, and tagged `noindex` while under regulatory verification.
4. **Scoped RFQ Context:** Entering `/request-a-quote` from an FMCG product pre-scopes the RFQ builder to FMCG products (while allowing manual multi-product selection if needed, never auto-suggesting agricultural items to an FMCG buyer).

---

## 2. Complete Page Inventory (15 Routes + 404)

| # | Route | Page Title / Role | Launch Status | Primary Audience | Nav Placement |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **1** | `/` | **Homepage** | Active (Phase 1) | Middle East B2B + US-relatable storytelling | Brand Logo |
| **2** | `/products` | **Main Product Directory** | Active (Phase 1) | All buyers (Division A & B top; C isolated at end) | Top Nav (`Products`) |
| **3** | `/products/fmcg` | **FMCG & Confectionery Catalogue** | Active (Phase 1) | UAE & GCC importers, wholesalers, supermarkets | Top Nav (`FMCG`) |
| **4** | `/products/traditional` | **Traditional Indian & Pooja Catalogue** | Active (Phase 1) | Middle East grocery/temple trade + US consumers | Top Nav (`Traditional Products`) |
| **5** | `/products/agricultural` | **Agricultural & Soil Products** *(Cow-Dung Manure)* | **Under Development** (`noindex`) | Eligible Middle East agri/soil importers only | **Footer Only (Last)** — Hidden from Top Nav |
| **6** | `/products/[slug]` | **Dynamic Product Detail Page (PDP)** | Active (Phase 1) | B2B buyers (shows indicative pricing + RFQ) + future US B2C | Linked from Catalogues |
| **7** | `/trade` | **Wholesale, Distribution & Export Trade** | Active (Phase 1) | B2B importers (70% advance, Incoterms, export process) | Top Nav (`Trade`) |
| **8** | `/request-a-quote` | **Multi-Product B2B RFQ Workflow** | Active (Phase 1) | B2B buyers submitting formal quotation requests | Header Primary CTA (`Request a Quote`) |
| **9** | `/markets` | **Markets & Customer Segments Overview** | Active (Phase 1) | Regional buyers & importers | Footer / Homepage Pathways |
| **10** | `/markets/middle-east` | **GCC & Middle East Trade Hub** | Active (Phase 1) | UAE & GCC importers (Phase 1 primary focus) | Homepage / Markets / Footer |
| **11** | `/markets/united-states` | **United States Pooja & Future Retail Preview** | Active (Phase 1) | US consumers & Indian grocery importers (checkout disabled) | Homepage / Markets / Footer |
| **12** | `/about` | **Company Profile & Story** | Active (Phase 1) | All visitors (uses 600-char placeholder + 4 reg placeholders) | Top Nav (`About`) |
| **13** | `/contact` | **Business Contact & Direct Channels** | Active (Phase 1) | Buyers (`business@pashupaticorp.com`, `+91 83170 32417`) | Header utility / Footer |
| **14** | `/privacy` | **Privacy Policy** *(Review Template)* | Active (Phase 1) | All users & RFQ consent link | Footer |
| **15** | `/terms` | **Terms of Trade & Site Use** *(Review Template)* | Active (Phase 1) | B2B buyers & site visitors | Footer |
| **16** | `/not-found` (`404`) | **Accessible 404 Error Page** | Active (Phase 1) | Broken/invalid URLs | System fallback |

*(Note: An internal `/admin` route for updating B2B prices and reviewing RFQs will be discussed separately in Phase 2/Admin spec and kept strictly `noindex` and auth-protected.)*

---

## 3. Header & Footer Navigation Structure

### Global Header
- **Left:** Refined typographic wordmark `PASHUPATI CORP` + minimal geometric mark.
- **Center Navigation (5 links max — clean, no clutter):**
  1. `Products` (`/products`)
  2. `FMCG` (`/products/fmcg`)
  3. `Traditional Products` (`/products/traditional`)
  4. `Trade` (`/trade`)
  5. `About` (`/about`)
  *(Notice: Agricultural / cow-dung is deliberately NOT in the top bar.)*
- **Right Utility & Primary Action:**
  - Subtle contact link/icon or email (`business@pashupaticorp.com` / `+91 83170 32417` on desktop utility bar or contact drawer)
  - Restrained CTA button: **`Request a Quote`** (`/request-a-quote`)
- **Mobile Navigation:** Accessible keyboard- & touch-friendly slide-over drawer with visible focus rings and Escape-key close.

### Global Footer
Structured into 4 restrained columns (Deep Earthy Brown `#392C25` background, Natural Ivory `#F7F3EA` text):
1. **Company:** Pashupati Corp wordmark, brief factual summary, Registration placeholders (`IEC`, `GSTIN`, `FSSAI`, `MSME`).
2. **Catalogues:** FMCG & Confectionery, Traditional & Pooja Products, *(and placed last, clearly separated)* Agricultural & Soil *(Under Development)*.
3. **Trade & Markets:** Wholesale Trade (`/trade`), Middle East & GCC (`/markets/middle-east`), United States (`/markets/united-states`), Request a Quote (`/request-a-quote`).
4. **Contact & Legal:** `business@pashupaticorp.com`, `+91 83170 32417`, Contact (`/contact`), Privacy Policy (`/privacy`), Terms (`/terms`).

---

## 4. Page-by-Page Narrative & Component Blueprint

### 1. Homepage (`/`)
Designed as an editorial narrative with varied layouts (never repetitive 3-card rows):
1. **Hero Section:**
   - Headline: *"Rooted in India. Connected to Global Markets."*
   - Supporting copy: *"Pashupati Corp connects international buyers with selected consumer goods and traditional Indian products through a focused, relationship-led approach to sourcing and trade."*
   - Primary CTA: `Explore Our Products` (`/products`)
   - Secondary CTA: `Request a Trade Quote` (`/request-a-quote`)
   - Visual direction: Editorial split composition highlighting Indian trade heritage & consumer/ritual goods without fake warehouse or global shipping statistics.
2. **Primary Commercial Divisions (Two Distinct Pathways First):**
   - **Division A — FMCG & Confectionery:** Highlighting merchant trading across confectionery, snacks, spreads, and beverages for Middle East wholesale/retail buyers.
   - **Division B — Traditional Indian & Pooja Products:** Highlighting Pashupati Corp's house-brand incense, dhoop, havan samagri, and ritual essentials crafted for international diaspora and Middle East/US markets.
   *(Division C is NOT featured alongside FMCG here; if referenced on `/`, it appears only as a discreet separate note in the Market Pathways or at the very end.)*
3. **Trade Proposition:** Step-by-step transparent export workflow (Enquiry -> Availability & Pricing Confirmation -> Terms & 70% Advance Alignment -> Packaging & Export Coordination).
4. **Market Pathways:**
   - Middle East & GCC B2B Importers (`/markets/middle-east`)
   - United States Retail Preview & Diaspora Trade (`/markets/united-states`)
   - Agricultural & Soil Inquiries *(Placed strictly last, clearly labelled Under Development / Regulatory Review)* (`/products/agricultural`)
5. **Compact Company Introduction:** Uses the ~600-character `[PLACEHOLDER_COMPANY_STORY]` block + link to `/about`.
6. **Final Trade CTA:** Direct invitation to `/request-a-quote` + verified contact channels.

### 2. Main Product Directory (`/products`)
- Filter/jump tabs at top for **FMCG & Confectionery** and **Traditional Indian & Pooja**.
- Clean visual separation between Trader Branded FMCG and Pashupati Corp House-Brand Pooja.
- **Agricultural & Soil Division** placed strictly at the bottom of the directory in a muted, clearly bordered *"Under Development — Separate Regulatory Division"* band so FMCG buyers do not collide with manure products at the top of the page.

### 3. Division Catalogues (`/products/fmcg`, `/products/traditional`, `/products/agricultural`)
- **`/products/fmcg`:** Subcategory filters (Chocolate & Confectionery, Biscuits & Snacks, Spreads, Mints, Beverages), trader-model disclosure note, indicative B2B pricing on every card (flagged as updatable/placeholder during pre-launch), and `Add to Quote` / `View Specifications` actions. Zero links to Division C.
- **`/products/traditional`:** House-brand storytelling relatable to US, Australian & Middle East audiences, Option A **Personal Shopping (B2C) / Wholesale (B2B)** switch, localized pricing (`USD`/`AUD`/`AED`), fragrance & pack-size (`3–10`) variants, subcategory filters, and Pre-Launch Waitlist. Any ritual cow-dung item is separated at the bottom with explicit admissibility-review status (and excluded from B2C).
- **`/products/agricultural`:** Marked `noindex` & `Under Development`. Explains processing/intended agricultural use separately from ritual goods, displays zero unverified nutrient/organic claims, disables ordering, and offers an exploratory Middle East compliance inquiry link only.

### 4. Product Detail Page (`/products/[slug]`)
- Large accurate product image (or clearly labelled placeholder) + gallery.
- Division breadcrumb (`Home > FMCG > ...` or `Home > Traditional > ...`).
- Title, Brand / Ownership badge (`Pashupati Corp House Brand` vs. `Traded Branded FMCG`), SKU reference.
- **Updatable B2B Indicative Pricing Block:** Displays price per unit/case, currency, effective/updated date, and *"Subject to formal quotation & 70% advance trade terms."*
- Specifications table (Pack size, Case-pack, Origin, Intended Use — showing `"To be confirmed"` where unverified).
- Market Eligibility & Documentation status panel.
- Action CTA controlled by product status:
  - `Add to Trade Quote` (routes to `/request-a-quote?sku=...`)
  - Or disabled / `"Market Eligibility Under Review — Not Available for Order"` when restricted.
  - Future US B2C slot (disabled `"US Direct Retail Launching Soon"` for cleared Division B items).

### 5. Trade Page (`/trade`)
- Explains B2B working relationship, Incoterms options (EXW, FOB, CIF, CFR), standard **70% Advance Payment** policy (and openness to discuss buyer payment proposals in RFQ), documentation preparation (IEC, GSTIN, FSSAI placeholders), and realistic non-exaggerated timelines.

### 6. Request a Quote (`/request-a-quote`)
- Multi-product RFQ builder supporting pre-selected SKUs from PDPs (`?sku=...`) plus adding multiple lines dynamically.
- **Division-aware SKU picker:** Defaults to the division the buyer came from (so an FMCG buyer's dropdown starts strictly with FMCG SKUs).
- Captures all required buyer, trading terms, **70% Advance / Alternative Payment Plan**, and consent fields.

### 7. Markets (`/markets`, `/markets/middle-east`, `/markets/united-states`)
- `/markets`: Overview separating active Middle East B2B focus, US consumer/diaspora narrative, and future expansion regions (Europe, Australia, Africa — marked future).
- `/markets/middle-east`: Tailored to UAE & GCC importers, country-by-country import verification honesty, direct B2B RFQ link.
- `/markets/united-states`: US-relatable storytelling for traditional Indian pooja goods, transparent delivery/admissibility stance, localized USD retail preview, and pre-launch waitlist until direct B2C checkout & US compliance are cleared.

### 8. About, Contact & Legal (`/about`, `/contact`, `/privacy`, `/terms`, `404`)
- `/about`: `[PLACEHOLDER_COMPANY_STORY]`, 3-division clarity, verified contact details, 4 registration placeholders (`IEC`, `GSTIN`, `FSSAI`, `MSME`).
- `/contact`: `business@pashupaticorp.com`, `+91 83170 32417` (call & WhatsApp link), India location placeholder, link to B2B RFQ.
- `/privacy` & `/terms`: Clean legal templates clearly marked `[LEGAL TEMPLATE — REVIEW WITH COUNSEL BEFORE LAUNCH]`, covering RFQ data collection and 70% advance / quotation non-binding terms.
