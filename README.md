# Binca International — Premium Bilingual B2B Website & CMS

A production-ready, full-stack bilingual (`en` / `ar`) web platform and content management system (CMS) built for **Binca International**, an established international food importer, cold-storage warehousing operator, and commercial restaurant food distributor based in Muscat, Sultanate of Oman.

---

## 1. Technology Stack

- **Framework:** Next.js (App Router) + React 19 + TypeScript
- **Styling & UI:** Tailwind CSS + Lucide React + Bespoke Corporate Design System
- **Bilingual & RTL:** Route-based localized routing (`/en/*` and `/ar/*`) with full RTL bidirectional support
- **Database & ODM:** MongoDB Atlas + Mongoose
- **Media Management:** Cloudinary (secure signed server-side uploads & responsive transformations)
- **Validation:** Zod (client & server-side)
- **Authentication:** Server-side HTTP-Only encrypted JWT sessions (`jose` + `bcryptjs`)
- **Transactional Email:** Resend API / SMTP with non-blocking error handling
- **Testing:** Vitest + React Testing Library

---

## 2. Public Route Architecture

Every public page supports dual localized URLs (`/en/...` and `/ar/...`), proper `hreflang` annotations, canonical links, and Schema.org JSON-LD structured data:

- **Homepage:** `/[locale]`
  - Hero with strong commercial positioning, verified sourcing pillars, and primary CTAs.
  - Sourcing statistics & cold storage logistics overview in Al Wadi Al Kabir, Muscat.
  - Wholesale product categories showcase.
  - Featured restaurant cuts & meat selections.
  - Why Commercial Buyers Choose Binca & commercial buyer benefits.
  - Quotation CTA banner.
- **Product Catalog:** `/[locale]/products`
  - Category filtering, real-time search, availability badges, and responsive cards.
- **Product Detail Pages:** `/[locale]/products/[slug]`
  - High-res image gallery, cut specifications, storage parameters, origin details, breadcrumbs, related products, and direct quote prefill.
- **Cold Storage & Supply Chain:** `/[locale]/cold-storage`
  - Technical parameters (Chilled 0°C to +2°C, Deep Freeze -18°C to -22°C), telemetry logging, and refrigerated fleet distribution in Oman.
- **Industries We Serve:** `/[locale]/industries`
  - Tailored sections for Restaurants & Steakhouses, Luxury Hotels, Catering & Institutional Foodservice, and Commercial Butcheries.
- **Contact Us:** `/[locale]/contact`
  - Verified business address in Muscat, direct phone and WhatsApp links, business hours, interactive quotation form, and Google Maps embed.
- **Request a Quote:** `/[locale]/quote`
  - Complete B2B wholesale quotation submission with quantity estimates, packaging preferences, and privacy consent.
- **Legal Drafts:** `/[locale]/privacy` & `/[locale]/terms`
  - Client-editable drafts for commercial data privacy and wholesale supply terms.

---

## 3. Admin CMS Features (`/admin`)

- **Secure Authentication:** Protected server-side route guards, secure HTTP-only cookies, password hashing with salt factor 12.
- **Dashboard (`/admin`):** Real-time KPI metrics, inquiry pipeline breakdown (New, Contacted, Quote Sent, Converted, Closed), and recent submissions table.
- **Inquiries & CRM (`/admin/inquiries`):**
  - Search, filter by status, view customer requirements and messages.
  - Update status with audit trail notes and internal account history.
  - One-click CSV export for offline reporting.
- **Product Management (`/admin/products`):**
  - Full CRUD operations with bilingual titles, slugs, descriptions, cut forms, and origin details.
  - Dynamic specifications builder (weight, temperature, yield grade).
  - Availability status (In Stock, Upon Request, Seasonal, Out of Stock).
  - Draft vs Published status and Homepage Featured toggle.
- **Category Management (`/admin/categories`):**
  - Add, edit, sort, and archive bilingual product categories.
  - Safe deletion protection preventing orphan products.
- **Cloudinary Media Library (`/admin/media`):**
  - Direct server-side upload to Cloudinary CDN.
  - Bilingual alt text tracking in MongoDB.
  - Instant URL copying and asset deletion.
- **Website Content Manager (`/admin/content`):**
  - Edit all public page sections, headlines, subtitles, body text, buttons, and section visibility without code modifications.
- **Site Settings & SEO (`/admin/settings`):**
  - Edit global business telephone, WhatsApp hotline, email, Muscat address, working hours, and default meta titles/descriptions.
  - Database initialization bootstrap trigger.

---

## 4. Local Development Quickstart

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   Copy `.env.example` to `.env.local` and configure your credentials:
   ```bash
   cp .env.example .env.local
   ```

3. **Run unit tests:**
   ```bash
   npm test
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

---

## 5. Initial Administrator Provisioning

When connecting a new MongoDB database, you can initialize the database with authentic Binca International baseline content and provision the master administrator:

1. In `.env.local` or Vercel Environment Variables, define:
   ```env
   ADMIN_BOOTSTRAP_EMAIL=admin@bincainternational.com
   ADMIN_BOOTSTRAP_PASSWORD=YOUR_STRONG_PASSWORD_HERE
   SEED_TOKEN=binca-seed-secure-token-2026
   ```

2. Trigger the secure seed via curl or Postman:
   ```bash
   curl -X POST http://localhost:3000/api/seed -H "x-seed-token: binca-seed-secure-token-2026"
   ```
   Or navigate to `/admin/settings` after initial login and click **"Run DB Init Seed"**.

*(Note: Production seed scripts are safe and will never overwrite existing client content).*

---

## 6. Production Deployment (Vercel + MongoDB Atlas + Cloudinary)

1. **Push repository to Git** (GitHub, GitLab, or Bitbucket).
2. **Import into Vercel**.
3. **Configure Environment Variables** in Vercel Project Settings according to `.env.example`.
4. Deploy! Vercel will automatically build the Next.js App Router application with static generation and edge middleware proxy.
