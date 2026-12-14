# GENKAN VEGAN — VEGAN FOOD FAIR 2027

Nền tảng website sự kiện và hệ thống quản trị vận hành cho **Hội chợ Ẩm thực Thuần chay — VEGAN FOOD FAIR 2027** (31/12/2026 – 02/01/2027 tại Quảng Trị).

- **Đơn vị tổ chức**: Công ty TNHH TM&DV Genkan Vegan
- **Chủ đề**: Khởi đầu xanh – Lan tỏa yêu thương
- **Thông điệp**: Ẩm thực xanh – Kết nối yêu thương

## Tài liệu Kiến trúc & Spec-Kit
- [architecture.md](./architecture.md) — Kiến trúc tổng thể, Sitemap, RBAC và kế hoạch 5 giai đoạn
- [database-schema.md](./database-schema.md) — Sơ đồ ERD 19 bảng PostgreSQL
- [deployment.md](./deployment.md) — Hướng dẫn triển khai Vercel + Supabase
- [testing.md](./testing.md) — Chiến lược và hướng dẫn chạy kiểm thử
- [AGENTS.md](./AGENTS.md) — Quy trình Spec-Kit + Wshobson Multi-Agent

## Cài đặt cục bộ
1. Cài đặt dependencies:
   ```bash
   npm install
   ```
2. Sao chép `.env.example` thành `.env.local` và điền thông số Supabase:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   QR_SIGNING_SECRET=...
   ```
3. Chạy máy chủ phát triển:
   ```bash
   npm run dev
   ```
4. Kiểm tra chất lượng:
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```
