# Project Constitution — GENKAN VEGAN: VEGAN FOOD FAIR 2027

## 1. Project Identity & Mission
- **Brand**: GENKAN VEGAN
- **Event**: VEGAN FOOD FAIR 2027
- **Organizer**: Công ty TNHH TM&DV Genkan Vegan
- **Theme**: Khởi đầu xanh – Lan tỏa yêu thương
- **Main Message**: Ẩm thực xanh – Kết nối yêu thương
- **Closing Message**: Hòa bình bắt đầu từ những lựa chọn xanh
- **Dates**: 31/12/2026 – 02/01/2027 (Timezone: `Asia/Ho_Chi_Minh`)
- **Location (Provisional)**: Bảo tàng Quảng Trị, 08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị
- **Admission**: Miễn phí vé tham quan cho khách (không bao gồm vé buffet và dịch vụ có thu phí)
- **Official Contact**: `0984 283 607` – `0989 631 186` | `lehoiamthucthuanchay@gmail.com`

## 2. Core Principles (Non-Negotiable)
1. **Truthfulness & Provisional Transparency**: Never fabricate prices, sponsors, artists, records, or confirmed claims. All unconfirmed items (10,000 bánh lọc record target, Áo dài artisan schedule, running route/distances, buffet pricing, exhibitor fees, partners/sponsors) must be marked as provisional/tentative in CMS and UI.
2. **Premium Green Festival Aesthetic**: Editorial, refined, culturally rooted Vietnamese festival design. Avoid generic Bootstrap templates, excessive green backgrounds, overcrowded cards, cheap gradients, or cartoonish AI stock imagery.
3. **Security & Data Integrity**:
   - Server-side validation (Zod) on all APIs and Server Actions.
   - Server-side price & total calculation for buffet orders; never trust client totals.
   - Never issue paid tickets before verified payment (gateway callback or logged manual admin verification).
   - Database transactions & row-level locks to prevent duplicate ticket issuance and duplicate QR check-ins.
   - Supabase RLS + RBAC on all tables and admin routes; never expose `service_role` keys to the client.
4. **Spec-Driven & Phased Execution**: Follow Phases 0 → 5 strictly. Do not mark any feature complete until implemented and verified.

## 3. Design System Tokens
- **Primary Forest Green**: `#244D38`
- **Secondary Green**: `#6F9569`
- **Warm Ivory**: `#F4F0E5`
- **Soft Beige**: `#E9E1D2`
- **Elegant Gold**: `#D9B86C`
- **Pure White**: `#FFFFFF`
- **Dark Text**: `#202820`
- **Muted Text**: `#777D73`
- **Typography**: Vietnamese-compatible Display Serif (`Playfair Display` / `Cormorant Garamond`) + Modern Sans-Serif (`Be Vietnam Pro` / `Inter`).

## 4. Technology Stack
- **Frontend**: Next.js (App Router), TypeScript (strict), Tailwind CSS, Framer Motion, React Hook Form, Zod.
- **Backend & Data**: Supabase (PostgreSQL, Auth, Storage, RLS), Next.js Route Handlers / Server Actions.
- **Operations & Utilities**: QR Code generation, Mobile-camera QR scanner, ExcelJS for exports, Next/Image optimization, SEO Metadata & Open Graph.
- **Deployment**: Vercel (Next.js) + Supabase Hosted.
