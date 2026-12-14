# Architecture & Phase 0 Discovery — VEGAN FOOD FAIR 2027

## 1. Architecture Overview

The platform is built as a modular full-stack web application using **Next.js (App Router)** deployed on **Vercel**, backed by **Supabase (PostgreSQL, Auth, Storage, Row Level Security)**.

```mermaid
flowchart LR
  User["Public Visitors / Exhibitors / Runners / Buffet Buyers"] -->|HTTPS| NextPublic["Next.js App Router (Public SSR/RSC)"]
  Staff["Admin / Content Editor / Payment Manager / Check-in Staff"] -->|HTTPS + Supabase Auth| NextAdmin["Next.js Admin & Check-in (/admin)"]
  NextPublic -->|Server Actions / API Routes + Zod| SupabaseDB["Supabase PostgreSQL + RLS"]
  NextAdmin -->|Server Actions / API Routes + RBAC| SupabaseDB
  NextAdmin -->|ExcelJS| Excel["Excel Exports (.xlsx)"]
  NextAdmin -->|Signed URLs| SupabaseStorage["Supabase Storage (media_assets)"]
  PaymentGW["Payment Provider (Pluggable Abstraction / Manual Bank Transfer)"] -->|Verified Callback / Admin Verify| NextAdmin
```

### Key Architectural Decisions
- **Server-First Rendering**: Public landing, activities, schedule, news, and gallery pages use React Server Components (RSC) for fast initial load, SEO, and minimal client JS.
- **Strict Validation & Zero-Trust Client**: Every form and API endpoint validates payloads with **Zod**. Monetary totals, ticket statuses, and permissions are enforced exclusively on the server.
- **Pluggable Payment Abstraction**: `src/lib/payments/` defines a provider-agnostic interface (`PaymentProvider`) supporting manual bank-transfer verification at launch and seamless future gateway integration (VietQR/VNPay/MoMo/PayOS) without schema rewrites.
- **Transactional Ticketing & Check-in**: Critical state transitions (`buffet_orders` → `buffet_tickets` issuance, and `buffet_tickets` → `checked_in`) execute inside PostgreSQL transactions / RPCs to prevent race conditions and duplicate check-ins.

---

## 2. Project Folder Structure

```text
src/
├── app/
│   ├── (public)/
│   │   ├── page.tsx                 # Landing page (16 sections)
│   │   ├── activities/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── schedule/page.tsx
│   │   ├── exhibitors/page.tsx
│   │   ├── register/
│   │   │   ├── exhibitor/page.tsx
│   │   │   ├── buffet/page.tsx
│   │   │   └── run/page.tsx
│   │   ├── news/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy/page.tsx
│   │   └── terms/page.tsx
│   ├── admin/
│   │   ├── layout.tsx               # Protected server-side auth + RBAC shell
│   │   ├── page.tsx                 # Dashboard metrics & recent activity
│   │   ├── login/page.tsx
│   │   ├── exhibitors/page.tsx
│   │   ├── buffet/
│   │   │   ├── orders/page.tsx
│   │   │   └── tickets/page.tsx
│   │   ├── runners/page.tsx
│   │   ├── check-in/page.tsx        # Mobile-optimized QR scanner & lookup
│   │   ├── schedule/page.tsx
│   │   ├── content/page.tsx
│   │   ├── media/page.tsx
│   │   ├── partners/page.tsx
│   │   ├── settings/page.tsx
│   │   └── users/page.tsx
│   ├── api/
│   │   ├── health/route.ts
│   │   ├── register/
│   │   │   ├── exhibitor/route.ts
│   │   │   ├── buffet/route.ts
│   │   │   └── run/route.ts
│   │   ├── payments/webhook/route.ts
│   │   ├── checkin/verify/route.ts
│   │   └── admin/export/route.ts
│   ├── layout.tsx
│   ├── globals.css
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/                      # Header, Footer, Container, Section
│   ├── navigation/                  # StickyNav, MobileDrawer, AdminSidebar
│   ├── hero/                        # CinematicHero, CountdownTimer (Asia/Ho_Chi_Minh)
│   ├── sections/                    # 16 Landing sections
│   ├── forms/                       # ExhibitorForm, BuffetOrderForm, RunnerForm
│   ├── ui/                          # Design system primitives (Button, Badge, Card, Modal)
│   ├── dashboard/                   # MetricCards, DataTable, StatusBadge
│   ├── ticketing/                   # TicketCard, QRDisplay
│   └── checkin/                     # QRCameraScanner, ManualLookup, ScanResultBanner
├── features/
│   ├── exhibitors/
│   ├── buffet/
│   ├── runners/
│   ├── schedule/
│   ├── content/
│   └── authentication/
├── lib/
│   ├── supabase/                    # client.ts, server.ts, middleware.ts
│   ├── validation/                  # Zod schemas for all forms & admin actions
│   ├── permissions/                 # RBAC matrix & server guards
│   ├── payments/                    # PaymentProvider interface & manual bank adapter
│   ├── qr/                          # Signed QR token generation & verification
│   ├── export/                      # ExcelJS workbook builders
│   └── utils/                       # Formatting (VND, dates in Asia/Ho_Chi_Minh)
├── hooks/
├── types/
└── config/
    ├── site.ts
    └── theme.ts
supabase/
├── migrations/
└── seed.sql
tests/
├── unit/
├── integration/
└── e2e/
```

---

## 3. Website Sitemaps

### 3.1 Public Sitemap
| Route | Purpose | Key Features |
| :--- | :--- | :--- |
| `/` | Main Landing Page | 16 editorial sections: Header, Cinematic Hero + Countdown, Stats, Story, 5 Activities, 40-Dish Buffet Highlight, 3-Day Interactive Schedule, Lộc Lọc Mascot, Exhibitors Showcase, Partners, News, Gallery, Map, Contact, Final CTA, Footer |
| `/activities` | All 5 Featured Activities | Overview grid + tentative status badges |
| `/activities/[slug]` | Activity Detail | Full story, schedule slot, location, related registration CTA |
| `/schedule` | 3-Day Event Schedule | Interactive date tabs (31/12/2026, 01/01/2027, 02/01/2027), tentative markers |
| `/exhibitors` | Exhibitors Directory | Filterable list of confirmed booths & green products |
| `/register/exhibitor` | Exhibitor Registration | Business info, booth count, category, privacy consent |
| `/register/buffet` | Buffet Ticket Ordering | Ticket selection (when pricing confirmed), server-calculated total, payment instructions / QR |
| `/register/run` | Green Run Registration | Runner info, distance, shirt size, emergency contact, minor consent (gated by admin toggle) |
| `/news` & `/news/[slug]` | News & Updates | Event announcements, press releases |
| `/gallery` | Photo Gallery | Responsive editorial grid + Lightbox (real photos only) |
| `/contact` | Contact & Venue | Hotline, email, Fanpage, Google Maps embed |
| `/privacy` & `/terms` | Legal & Data Notice | Data collection purpose, retention, race/event terms |

### 3.2 Admin Sitemap (`/admin/*`, Server-Side Auth Protected)
| Route | Purpose | Allowed Roles |
| :--- | :--- | :--- |
| `/admin` | Overview Dashboard | All staff roles (scoped metrics) |
| `/admin/exhibitors` | Exhibitor Applications | `admin`, `registration_manager` |
| `/admin/buffet/orders` | Buffet Orders & Payment Verification | `admin`, `payment_manager` |
| `/admin/buffet/tickets` | Issued E-Tickets & Status | `admin`, `payment_manager`, `checkin_staff` (read) |
| `/admin/runners` | Runner Registrations & Export | `admin`, `registration_manager` |
| `/admin/check-in` | Mobile QR Scanner & Manual Lookup | `admin`, `checkin_staff` |
| `/admin/schedule` | 3-Day Schedule Editor | `admin`, `content_editor` |
| `/admin/content` | Intro, Activities, News CMS | `admin`, `content_editor` |
| `/admin/media` | Media Library & Gallery Manager | `admin`, `content_editor` |
| `/admin/partners` | Sponsors & Partners Manager | `admin`, `content_editor` |
| `/admin/settings` | Event Dates, Pricing, Toggles, Payment Config | `admin` |
| `/admin/users` | Staff Accounts & Role Assignment | `admin` |

---

## 4. Role & Permission Matrix

| Capability | `admin` | `content_editor` | `registration_manager` | `payment_manager` | `checkin_staff` |
| :--- | :---: | :---: | :---: | :---: | :---: |
| View Dashboard | Full | Content stats | Reg stats | Finance stats | Check-in stats |
| Manage Content / Schedule / Media / Partners | Yes | Yes | No | No | No |
| Manage Exhibitors & Runners + Excel Export | Yes | No | Yes | No | No |
| View Buffet Orders & Verify Manual Payments | Yes | No | No | Yes | No |
| Issue / Cancel / Refund Buffet Tickets | Yes | No | No | Yes | No |
| Scan QR & Perform Ticket Check-in | Yes | No | No | No | Yes |
| Edit Event Settings / Pricing / Toggles | Yes | No | No | No | No |
| Manage Users & Assign Roles | Yes | No | No | No | No |
| View Audit Logs | Yes | No | No | No | No |

---

## 5. Business Workflow Diagrams

### 5.1 Exhibitor Registration Workflow
```mermaid
stateDiagram-v2
  [*] --> submitted : Public Form Submit
  submitted --> under_review : Admin Reviews
  under_review --> need_info : Request Clarification
  need_info --> under_review : Applicant Updates
  under_review --> approved : Approved (Sync to Directory)
  under_review --> rejected : Rejected
```

### 5.2 Buffet Ticketing & Payment Workflow
```mermaid
sequenceDiagram
  actor Buyer
  participant Web as Next.js Server
  participant DB as PostgreSQL (Supabase)
  participant Admin as Payment Manager

  Buyer->>Web: Submit Order (quantities, contact)
  Web->>DB: Fetch active ticket_types & prices
  Web->>Web: Calculate total_vnd on server
  Web->>DB: Create buffet_order (pending_payment) + order_items
  Web-->>Buyer: Return Order Ref + Payment Instructions
  alt Payment Gateway Configured
    PaymentGW->>Web: Signed Webhook Callback
    Web->>DB: Verify signature & idempotency -> Mark Paid -> Issue Tickets + QR
  else Manual Bank Transfer
    Buyer->>Admin: Transfers funds with Order Ref
    Admin->>Web: Confirm Payment Action
    Web->>DB: Transaction: Log payment_transaction + Mark Paid + Issue Unique Tickets + QR
  end
```

### 5.3 QR Check-in Workflow
```mermaid
flowchart TD
  Scan["Staff Scans QR or Enters Ticket Code"] --> Server["Server API: /api/checkin/verify"]
  Server --> Auth{"Authenticated Staff?"}
  Auth -- No --> Deny["401/403 Unauthorized"]
  Auth -- Yes --> Tx["DB Transaction: SELECT ... FOR UPDATE"]
  Tx --> Valid{"Ticket Exists & Status == issued?"}
  Valid -- "Not Found" --> FailNotFound["Show Invalid Ticket"]
  Valid -- "Already checked_in" --> FailDup["Show Duplicate Warning + Original Check-in Time"]
  Valid -- "Cancelled/Refunded/Pending" --> FailStatus["Show Invalid Status"]
  Valid -- "Valid (issued)" --> Update["Update status = checked_in, Insert checkin_logs"]
  Update --> Success["Show Green Success + Holder Details"]
```

---

## 6. External Dependencies & Missing Organizer Information Checklist

### External Dependencies
- **Supabase Project**: URL, Anon Key, Service Role Key (server-only).
- **Vercel Hosting**: Project environment variables & domain DNS.
- **Payment Gateway** (optional/future): Merchant credentials (deferred; manual bank transfer verification implemented first).
- **Google Maps**: Embed URL / API key for Bảo tàng Quảng Trị.

### Missing Organizer Information (Must Remain Provisional / Configurable)
- [ ] Official confirmation of venue (`Bảo tàng Quảng Trị, 08 Hùng Vương, Đồng Hới`).
- [ ] Confirmation of 10,000 bánh lọc Vietnam Record dossier & recognition status.
- [ ] Confirmation of Áo dài artisan (Đoan Trang) schedule & guest artists (do NOT publish Lưu Minh Tuấn or unconfirmed names).
- [ ] Running event (`Quảng Trị – Bước chân xanh`): confirmed route, distances, rules, safety plan, and fees.
- [ ] Exhibitor booth fees & participation terms.
- [ ] Buffet ticket prices (adult/child), capacity limits, and official bank account / payment gateway.
- [ ] Official opening hours per day.
- [ ] Confirmed list of sponsors, co-organizers, and partner logos.
- [ ] Official photography, Lộc Lọc mascot artwork, and media usage rights.

---

## 7. Phase-by-Phase Implementation Plan

- **Phase 0 (Current)**: Workspace inspection, Constitution, Architecture, Sitemaps, Database ERD, Role Matrix, Workflows, Missing Info Checklist.
- **Phase 1**: Next.js + Tailwind setup, Design Tokens (`#244D38`, `#F4F0E5`, `#D9B86C`, etc.), Typography, Responsive Header/Footer, Cinematic Hero + Countdown (`Asia/Ho_Chi_Minh`), 16-section Landing Page, all Public Routes & Registration UIs (with clear provisional/dev-mode notices).
- **Phase 2**: Supabase integration, SQL migrations, Seed script, Auth, RBAC middleware/guards, RLS policies, Zod-validated public registration APIs.
- **Phase 3**: Full business workflows — Exhibitor approval workflow, Buffet server-side pricing & payment abstraction, Electronic ticket issuance, Running registration toggle, Admin Dashboard CRUD modules.
- **Phase 4**: Signed QR ticket generation, Mobile camera QR scanner & manual lookup, Transactional duplicate-safe check-in, ExcelJS exports, Admin notifications & audit logs.
- **Phase 5**: End-to-end testing (forms, RLS, RBAC, payment transitions, concurrent check-in), Mobile responsiveness, WCAG accessibility, Core Web Vitals, SEO metadata, Deployment readiness.
