# Deployment Guide — VEGAN FOOD FAIR 2027

## 1. Thiết lập Supabase (Database, Auth & Storage)
1. Tạo Project mới trên Supabase.
2. Chạy lần lượt các file migration trong `supabase/migrations/`:
   - `0001_initial_schema.sql` (khởi tạo 19 bảng, indexes, constraints)
   - `0002_rls_and_functions.sql` (bật RLS, policies phân quyền và RPC `checkin_buffet_ticket`)
3. Chạy `supabase/seed.sql` để nạp cấu hình mặc định (giá Buffet và cổng giải chạy mặc định ở trạng thái khóa cho đến khi Ban Tổ chức phê duyệt).
4. Tạo tài khoản Admin đầu tiên trong **Supabase Auth → Users**, sau đó thêm bản ghi vào `public.profiles` và `public.user_roles` (`role = 'admin'`).

## 2. Triển khai Next.js lên Vercel
1. Kết nối repository lên Vercel.
2. Cấu hình Environment Variables trên Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (chỉ cấu hình ở Server Environment, tuyệt đối không gắn `NEXT_PUBLIC_`)
   - `QR_SIGNING_SECRET` (chuỗi bí mật ngẫu nhiên ≥ 32 ký tự để ký mã QR vé Buffet)
   - `NEXT_PUBLIC_SITE_URL` (domain chính thức, phục vụ `sitemap.xml` và `robots.txt`)
3. Chạy build & kiểm tra endpoint `/api/health` sau khi deploy.
