# Digitek Solutions — Technical Architecture & Monorepo

Enterprise-grade IT infrastructure, hardware sales, and security surveillance system for **Digitek Solutions** (Viramgam, Gujarat, India).

Built as a decoupled monorepo maintaining a strict boundary between the **Public Website** (hosted on Vercel) and the **Local Administration Application** (running exclusively on the administrator's local machine at `http://127.0.0.1:3001`).

---

## 1. Architecture Overview

```text
                                Digitek Solutions Monorepo
               ┌───────────────────────────┴───────────────────────────┐
               ▼                                                       ▼
      packages/database                                         packages/shared
  (Mongoose Connection Singleton,                           (Zod Schemas, TypeScript
   Models: Category, Service, Project,                       Interfaces, Pillar Enums,
   Product, Settings, Enquiry, Admin)                        WhatsApp link generators)
               │                                                       │
       ┌───────┴───────────────────────────────────────────────────────┴───────┐
       ▼                                                                       ▼
  apps/public-web (Port 3000 / Vercel)                    apps/local-admin (Port 3001 / Localhost)
  - Minimalist Monochrome Design System                   - Secure Local Session Auth (iron-session)
  - Hero & 4 Core Business Pillars Showcase               - KPI Dashboard (Enquiries, Catalog counts)
  - Services & CCTV Solutions with Dynamic Specs          - Full CRUD: Categories, Services, Projects,
  - Filterable Product Catalogue & Lightbox Portfolio       Products, and Business Profile
  - Contact Form (/api/enquiries with rate-limiting)      - Enquiry Inbox & Lead Status Tracker
  - Instant WhatsApp Deep-Links (wa.me)                   - ImageKit.io Media Uploader & JSON Backup
  - On-Demand Cache Revalidation (/api/revalidate)        - Remote Cache Revalidation Trigger
```

---

## 2. Directory Structure

```
.
├── apps/
│   ├── public-web/         # Next.js 15 App Router Public Website (Port 3000)
│   └── local-admin/        # Next.js 15 App Router Local Admin Portal (Port 3001)
├── packages/
│   ├── database/           # Mongoose models, connection pool, and Atlas seed script
│   └── shared/             # TypeScript interfaces, Zod schemas, WhatsApp link helpers
├── docs/                   # PRD v0.2, TRD v1.0, UI/UX Design System, Backend Architecture
├── package.json            # Root workspace config (npm workspaces)
└── .env                    # Shared MongoDB Atlas credentials and secrets
```

---

## 3. Quick Start & Local Development

### Prerequisites
- Node.js v18.18+ or v20+ / v22+
- npm v9+

### Installation
From the root workspace directory:
```bash
# 1. Install all monorepo dependencies
npm install

# 2. Compile shared TypeScript packages
npm run build:packages

# 3. Seed/Initialize First Admin from .env (and clean any dummy sample data)
npm run seed
```

### Running the Applications

#### Run Public Website (Port 3000)
```bash
npm run dev
# Opens http://localhost:3000
```

#### Run Local Administration App (Port 3001)
```bash
npm run admin
# Opens http://localhost:3001
```

#### Run Both Concurrently
```bash
npm run dev:all
```

---

## 4. Admin Credentials & First-Run Seeding

The first administrator account is seeded **automatically on the first run only** from your `.env` configuration:

- **Full Name:** Set via `ADMIN_FULL_NAME` in `.env` (default: `System Administrator`)
- **Username:** Set via `ADMIN_USERNAME` in `.env` (default: `admin`)
- **Email:** Set via `ADMIN_EMAIL` in `.env` (default: `admin@digiteksolutions.in`)
- **Password:** Set via `ADMIN_PASSWORD` in `.env` (default: `Admin@Digitek2026`)

When the application boots or receives its first request, it detects if an admin exists:
- **First run (0 admins in database):** Automatically seeds the first admin account and baseline business settings from `.env`.
- **Subsequent runs:** Immediately skips seeding to ensure existing administrative credentials and passwords are never altered or overwritten.
- **Manual seeding:** You can also run `npm run seed` at any time; it will safely skip if an admin already exists (pass `-- --force` if you ever explicitly need to reset credentials).

## 5. Environment Variables Template

Create `.env` at the root (or copy `.env.example`):

```bash
# MongoDB Atlas Connection
MONGODB_URI="mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/digitek_solutions?retryWrites=true&w=majority"
MONGODB_DB_NAME="digitek_solutions"

# Cache Revalidation Secret (64-character random hex or custom key)
REVALIDATION_SECRET_TOKEN="local_revalidation_secret_key_123"

# ImageKit.io Configuration (Mumbai Edge)
IMAGEKIT_PUBLIC_KEY="public_xxxxxx"
IMAGEKIT_PRIVATE_KEY="private_xxxxxx"
IMAGEKIT_URL_ENDPOINT="https://ik.imagekit.io/your_id"

# Local Admin Session Secret
SESSION_SECRET="complex_password_at_least_32_characters_long_for_digitek_solutions_viramgam"

# Application URLs
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_ADMIN_URL="http://localhost:3001"

# First Administrator Configuration (First Run)
ADMIN_FULL_NAME="System Administrator"
ADMIN_USERNAME="admin"
ADMIN_EMAIL="admin@digiteksolutions.in"
ADMIN_PASSWORD="Admin@Digitek2026"
```

---

## 6. End-to-End Workflows & Verification

### A. Enquiry Flow
1. Visitors submit their name, phone, subject, and message on `/contact` or any service/product detail page.
2. Honeypot anti-spam (`_gotcha`) discards bot submissions silently.
3. Valid submissions are persisted to MongoDB Atlas and hashed with client IP for rate limiting.
4. The enquiry instantly appears in the Local Admin Inbox (`http://localhost:3001/dashboard/enquiries`) with a single-click **WhatsApp Reply** trigger.

### B. Instant Cache Revalidation (ISR)
1. Administrator creates, edits, or toggles publication on a Service, Product, Project, or Store Setting in `apps/local-admin`.
2. The local admin backend sends an authenticated `POST` request to `http://localhost:3000/api/revalidate` with `REVALIDATION_SECRET_TOKEN`.
3. Vercel / Next.js purges edge cache tags and paths in milliseconds, delivering updated content instantly to public visitors without a full rebuild.

### C. One-Click Disaster Recovery Backup
1. In the Admin sidebar, navigate to **Backup DB** (`/dashboard/backup`).
2. Click **Download Complete Backup (.json)**.
3. The server dumps all 6 MongoDB collections into a timestamped JSON file (`digitek_backup_YYYY-MM-DD.json`) for zero-cost offline redundancy.

---

## 7. Deployment Instructions

### Deploying the Public Website to Vercel
1. In your Vercel Dashboard, import this repository.
2. Set **Root Directory** to `apps/public-web`.
3. Set **Framework Preset** to Next.js.
4. Add the following Environment Variables in Vercel:
   - `MONGODB_URI`
   - `MONGODB_DB_NAME`
   - `REVALIDATION_SECRET_TOKEN`
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://digiteksolutions.in`)
5. Deploy. The public website will build statically with ISR on-demand updates.

### Running the Local Admin Application
The Local Admin app is **never deployed to the public cloud**. It runs strictly on the office PC:
```bash
npm run admin
```
Only accessible on `http://127.0.0.1:3001`.
