# Technical Requirements Document (TRD)
## Digitek Solutions — Public Website & Local Administration System

**Version:** 1.0  
**Status:** Finalized Technical Specification (Aligned with PRD v0.2)  
**Date:** October 29, 2026  
**Business Location:** Viramgam, Gujarat, India (Primary); Pan-India (Digital/Software Services)  
**Core Technology Stack:** Next.js 15 (App Router), MongoDB Atlas (M0 Free Tier), Vercel (Hobby Free Tier), ImageKit.io (Free Tier - Cloudinary Alternative)

---

## 1. System Architecture

### 1.1 Architectural Pattern: Shared Cloud Database + On-Demand ISR Synchronization
The PRD requires two strictly separated applications: a **Public Website** hosted online and a **Local Administration Application** running exclusively on the administrator's local machine (`localhost`), with zero public exposure of the admin UI or login routes.

Evaluating the three synchronization options defined in PRD Section 4.4 against the chosen stack (Next.js + MongoDB Atlas + Vercel):
* **Why Option A (Manual Export/Import) and Option C (Static Export) are suboptimal here:** Because MongoDB Atlas is already a cloud-hosted database, manually exporting JSON files or rebuilding static HTML files locally and pushing to Git every time a product price or stock status changes introduces unnecessary operational friction.
* **Selected Architecture (Hybrid of Option B — Shared Cloud DB + Remote Revalidation Webhook):**
  Both applications are built using **Next.js (App Router)** and managed inside a single Git repository (Monorepo workspace with `/apps/public-web` and `/apps/local-admin`) sharing TypeScript interfaces, Zod validators, and Mongoose models.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    LOCAL MACHINE (Viramgam Office PC)                   │
│                                                                         │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Local Admin App (Next.js running on http://127.0.0.1:3001)        │  │
│  │ - NextAuth / Iron-Session Local Auth                              │  │
│  │ - Full CRUD for Services, Projects, Products, Settings, Enquiries │  │
│  └───────┬───────────────────────────────┬───────────────────────────┘  │
└──────────┼───────────────────────────────┼──────────────────────────────┘
           │ 1. Direct Read/Write          │ 2. Upload Media        │ 3. Trigger Cache Purge
           │ (MongoDB Connection URI)      │ (REST API + PrivateKey)│ (POST + Secret Token)
           ▼                               ▼                        ▼
┌─────────────────────────┐   ┌─────────────────────────┐   ┌─────────────────────────────┐
│   MongoDB Atlas (M0)    │   │  ImageKit.io (Free CDN) │   │   Vercel (Hobby Free Tier)  │
│  Cloud NoSQL Database   │   │  (ap-south-1 Mumbai)    │   │   Public Website (Next.js)  │
│  (ap-south-1 Mumbai)    │   │                         │   │                             │
│  - Read/Write by Admin  │   │  - Stores raw images    │   │  - Read-Only DB User        │
│  - Read-Only by Public  │   │  - Delivers WebP/AVIF   │   │  - Server Components (ISR)  │
│    (Except Enquiries)   │   │    to Public Visitors   │   │  - API: /api/revalidate     │
└──────────▲──────────────┘   └────────────▲────────────┘   │  - API: /api/enquiries      │
           │                               │                └──────────────┬──────────────┘
           │ 4. Fetch Published Data       │ 5. Load Optimized Images      │
           └───────────────────────────────┴───────────────────────────────┘
                                                                           ▲
                                                                           │ 6. HTTPS Traffic
                                                                ┌──────────┴──────────┐
                                                                │   Public Visitors   │
                                                                │ (Mobile & Desktop)  │
                                                                └─────────────────────┘
```

### 1.2 End-to-End Content Publishing Workflow
1. **Local Management:** The administrator starts the Local Admin Next.js application on the office PC (`npm run admin`). They create or update a service, project, or product listing.
2. **Database Write:** The Local Admin app writes directly to the **MongoDB Atlas M0 cluster** using an Admin Read/Write connection string stored only on the local machine.
3. **Media Upload:** When photos are attached in the Local Admin app, the backend uploads the binary file directly to **ImageKit.io** and stores only the returned `url`, `fileId`, and `altText` in MongoDB.
4. **Instant Cache Revalidation:** When the administrator clicks **"Publish"** or **"Save"**, the Local Admin backend sends a secure `POST` request to the Vercel public website's webhook (`/api/revalidate`) authenticated via a 64-character secret bearer token.
5. **Public Website Update:** Vercel executes Next.js `revalidateTag()` and `revalidatePath()`, refreshing the cached static pages in milliseconds without requiring a full Vercel rebuild or Git commit.

### 1.3 Why ImageKit.io Over Other Cloudinary Free Alternatives
For a business showcase, portfolio, and hardware catalogue in India, **ImageKit.io** is selected as the optimal free Cloudinary alternative:
* **Generous Free Tier:** 20 GB bandwidth/month and 20 GB media storage (supporting ~15,000–25,000 optimized product/project views per month), with native Mumbai (`ap-south-1`) CDN edge servers.
* **Real-Time URL Transformations:** Supports dynamic resizing, cropping, and automatic WebP/AVIF conversion via URL parameters (`?tr=w-800,h-600,fo-auto,f-auto,q-80`) without pre-generating thumbnails locally.
* **Comparison with Other Free Alternatives:**
  * *UploadThing:* Restricted to 2 GB storage on the free tier and lacks on-the-fly URL image transformations on the free plan.
  * *Cloudflare R2:* Offers 10 GB free storage, but requires a credit card on file and charges for image transformations.
  * *Supabase Storage:* Limited to 1 GB on the free plan and pauses after 7 days of inactivity.

---

## 2. Functional Requirements & Database Schema Analysis

### 2.1 Functional Requirements Mapping (PRD to Technical Implementation)

| PRD ID | Requirement Description | Next.js / Technical Implementation |
| :--- | :--- | :--- |
| **FR-001, FR-002** | Homepage & 4 Primary Business Categories | Server Component (`app/page.tsx`) cached via ISR. Queries documents where `isPublished: true` and `isFeatured: true`. Displays the 4 core business pillars (*Software & Digital Solutions*, *IT Infrastructure & Support*, *Computer Sales & Products*, *Security & CCTV Surveillance*). |
| **FR-003, FR-004, FR-018** | Services & CCTV Listings + Details | Category filtering via URL query params (`/services?category=security-cctv`). Detail pages at `/services/[slug]` using `generateStaticParams` for instant static delivery. |
| **FR-005, FR-006** | Portfolio Listings + Details | Grid gallery at `/projects` and dynamic route `/projects/[slug]`. Supports multi-image lightbox gallery, tech-stack tags, client location, and completion date. |
| **FR-007, FR-008, FR-021** | Product Catalogue, Details & Search/Filter | `/products` route with Server-Side search and category filtering (`?q=dell&category=laptops&status=IN_STOCK`). Detail route `/products/[slug]` displays dynamic key-value specifications table, SKU, price (optional), and availability badge. |
| **FR-009, FR-010, FR-023** | Contact Info, Enquiry Methods & DB Storage | Dynamic WhatsApp `wa.me` deep-link buttons on every Service, Project, and Product page pre-filled with item title/SKU. Contact Us form submits via Server Action / `POST /api/enquiries` into MongoDB `enquiries` collection (resolving **FR-023** at zero additional cost). |
| **FR-011, FR-012, FR-013** | Separate Local Admin App | Separate Next.js application bound to `127.0.0.1:3001`. Zero admin pages, routes, or bundles exist inside the public Vercel deployment. |
| **FR-014 to FR-017, FR-022** | Content CRUD, Featured Toggle & Publishing | Admin forms built with `react-hook-form` + `zod`. Toggling `isPublished` or `isFeatured` updates MongoDB and automatically calls `/api/revalidate` on the public website. |
| **FR-019, FR-020** | Responsive UI & SEO Support | Tailwind CSS mobile-first layout. Dynamic `generateMetadata()` on every route, automated `/sitemap.xml` and `/robots.txt` routes, plus `LocalBusiness` and `Product` JSON-LD structured data. |
| **FR-024** | Administrative Statistics | Local Admin Dashboard executes `countDocuments()` aggregation queries across `services`, `projects`, `products`, and unread `enquiries`. |

### 2.2 MongoDB Data Models (Mongoose Schemas)

All collections enable `{ timestamps: true }` to automatically manage `createdAt` and `updatedAt`.

#### 1. `admins` Collection (Accessed only by Local Admin App)
```typescript
{
  _id: ObjectId,
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true }, // bcryptjs (cost factor 12)
  status: { type: String, enum: ['ACTIVE', 'DISABLED'], default: 'ACTIVE' },
  lastLoginAt: { type: Date }
}
```

#### 2. `categories` Collection (Unified for Services, Projects, and Products)
Consolidating categories with a `type` discriminator keeps the database normalized and avoids duplicate schema logic.
```typescript
{
  _id: ObjectId,
  name: { type: String, required: true }, // e.g., "Security & CCTV Surveillance", "Laptops"
  slug: { type: String, required: true, unique: true, index: true },
  type: { type: String, enum: ['SERVICE', 'PROJECT', 'PRODUCT'], required: true, index: true },
  pillar: { 
    type: String, 
    enum: ['SOFTWARE_DIGITAL', 'IT_INFRASTRUCTURE', 'COMPUTER_SALES', 'SECURITY_CCTV'] 
  },
  description: { type: String },
  iconName: { type: String }, // Lucide icon identifier
  displayOrder: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: true, index: true }
}
```

#### 3. `services` Collection
```typescript
{
  _id: ObjectId,
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  categoryId: { type: ObjectId, ref: 'Category', required: true, index: true },
  shortDescription: { type: String, required: true, maxlength: 250 },
  detailedDescription: { type: String, required: true }, // Markdown or Sanitized Rich HTML
  coverImage: {
    url: { type: String },
    fileId: { type: String }, // ImageKit fileId for clean deletion
    altText: { type: String }
  },
  galleryImages: [{ url: String, fileId: String, altText: String }],
  isFeatured: { type: Boolean, default: false, index: true },
  isPublished: { type: Boolean, default: false, index: true },
  displayOrder: { type: Number, default: 0 }
}
```

#### 4. `projects` Collection
```typescript
{
  _id: ObjectId,
  title: { type: String, required: true }, // e.g., "20-PC Computer Lab LAN Setup"
  slug: { type: String, required: true, unique: true, index: true },
  categoryId: { type: ObjectId, ref: 'Category', required: true, index: true },
  shortDescription: { type: String, required: true, maxlength: 250 },
  detailedDescription: { type: String, required: true },
  featuredImage: {
    url: { type: String, required: true },
    fileId: { type: String, required: true },
    altText: { type: String }
  },
  galleryImages: [{ url: String, fileId: String, altText: String }],
  technologiesUsed: [{ type: String }], // e.g., ["Cat6", "D-Link 24-Port Switch", "Hikvision IP Cameras", "Next.js"]
  projectUrl: { type: String }, // Optional external live link
  completionDate: { type: Date },
  clientLocation: { type: String }, // e.g., "Viramgam, Gujarat"
  isFeatured: { type: Boolean, default: false, index: true },
  isPublished: { type: Boolean, default: false, index: true }
}
```

#### 5. `products` Collection
```typescript
{
  _id: ObjectId,
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  sku: { type: String, required: true, unique: true, index: true }, // e.g., "DTK-LAP-001"
  categoryId: { type: ObjectId, ref: 'Category', required: true, index: true },
  shortDescription: { type: String, required: true, maxlength: 250 },
  detailedDescription: { type: String },
  specifications: [
    {
      key: { type: String, required: true },   // e.g., "Processor", "RAM", "Warranty"
      value: { type: String, required: true }  // e.g., "Intel Core i5 13th Gen", "16GB DDR4", "1 Year"
    }
  ],
  images: [{ url: String, fileId: String, altText: String }],
  sellingPrice: { type: Number, default: null }, // INR; null = "Contact for Price"
  showPricePublicly: { type: Boolean, default: true },
  availabilityStatus: { 
    type: String, 
    enum: ['IN_STOCK', 'AVAILABLE_ON_REQUEST', 'OUT_OF_STOCK', 'DISCONTINUED'], 
    default: 'IN_STOCK',
    index: true
  },
  isFeatured: { type: Boolean, default: false, index: true },
  isPublished: { type: Boolean, default: false, index: true }
}
```
*Availability Presentation Rule (PRD Section 5.6):* When `availabilityStatus` is `OUT_OF_STOCK` or `DISCONTINUED`, the public UI disables the primary purchase CTA and renders a clear status badge (*"Out of Stock"* or *"Discontinued — Enquire for Alternatives"*).

#### 6. `business_settings` Collection (Singleton Document)
```typescript
{
  _id: ObjectId,
  businessName: { type: String, default: "Digitek Solutions" },
  tagline: { type: String },
  aboutUsContent: { type: String }, // Supports Markdown for About Us page (PRD 5.9)
  missionStatement: { type: String },
  phonePrimary: { type: String, required: true },
  whatsappNumber: { type: String, required: true }, // Format: "91XXXXXXXXXX"
  emailPrimary: { type: String },
  address: {
    street: String,
    city: { type: String, default: "Viramgam" },
    state: { type: String, default: "Gujarat" },
    postalCode: { type: String, default: "382150" },
    googleMapsEmbedUrl: String,
    googleMapsLink: String
  },
  businessHours: { type: String }, // e.g., "Mon - Sat: 9:30 AM - 8:00 PM"
  socialLinks: {
    facebook: String,
    instagram: String,
    linkedin: String
  }
}
```

#### 7. `enquiries` Collection (Confirming FR-023)
Storing enquiries directly in MongoDB consumes `< 1 KB` per message, meaning 10,000 customer enquiries require less than `10 MB` of the `512 MB` free tier.
```typescript
{
  _id: ObjectId,
  customerName: { type: String, required: true, maxlength: 100 },
  contactPhone: { type: String, required: true, maxlength: 20 },
  contactEmail: { type: String, maxlength: 100 },
  subjectCategory: { 
    type: String, 
    enum: ['SERVICE_ENQUIRY', 'PRODUCT_ENQUIRY', 'PROJECT_SIMILAR', 'CCTV_SURVEILLANCE', 'GENERAL'],
    required: true 
  },
  referenceItem: {
    itemType: { type: String, enum: ['SERVICE', 'PRODUCT', 'PROJECT', null] },
    itemName: String,
    itemSkuOrSlug: String
  },
  message: { type: String, required: true, maxlength: 1500 },
  status: { type: String, enum: ['NEW', 'CONTACTED', 'CLOSED', 'SPAM'], default: 'NEW', index: true },
  ipHash: { type: String } // SHA-256 hashed IP for rate-limiting
}
```

---

## 3. Integrations and APIs

### 3.1 Public Website API Routes (Hosted on Vercel)
The public website uses **Next.js Server Components** to query MongoDB directly during static/ISR generation, so public `GET` REST endpoints are unnecessary. Only two API routes are exposed on the public deployment:

#### 1. `POST /api/revalidate` (Remote Publishing Webhook)
* **Purpose:** Triggered automatically by the Local Admin app whenever content is published, unpublished, edited, or deleted.
* **Headers:** `Authorization: Bearer <REVALIDATION_SECRET_TOKEN>`
* **Request Payload:**
  ```json
  {
    "tags": ["services", "products", "projects", "settings"],
    "paths": ["/", "/services/cctv-installation"]
  }
  ```
* **Execution:** Validates the 64-character token using `crypto.timingSafeEqual`, invokes `revalidateTag()` and `revalidatePath()`, and returns `{ revalidated: true, timestamp: Date.now() }`.

#### 2. `POST /api/enquiries` (Public Contact Form Endpoint)
* **Purpose:** Receives contact form submissions from website visitors.
* **Validation & Anti-Spam:**
  * Validates payload schema using `Zod`.
  * Includes a hidden Honeypot input (`_gotcha`) and optional **Cloudflare Turnstile** (100% Free CAPTCHA) to block automated bots.
  * Rate-limits submissions by querying `enquiries` in MongoDB: max 3 enquiries per `ipHash` within a 15-minute window.

### 3.2 Local Admin Application APIs (Hosted strictly on `http://127.0.0.1:3001`)
* **Authentication Routes (`/api/auth/*`):** Local credential login verifying `username` and `passwordHash` against the `admins` collection, issuing an `httpOnly` encrypted session cookie.
* **Media Management Routes (`/api/media/upload` & `/api/media/delete`):**
  * Receives multipart image uploads from the local admin interface.
  * Validates file size (`<= 5 MB`) and MIME type (`image/jpeg`, `image/png`, `image/webp`).
  * Uses the official `imagekit` Node.js SDK with `IMAGEKIT_PRIVATE_KEY` (stored strictly on the local PC) to upload the file into structured directories (`/digitek/services`, `/digitek/products`, `/digitek/projects`).
  * When a service, project, or product is deleted in the Local Admin app, it calls `imagekit.deleteFile(fileId)` so orphaned images do not consume the 20 GB free cloud storage.

### 3.3 WhatsApp Click-to-Chat Integration
To maximize local customer conversions in Viramgam and surrounding regions, every Service, Project, and Product detail page dynamically generates a contextual WhatsApp deep link using `whatsappNumber` from `business_settings`:
* **Product Enquiry URL Pattern:**
  `https://wa.me/91XXXXXXXXXX?text=Hello%20Digitek%20Solutions,%20I%20would%20like%20to%20enquire%20about%20Product:%20*Dell%20Latitude%20Laptop*%20(SKU:%20DTK-LAP-001).%20Please%20share%20current%20price%20and%20availability.`
* **Service Enquiry URL Pattern:**
  `https://wa.me/91XXXXXXXXXX?text=Hello%20Digitek%20Solutions,%20I%20am%20interested%20in%20your%20service:%20*CCTV%20Camera%20Installation*.%20Please%20contact%20me.`

---

## 4. Security and Compliance

### 4.1 Database Principle of Least Privilege (Critical for Shared Cloud DB)
Because both the public Vercel app and the local Admin app connect to the same MongoDB Atlas cluster, two distinct database users with strict role separation must be configured:
1. **Public Website DB User (`digitek_public_vercel`):**
   * Configured in MongoDB Atlas Database Access with a **Custom Role**:
     * `read` permission ONLY on `categories`, `services`, `projects`, `products`, and `business_settings`.
     * `readWrite` permission ONLY on `enquiries`.
     * **Zero access** (`none`) to the `admins` collection.
   * *Security Guarantee:* Even if a vulnerability were ever discovered in the public website, an attacker cannot modify products, services, or projects, and cannot read administrator credentials.
2. **Local Admin DB User (`digitek_local_admin`):**
   * Configured with `readWrite` permissions across all collections in `digitek_db`.
   * Stored exclusively in `.env.local` on the local administration machine—never added to Vercel environment variables.

### 4.2 Local Admin Application Isolation
* **Loopback Binding:** The local admin server start script binds strictly to the loopback interface: `next dev -p 3001 -H 127.0.0.1` (or `next start -p 3001 -H 127.0.0.1`). Other devices on the same local Wi-Fi or LAN cannot access the admin interface.
* **Password Security:** Admin passwords hashed using `bcryptjs` with a work factor of `12` salt rounds.
* **Session Security:** 8-hour session expiry with `httpOnly`, `SameSite=Strict` cookies and automatic logout on inactivity.

### 4.3 Public Website Security & Input Sanitization
* **Strict Publication Filter:** Every Mongoose query on the public website enforces `{ isPublished: true }` inside the data-access layer (`lib/queries.ts`). Requesting `/projects/unpublished-slug` immediately invokes Next.js `notFound()` (HTTP 404), preventing draft exposure.
* **XSS & Injection Prevention:**
  * Mongoose schema validation paired with `mongo-sanitize` on all incoming parameters (`slug`, search queries, enquiry inputs) to block NoSQL injection (`$gt`, `$ne` payload attacks).
  * Rich text or Markdown descriptions rendered on public pages are sanitized with `isomorphic-dompurify`.
* **HTTP Security Headers (`next.config.mjs`):**
  * `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  * `X-Frame-Options: DENY`
  * `X-Content-Type-Options: nosniff`
  * `Content-Security-Policy` restricting `img-src` strictly to `'self'`, `data:`, and `https://ik.imagekit.io`.

---

## 5. Infrastructure, Deployment & Backup Strategy

### 5.1 Repository Structure (Monorepo Workspace)
To share database models and TypeScript interfaces cleanly between the Public Website and Local Admin App without code duplication:

```text
digitek-solutions/
├── apps/
│   ├── public-web/          # Deployed to Vercel (Port 3000 in dev)
│   └── local-admin/         # Run ONLY on Local PC (Port 3001)
├── packages/
│   └── database/            # Shared Mongoose Models, Connection Pool, & Zod Schemas
└── package.json             # NPM Workspaces configuration
```
* In Vercel Project Settings, set the **Root Directory** to `apps/public-web`. Vercel completely ignores `apps/local-admin` during builds and deployments.

### 5.2 Cloud Region Selection (Minimizing Latency in Gujarat)
To achieve sub-second load times for visitors in Viramgam and across Gujarat:
* **MongoDB Atlas Region:** AWS `ap-south-1` (Mumbai).
* **Vercel Serverless Function Region:** Set Default Function Region to **`bom1` (Mumbai, India)** in `vercel.json`:
  ```json
  {
    "regions": ["bom1"]
  }
  ```
* **ImageKit.io Storage Region:** Mumbai (`ap-south-1`).

### 5.3 MongoDB Connection Pooling in Serverless
Next.js on Vercel spawns ephemeral serverless functions that can exhaust MongoDB M0's 500-connection limit if not pooled properly. The shared `packages/database/connection.ts` module caches the Mongoose connection instance on the Node.js `global` object (`global.mongoose`) with `maxPoolSize: 10` and `serverSelectionTimeoutMS: 5000`.

### 5.4 Backup & Disaster Recovery Strategy (PRD Section 8.7)
Because MongoDB Atlas M0 (Free Tier) does not include automated point-in-time cloud snapshots:
1. **One-Click Local Database Backup:** A **"Backup Database (JSON/ZIP)"** action in the Local Admin Dashboard (`localhost:3001`) exports all collections (`categories`, `services`, `projects`, `products`, `business_settings`, `enquiries`) into a timestamped local archive (`D:\DigitekBackups\db-backup-YYYY-MM-DD.json`).
2. **Automatic Local Media Mirroring:** Whenever an image is uploaded through the Local Admin app to ImageKit.io, the local admin server simultaneously writes a copy of the original file to a local directory (`D:\DigitekBackups\media\`). This provides a complete offline backup of every photo and database record at zero cloud cost.

---

## 6. Constraints and Assumptions

### 6.1 Free-Tier Technical Constraints & Mitigation Analysis

| Service | Free Tier Hard Limits | Impact on Digitek Solutions | Mitigation Designed in Architecture |
| :--- | :--- | :--- | :--- |
| **Vercel (Hobby Plan)** | • 100 GB Fast Data Transfer/mo<br>• 100,000 Function Invocations/mo<br>• 10s–60s Function Timeout<br>• *Non-commercial personal use policy caveat* | High traffic spikes or bot crawlers could consume function invocations if every page view hits the DB dynamically. | **Aggressive ISR Caching:** Public pages are rendered statically and cached on Vercel's Edge CDN (`revalidate = false`), updating only when `/api/revalidate` is called. Normal page views do not trigger serverless functions or DB reads. *(Note: If commercial terms require migration later, the exact same Next.js app can deploy to Cloudflare Pages or a low-cost VPS with zero code changes).* |
| **MongoDB Atlas (M0 Free)** | • 512 MB Storage<br>• Max 500 concurrent connections<br>• Shared RAM/vCPU<br>• Pauses after 60 days of zero activity | Storing binary/base64 images in the DB would fill 512 MB rapidly. | **Text-Only DB Storage:** Only image URLs and metadata are stored in MongoDB. An average product/project document is `~2 KB`, allowing **200,000+ records** within 512 MB. Global connection caching prevents connection spikes. |
| **ImageKit.io (Free Plan)** | • 20 GB Storage<br>• 20 GB Bandwidth/mo | Uncompressed 8 MB smartphone photos from on-site CCTV/LAN installs would consume storage and bandwidth quickly. | **Client/Server Compression + Custom Image Loader:** Local Admin compresses uploads prior to transfer, and ImageKit URL transformations (`tr=w-1000,q-80,f-auto`) deliver `~80 KB` WebP images instead of `5 MB` JPEGs. Next.js uses a custom ImageKit loader so Vercel's 1,000 source image optimization limit is bypassed. |

### 6.2 Key Operational Assumptions
1. **Single Administrator Operation:** Only one administrator operates the Local Admin application from a trusted desktop or laptop computer in the office.
2. **Internet Connectivity Required for Publishing:** While the Local Admin UI runs locally on `127.0.0.1:3001`, an active internet connection is required during content management to communicate with MongoDB Atlas, upload media to ImageKit.io, and trigger the Vercel revalidation webhook.
3. **Catalogue Pricing Flexibility:** Many IT hardware products (custom desktop builds, fluctuating RAM/SSD pricing, tailored CCTV packages) do not have fixed daily retail prices. The schema makes `sellingPrice` optional; when left null or toggled off (`showPricePublicly: false`), the UI displays *"Contact for Best Price"* alongside a direct WhatsApp enquiry button.
4. **No Online Financial Transactions:** In accordance with PRD Section 10.2, no PCI-DSS compliance, GST billing calculations, shopping cart state, or payment gateway webhooks (Razorpay/Stripe) are included in Initial Release v1.0.