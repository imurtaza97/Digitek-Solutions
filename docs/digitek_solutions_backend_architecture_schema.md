# Backend Architecture & Database Schema Document

## Digitek Solutions — Public Website & Local Administration System

**Version:** 1.0

**Status:** Finalized Backend Specification (Aligned with PRD v0.2, TRD v1.0, & UI/UX Design System)

**Tech Stack:** Next.js 15 (App Router / Server Actions), MongoDB Atlas (M0 Free Tier), Mongoose ODM, Vercel Serverless, ImageKit.io CDN

---

## 1. System Overview

The Digitek Solutions system architecture is engineered as a decoupled, hybrid-sync monorepo maintaining strict boundaries between the **Public Website** (hosted on Vercel) and the **Local Administration Application** (running exclusively on `localhost:3001`). 

### 1.1 Core Architectural Principles
* **Single Source of Truth:** Both applications share a single cloud-hosted MongoDB Atlas M0 cluster, utilizing distinct database access roles (Principle of Least Privilege).
* **Serverless & Edge Optimization:** Public routes leverage Incremental Static Regeneration (ISR) and Server Components to minimize serverless function invocations and stay well within Vercel's free tier limits.
* **Instant Revalidation:** Local administrative changes trigger an authenticated webhook (`/api/revalidate`) that purges Vercel's edge cache in milliseconds.

---

## 2. Databases & Storage Configuration

### 2.1 Primary Database: MongoDB Atlas (M0 Free Tier)
* **Cluster Tier:** M0 Sandbox (Shared RAM/vCPU, 512 MB Storage).
* **Region:** AWS `ap-south-1` (Mumbai, India) to ensure lowest latency for Viramgam and Gujarat visitors.
* **Connection Pooling Strategy:** Implemented via a global singleton caching wrapper (`packages/database/connection.ts`) with `maxPoolSize: 10` and `serverSelectionTimeoutMS: 5000` to prevent exhausting MongoDB's 500 concurrent connection limit under serverless load spikes.

### 2.2 Media Storage: ImageKit.io (Free Tier)
* **Storage Allocation:** 20 GB free storage / 20 GB bandwidth per month.
* **Region:** Mumbai edge nodes.
* **Integration Rule:** Binary files are uploaded directly from the Local Admin app via ImageKit's Node SDK. Only lightweight reference strings (`url`, `fileId`, `altText`) are stored in MongoDB documents.

---

## 3. Data Models & Mongoose Schemas

All schemas enforce `{ timestamps: true }` (`createdAt`, `updatedAt`) and include proper index definitions for high query performance.

### 3.1 `admins` Collection (Local Admin App Only)
```typescript
{
  _id: ObjectId,
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true }, // bcryptjs (cost factor 12)
  status: { type: String, enum: ['ACTIVE', 'DISABLED'], default: 'ACTIVE' },
  lastLoginAt: { type: Date }
}
```

### 3.2 `categories` Collection (Unified Discriminator Model)
```typescript
{
  _id: ObjectId,
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, index: true, lowercase: true },
  type: { type: String, enum: ['SERVICE', 'PROJECT', 'PRODUCT'], required: true, index: true },
  pillar: { 
    type: String, 
    enum: ['SOFTWARE_DIGITAL', 'IT_INFRASTRUCTURE', 'COMPUTER_SALES', 'SECURITY_CCTV'],
    required: true,
    index: true 
  },
  description: { type: String, maxlength: 300 },
  iconName: { type: String }, // Lucide icon identifier
  displayOrder: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: true, index: true }
}
```

### 3.3 `services` Collection
```typescript
{
  _id: ObjectId,
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, index: true },
  categoryId: { type: ObjectId, ref: 'Category', required: true, index: true },
  shortDescription: { type: String, required: true, maxlength: 250 },
  detailedDescription: { type: String, required: true }, // Markdown / Sanitized HTML
  coverImage: {
    url: { type: String, required: true },
    fileId: { type: String, required: true },
    altText: { type: String }
  },
  galleryImages: [{ url: String, fileId: String, altText: String }],
  isFeatured: { type: Boolean, default: false, index: true },
  isPublished: { type: Boolean, default: false, index: true },
  displayOrder: { type: Number, default: 0 }
}
```

### 3.4 `projects` Collection
```typescript
{
  _id: ObjectId,
  title: { type: String, required: true, trim: true },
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
  technologiesUsed: [{ type: String }], // e.g., ["Cat6", "Hikvision NVR", "Next.js"]
  projectUrl: { type: String },
  completionDate: { type: Date },
  clientLocation: { type: String, default: "Viramgam, Gujarat" },
  isFeatured: { type: Boolean, default: false, index: true },
  isPublished: { type: Boolean, default: false, index: true }
}
```

### 3.5 `products` Collection
```typescript
{
  _id: ObjectId,
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, index: true },
  sku: { type: String, required: true, unique: true, index: true, uppercase: true },
  categoryId: { type: ObjectId, ref: 'Category', required: true, index: true },
  shortDescription: { type: String, required: true, maxlength: 250 },
  detailedDescription: { type: String },
  specifications: [
    {
      key: { type: String, required: true },
      value: { type: String, required: true }
    }
  ],
  images: [{ url: String, fileId: String, altText: String }],
  sellingPrice: { type: Number, default: null }, // INR; null triggers "Contact for Price"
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

### 3.6 `business_settings` Collection (Singleton Document)
```typescript
{
  _id: ObjectId,
  businessName: { type: String, default: "Digitek Solutions" },
  tagline: { type: String },
  aboutUsContent: { type: String },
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
  businessHours: { type: String },
  socialLinks: { facebook: String, instagram: String, linkedin: String }
}
```

### 3.7 `enquiries` Collection
```typescript
{
  _id: ObjectId,
  customerName: { type: String, required: true, maxlength: 100, trim: true },
  contactPhone: { type: String, required: true, maxlength: 20, trim: true },
  contactEmail: { type: String, maxlength: 100, lowercase: true, trim: true },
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
  ipHash: { type: String } // SHA-256 hashed IP for anti-spam rate limiting
}
```

---

## 4. API Endpoints & Routes Specification

### 4.1 Public Website API Routes (Vercel)
* **`POST /api/revalidate`**
  * *Purpose:* Purges Vercel cache tags on-demand when admin updates content.
  * *Headers:* `Authorization: Bearer <REVALIDATION_SECRET_TOKEN>`
  * *Body:* `{ tags: ["services" | "products" | "projects" | "settings"] }`
* **`POST /api/enquiries`**
  * *Purpose:* Receives customer contact submissions from the public website.
  * *Body:* `{ customerName, contactPhone, contactEmail, subjectCategory, referenceItem, message, _gotcha (honeypot) }`
  * *Rate Limit:* Max 3 submissions per IP hash per 15 minutes.

### 4.2 Local Administration API Routes (`localhost:3001`)
* **`POST /api/auth/login`** — Verifies admin credentials and issues an encrypted `httpOnly` session cookie.
* **`POST /api/auth/logout`** — Clears the administrative session cookie.
* **`POST /api/media/upload`** — Accepts multipart form data, uploads image to ImageKit.io, and returns `{ url, fileId }`.
* **`DELETE /api/media/delete`** — Deletes an asset from ImageKit.io using its `fileId`.
* **`CRUD /api/admin/[resource]`** — Protected REST endpoints for managing `services`, `projects`, `products`, `categories`, and `settings`. Automatically triggers `/api/revalidate` on successful mutations.

---

## 5. Authentication and Authorization

### 5.1 Local Admin Authentication
* **Mechanism:** Cookie-based session authentication using `iron-session` or NextAuth credentials provider.
* **Password Hashing:** `bcryptjs` with a work factor of 12.
* **Access Enforcement:** Middleware in `apps/local-admin` intercepts all routes under `/dashboard/*`, redirecting unauthenticated requests to `/login`.

### 5.2 Database Principle of Least Privilege
To prevent cross-app exposure on the shared MongoDB cluster:
1. **Public Vercel App User (`digitek_public_vercel`):** Granted `read` access on `categories`, `services`, `projects`, `products`, and `business_settings`, and `readWrite` access strictly on `enquiries`. **Zero access** to `admins`.
2. **Local Admin App User (`digitek_local_admin`):** Granted full `readWrite` access across all collections, stored securely in local `.env.local` variables only.

---

## 6. Infrastructure & Deployment Architecture

```text
[ Vercel Hobby Tier ]                         [ Local Office PC ]
Public Website (Next.js 15)                  Local Admin App (Next.js 15)
  - Region: bom1 (Mumbai)                      - Bound to 127.0.0.1:3001
  - Static ISR / Edge Caching                  - Direct DB & ImageKit CRUD
           │                                            │
           └──────────────────┬─────────────────────────┘
                              ▼
                 [ MongoDB Atlas M0 (ap-south-1) ]
                  Shared Cloud Database Cluster
```

* **Vercel Settings:** Root directory configured to `apps/public-web`. The admin app is completely excluded from the cloud build output.
* **Disaster Recovery:** A one-click backup utility inside the Local Admin dashboard exports all MongoDB collections into local JSON archives (`D:\DigitekBackups\`), paired with automatic local media mirroring for zero-cost offline redundancy.

---

## 7. Scalability and Monitoring

* **Caching & ISR:** By serving pages statically via Incremental Static Regeneration, visitor traffic scales effortlessly without hitting MongoDB connection limits or incurring serverless function timeouts.
* **Image Optimization:** Next.js `<Image>` combined with ImageKit dynamic URLs (`?tr=w-800,f-auto,q-80`) ensures lightweight image payloads (< 100 KB per asset).
* **Error Logging:** Console structured logging on Vercel captures runtime exceptions, while MongoDB Atlas built-in metrics monitor query performance and storage capacity against the 512 MB free tier threshold.