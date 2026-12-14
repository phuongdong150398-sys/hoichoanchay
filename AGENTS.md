# Dự Án Web Ăn Chay - Multi-Agent Architecture & Specification Guide

Hệ thống kết hợp **GitHub Spec-Kit (Spec-Driven Development)** và **wshobson Agent Workforce** trên nền tảng **Antigravity**.

---

## 1. Bản đồ Quy trình (The 5-Phase Workflow)

```
[User Yêu cầu]
      │
      ▼
1. /speckit.constitution  --> Thiết lập nguyên tắc kiến trúc & công nghệ
      │
      ▼
2. /speckit.specify       --> Tạo đặc tả tính năng (PRD / Functional Spec)
   (/speckit.clarify)     --> Làm rõ các câu hỏi mơ hồ trước khi lập kế hoạch
      │
      ▼
3. /speckit.plan          --> Lập kế hoạch kiến trúc kỹ thuật chi tiết
      │
      ▼
4. /speckit.tasks         --> Phân rã công việc thành danh sách task nguyên tử
      │
      ▼
5. /speckit.implement     --> Phân phối cho từng wshobson Sub-agent thực thi
   (/speckit.converge)    --> Kiểm thử, nghiệm thu & đối soát tiêu chí hoàn thành
```

---

## 2. Các Lệnh Điều Khiển Spec-Kit (`.gemini/commands/`)

| Lệnh | Mục đích | Sản phẩm đầu ra |
| :--- | :--- | :--- |
| `speckit.constitution` | Thiết lập nguyên tắc dự án, tech-stack, quy chuẩn bảo mật | `.specify/memory/constitution.md` |
| `speckit.specify` | Tạo tài liệu đặc tả tính năng cho một module/feature | `.specify/specs/<feature>/spec.md` |
| `speckit.clarify` | Quét các điểm mơ hồ, đưa câu hỏi nhiều lựa chọn để chốt yêu cầu | `clarifications.md` |
| `speckit.plan` | Thiết kế kiến trúc kỹ thuật, schema dữ liệu, API contracts | `.specify/specs/<feature>/plan.md` |
| `speckit.tasks` | Sinh danh sách task có phụ thuộc và Acceptance Criteria | `.specify/specs/<feature>/tasks.md` |
| `speckit.implement` | Kích hoạt các sub-agent thực thi lần lượt theo `tasks.md` | Mã nguồn hoàn thiện |
| `speckit.checklist` | Sinh checklist đánh giá chất lượng spec & plan | `checklist.md` |
| `speckit.analyze` | Đối soát tính nhất quán giữa spec, plan và tasks | Báo cáo kiểm định |
| `speckit.converge` | Đánh giá lại toàn bộ codebase, gom các tồn đọng thành task mới | Báo cáo hội tụ |

---

## 3. Đội ngũ Sub-agent (Wshobson Agent Workforce)

Hệ thống tự động kích hoạt hoặc phân công đúng vai trò chuyên gia tương ứng với từng task trong `tasks.md`:

### Giao diện & Trải nghiệm (Frontend & UI/UX)
* **`frontend-developer`**: Chuyên gia React 19, Next.js App Router, SSR/RSC, Client State (Zustand, TanStack Query).
* **`ui-designer`** / **`ui-ux-designer`**: Thiết kế giao diện hiện đại, layout, typography, micro-interactions, wireframe.
* **`design-system-architect`**: Xây dựng UI component library tái sử dụng, token hóa màu sắc, chuẩn Shadcn/Tailwind.
* **`accessibility-expert`**: Tối ưu chuẩn trợ năng WCAG 2.2 AA/AAA, ARIA attributes, keyboard navigation.
* **`mobile-developer`**: Tối ưu responsive trên màn hình cảm ứng di động, PWA, mobile viewports.

### Xử lý Logic & Dịch vụ Nền tảng (Backend & Languages)
* **`typescript-pro`**: Định kiểu chặt chẽ (strict TypeScript), generics nâng cao, type inference, Zod schema.
* **`javascript-pro`**: Tối ưu async/await, event loop, Node.js stream, xử lý dữ liệu hiệu năng cao.
* **`fastapi-pro`** / **`python-pro`** / **`django-pro`**: Xây dựng RESTful APIs Python hiệu năng cao nếu cần backend riêng.

### Cơ sở Dữ liệu & Lưu trữ (Database & Storage)
* **`database-architect`**: Thiết kế quan hệ thực thể (ERD), chuẩn hóa dữ liệu, indexing tối ưu truy vấn.
* **`sql-pro`**: Viết câu truy vấn SQL phức tạp, tối ưu hiệu năng truy vấn.

### Chất lượng, Kiểm thử & An toàn (Testing & Security)
* **`security-auditor`**: Kiểm toán bảo mật OWASP Top 10, chống SQL Injection, XSS, CSRF, cấu hình CORS, leak secrets.
* **`test-automator`**: Viết Unit test, Integration test, E2E test (Playwright).
* **`ui-visual-validator`**: Kiểm tra trực quan UI, đối chiếu thiết kế và khả năng truy cập.
* **`performance-engineer`**: Tối ưu Core Web Vitals (LCP, FID, CLS), bundle size, caching headers.

### Vận hành, Tài liệu & SEO (DevOps, Docs & SEO)
* **`deployment-engineer`**: Thiết lập CI/CD, Docker, cấu hình deploy (Vercel, Cloud).
* **`docs-architect`** / **`mermaid-expert`**: Viết tài liệu kiến trúc và vẽ sơ đồ luồng dữ liệu.
* **`seo-structure-architect`**, **`seo-meta-optimizer`**, **`seo-keyword-strategist`**, **`seo-snippet-hunter`**: Tối ưu SEO toàn diện cho website ăn chay (Schema Recipe/Restaurant/Article, OpenGraph, từ khóa tự nhiên).

---

## 4. Nguyên tắc Thực thi Bất biến (Golden Rules)

1. **Spec First, Code Second**: Không viết bất kỳ code nào khi chưa có `spec.md` và `tasks.md` được người dùng duyệt.
2. **Atomic Tasks**: Mỗi task phải độc lập, có thể test được và có tiêu chí nghiệm thu rõ ràng.
3. **Strict Validation**: Mọi API input/output đều phải validate chặt chẽ (ví dụ: Zod cho TypeScript).
4. **Clean Git History**: Thực hiện commit theo từng giai đoạn hoàn thành tính năng.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
