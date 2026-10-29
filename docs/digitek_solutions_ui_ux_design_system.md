# UI/UX Design System & Specification Document
## Digitek Solutions — Public Website & Local Administration Application

**Version:** 1.0  
**Status:** Design System Specification (Aligned with PRD v0.2 & TRD v1.0)  
**Visual Theme:** Minimalist Monochrome (Black, White, and Grayscale with High-Contrast Accents)  
**Typography & Layout Framework:** Tailwind CSS v4 (Mobile-First)

---

## 1. Design Philosophy & Brand Aesthetic

### 1.1 Brand Identity & Visual Tone
Digitek Solutions provides professional IT services, computer hardware sales, and security/CCTV surveillance. The brand identity is grounded in **trust, precision, reliability, and technical competence**. 
* **Monochrome Foundation:** In alignment with your logo (strictly black, white, and gray on a clean white background), the interface uses high-contrast neutral tones to create a sharp, professional, clutter-free look. 
* **Purposeful Contrast:** Pure black (`#000000` or `#09090b`) is used for primary headings, high-priority CTAs, and structural borders. Crisp white (`#ffffff`) serves as the canvas background. Grayscale shades (`#f4f4f5`, `#e4e4e7`, `#71717a`, `#27272a`) define cards, hovered states, subtle dividers, and secondary helper text.
* **Conversion Focus:** Because the primary business goal is lead generation and WhatsApp enquiries rather than an e-commerce checkout, the layout emphasizes whitespace, clear scannability, and frictionless contact triggers (*"Enquire on WhatsApp"* or *"Call Now"*).

---

## 2. Color Palette System

All color tokens are mapped to Tailwind CSS configuration variables to maintain absolute consistency across the public website and local admin application.

### 2.1 Neutral Scale (Grayscale Palette)
| Token Name | Hex Code | Tailwind Equivalent | Primary UI Usage |
| :--- | :--- | :--- | :--- |
| **Canvas / Background** | `#FFFFFF` | `bg-white` | Main page background, modal containers. |
| **Surface / Card BG** | `#FAFAFA` | `bg-zinc-50` | Product cards, service grid items, table rows. |
| **Surface Subdued** | `#F4F4F5` | `bg-zinc-100` | Input backgrounds, search bars, badges, hover states. |
| **Border / Divider** | `#E4E4E7` | `border-zinc-200` | Card borders, table dividers, structural lines. |
| **Text Secondary** | `#71717A` | `text-zinc-500` | Descriptions, timestamps, metadata, breadcrumbs. |
| **Text Primary** | `#09090B` | `text-zinc-950` | Headings, primary body text, active navigation labels. |
| **Element Dark (Solid)** | `#18181B` | `bg-zinc-900` | Primary buttons, navbar backgrounds, header text. |

### 2.2 Functional & Status Accents
* **In Stock / Success:** `#16A34A` (Tailwind `green-600`) — Badge background `#DCFCE7` (`green-100`).
* **Available on Request:** `#D97706` (Tailwind `amber-600`) — Badge background `#FEF3C7` (`amber-100`).
* **Out of Stock / Discontinued:** `#DC2626` (Tailwind `red-600`) — Badge background `#FEE2E2` (`red-100`).
* **WhatsApp Brand Accent (For CTAs):** `#25D366` (Used exclusively on WhatsApp deep-link buttons to instantly signal familiar chat action).

---

## 3. Typography Scale

The typography system uses **Inter** (or **Geist Sans**), loaded via Next.js `next/font/google`, ensuring fast rendering and crystal-clear legibility across high-DPI mobile screens and desktop monitors.

### 3.1 Type Hierarchy Table
| Element | Font Size (Desktop / Mobile) | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | `48px` / `36px` (`text-5xl` / `text-4xl`) | Bold (`700`) | `1.1` | `-0.02em` |
| **H1 (Page Title)** | `36px` / `28px` (`text-4xl` / `text-3xl`) | SemiBold (`600`) | `1.2` | `-0.01em` |
| **H2 (Section Header)** | `28px` / `22px` (`text-3xl` / `text-2xl`) | SemiBold (`600`) | `1.3` | `normal` |
| **H3 (Card Title)** | `20px` / `18px` (`text-xl` / `text-lg`) | Medium (`500`) | `1.4` | `normal` |
| **Body Lead / Subtext**| `16px` / `15px` (`text-base` / `text-sm`) | Normal (`400`) | `1.6` | `normal` |
| **Caption / Badge** | `13px` / `12px` (`text-xs`) | Medium (`500`) | `1.5` | `+0.01em` |

---

## 4. Core UI Components Specification

### 4.1 Buttons & Interactive Elements
* **Primary Button (Solid Dark):**
  * *Styles:* `bg-zinc-900 text-white rounded-lg px-5 py-2.5 font-medium hover:bg-zinc-800 active:scale-[0.98] transition-all shadow-sm`
  * *Usage:* Main Call to Action (*"Explore Services"*, *"Submit Enquiry"*).
* **Secondary Button (Outline Monochrome):**
  * *Styles:* `border border-zinc-300 text-zinc-900 bg-white rounded-lg px-5 py-2.5 font-medium hover:bg-zinc-50 transition-all`
  * *Usage:* Secondary actions (*"View Details"*, *"Clear Filters"*).
* **WhatsApp CTA Button:**
  * *Styles:* `bg-[#25D366] text-white rounded-lg px-4 py-2.5 font-medium hover:bg-[#20ba5a] flex items-center gap-2 transition-all`
  * *Usage:* Instant product and service enquiry trigger.

### 4.2 Product & Service Cards
* **Container:** `bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-zinc-400 transition-all shadow-2xs`
* **Image Frame:** Fixed aspect ratio (`4:3` or `1:1`), using Next.js `<Image>` loading from `ik.imagekit.io` with a grayscale subtle background placeholder during loading.
* **Content Padding:** `p-5` containing Category badge (uppercase, `text-xs text-zinc-500 font-semibold tracking-wider`), Item Title (`font-semibold text-zinc-900 mt-1`), Short Description (`text-sm text-zinc-600 line-clamp-2 mt-2`), and Footer Actions (Price / Availability badge + Enquiry button).

### 4.3 Form Inputs & Controls
* **Text Input / Textarea:**
  * *Styles:* `w-full bg-white border border-zinc-300 rounded-lg px-4 py-2.5 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent text-sm`
* **Dropdown / Category Filter Pills:**
  * *Active Pill:* `bg-zinc-900 text-white px-4 py-1.5 rounded-full text-sm font-medium`
  * *Inactive Pill:* `bg-zinc-100 text-zinc-700 hover:bg-zinc-200 px-4 py-1.5 rounded-full text-sm font-medium transition-all`

---

## 5. User Flows

### 5.1 Public Visitor Navigation & Enquiry Flow
```
[Visitor Lands on Homepage]
       │
       ├─► Browses 4 Core Pillars (Software, IT Infrastructure, Sales, CCTV)
       │         │
       │         ├─► Clicks Service / Project / Product Category
       │         │         │
       │         │         └─► Views Filtered List (e.g., Laptops or CCTV Cameras)
       │         │                   │
       │         │                   └─► Clicks Item to Open Detail Page
       │         │                             │
       │         │                             ├─► Option A: Clicks "Enquire via WhatsApp" (Pre-filled message)
       │         │                             └─► Option B: Fills Contact Form at Bottom of Page
       │         │                                       │
       │         │                                       ▼
       │         │                           [Enquiry Stored in MongoDB] ──► [Success Notification]
       │         │
       └─► Clicks "Contact Us" or Footer Map / Phone Details
```

### 5.2 Administrator Local Content Publishing Flow
```
[Admin Opens Local App at localhost:3001]
       │
       ├─► Enters Username & Password (Authenticated via Secure Session Cookie)
       │         │
       │         ▼
       ├─► Dashboard View: Shows Total Services, Products, Projects & Unread Enquiries
       │         │
       │         ├─► Creates/Updates Item (e.g., Adds New Laptop Model + Specs)
       │         │         │
       │         │         ├─► Uploads Image ──► Uploads directly to ImageKit.io (Media CDN)
       │         │         │
       │         │         └─► Saves to MongoDB Atlas (M0 Cluster)
       │         │
       └─► Clicks "Publish" ──► Triggers POST /api/revalidate on Vercel Public Site
                                        │
                                        ▼
                         [Vercel Purges ISR Cache & Updates Public Page Instantly]
```

---

## 6. Responsive Layouts & Breakpoint Strategy

The website is designed with a **Mobile-First** approach using Tailwind CSS standard breakpoints:
* **Mobile (`sm:` / `< 640px`):** Single-column vertical stacking, hamburger menu drawer, full-width buttons, and sticky bottom WhatsApp action bar on detail pages.
* **Tablet (`md:` / `768px` to `1024px`):** 2-column grids for products and services, condensed navigation bar, and side-by-side contact layouts.
* **Desktop (`lg:` / `xl:` / `1024px+`):** 3 to 4-column immersive grid layouts for product catalogues and portfolios, spacious whitespace margins (`max-w-7xl mx-auto px-6`), and persistent desktop headers.

---

## 7. Accessibility & Compliance (WCAG 2.1 AA Target)
* **Contrast Ratios:** All text elements (`#09090B` on `#FFFFFF` or `#71717A` on `#FFFFFF`) exceed the WCAG AA minimum contrast ratio of `4.5:1` for normal text and `3:1` for large text.
* **Keyboard Navigation:** All interactive cards, links, and form inputs support visible focus rings (`focus:ring-2 focus:ring-zinc-900`) and standard tab indexing.
* **Image Alternatives:** Every dynamic image uploaded via the local admin app requires an `altText` field to support screen readers.