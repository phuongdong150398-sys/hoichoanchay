# CHANGELOG_CUSTOMER_UPDATE — GENKAN VEGAN: VEGAN FOOD FAIR 2027

Tài liệu đối soát (Phase 1 – Audit) trước khi cập nhật website theo **2 hình ảnh tham chiếu mới** từ khách hàng (18/12/2026).

---

## 1. So sánh Nội dung Cũ vs Nội dung Mới

| Hạng mục | Nội dung cũ trong codebase | Nội dung mới theo 2 ảnh tham chiếu |
| :--- | :--- | :--- |
| **Địa điểm sự kiện** | `Bảo tàng Quảng Trị, 08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị` | `Khu vực Bảo tàng Quảng Trị, đường Quang Trung, Quảng Trị, Việt Nam` (cổng chính phía đường Quang Trung) |
| **Ngày 01 (31/12/2026)** | Chủ đề `GIEO MẦM`; các khung giờ cũ (`Cả ngày`, `15h00–20h00 Bánh lọc`, `Buổi tối Khai mạc`) | **Ngày 01 – GIEO MẦM** (`Khởi đầu hành trình xanh`):<br>• `17:00 – 17:30`: Lễ khai mạc<br>• `17:30 – 18:00`: Văn nghệ dân tộc Quảng Trị<br>• `18:00 – 18:30`: Trình diễn áo dài Đoan Trang<br>• `18:30 – 19:00`: Nghi thức Thắp sáng hồn Việt |
| **Ngày 02 (01/01/2027)** | Chủ đề cũ `KẾT NỐI`; khung giờ `Cả ngày`, `Buổi tối Áo dài` | **Ngày 02 – LAN TỎA** (`Trao yêu thương – Gửi an lành`):<br>• `07:30 – 09:00`: Bánh mì yêu thương – Trao lộc đầu năm<br>• `09:30 – 11:30`: Workshop Gian bếp xanh<br>• `14:30 – 16:30`: Vẽ tranh vì hòa bình<br>• `19:00 – 21:00`: Đêm hội ngộ xanh *(nhãn **Dự kiến**)* |
| **Ngày 03 (02/01/2027)** | Chủ đề cũ `LAN TỎA`; khung giờ `06h00–08h30 Yoga`, `Ban ngày`, `16h00–20h00 Buffet`, `Lễ bế mạc` | **Ngày 03 – KẾT NỐI** (`Hội tụ những giá trị xanh`):<br>• `08:30 – 10:15`: Workshop Đánh thức sinh khí – Dinh dưỡng & Vận động<br>• `16:00 – 20:00`: Lễ bế mạc & Đại tiệc Buffet Thuần chay 40 món *(Vé đăng ký riêng)* |
| **Sơ đồ gian hàng** | Chỉ có danh sách 3 phân khu mẫu (`Khu A, B, C`) ở `/exhibitors` | **Sơ đồ tương tác SVG** tại `/so-do-gian-hang` gồm đường Quang Trung, Cổng vào chính, Khu Bảo vệ, Khu Sơ chế, Bảo tàng Quảng Trị, cây xanh/lối đi, cụm gian hàng **Nhóm A (`1A–16A`)**, **Nhóm B (`1B–16B`)**, nhãn **`1BM`** (chờ xác minh), kích thước chuẩn `3 × 3 m`, trạng thái ban đầu `1B, 4B, 5B` đánh dấu *"Đã đăng ký"* (chờ đối chiếu BTC), và QR Code dẫn tới `/gian-hang/[code]` |

---

## 2. File Cần Sửa & Thêm Mới

### Cập nhật / Mở rộng
- `src/config/site.ts`: Cập nhật địa chỉ sang **Bảo tàng Quảng Trị – đường Quang Trung**, thêm link điều hướng `/so-do-gian-hang`, `/lich-trinh`.
- `src/types/event.ts` & `src/data/event-content.ts`: Cập nhật lịch trình 3 ngày chuẩn theo Ảnh 2, bổ sung ngày/giờ chuẩn (`17:00 – 17:30`, v.v.), thông điệp từng ngày, và ghi chú `"Lịch trình có thể được điều chỉnh theo thông báo của Ban Tổ chức"`.
- `src/components/hero/HeroSection.tsx`: Hiển thị đủ tên sự kiện, chủ đề, thời gian, `Bảo tàng Quảng Trị – đường Quang Trung` và 4 CTA (`Khám phá lịch trình`, `Xem sơ đồ gian hàng`, `Đăng ký tham gia`, `Đăng ký Buffet 40 món`).
- `src/app/(public)/page.tsx`: Cập nhật Hero, section **3 thẻ Chủ đề (Event Highlights)** có nút `Xem lịch trình`, thêm section **KHÔNG GIAN HỘI CHỢ** với nút `Xem sơ đồ` và `Khám phá gian hàng`, đồng bộ lịch trình.
- `src/components/sections/ScheduleInteractive.tsx` & `src/app/(public)/schedule/page.tsx`: Hiển thị Timeline 3 ngày (3 cột desktop / dọc mobile + tab chuyển ngày), nút **Thêm vào lịch (.ics)** chuẩn múi giờ `Asia/Ho_Chi_Minh`, nhãn **Dự kiến**, nút đăng ký cho các hoạt động mở đăng ký.
- `src/components/forms/ExhibitorForm.tsx`: Cho phép chọn mã gian hàng từ sơ đồ (`boothCode` qua query param hoặc dropdown) và lưu `booth_applications` ở trạng thái `pending` (chống xác nhận trùng 1 gian hàng).
- `src/components/admin/AdminShell.tsx`: Bổ sung mục **Sơ đồ gian hàng** (`/admin/booth-map`) trong nhóm Sự kiện & Nội dung.
- `src/app/admin/(protected)/schedule/page.tsx`: Nâng cấp CRUD (thêm, sửa, bật/tắt hiển thị, đánh dấu Dự kiến/Đã xác nhận, gắn form đăng ký, preview trước publish).
- `src/app/admin/(protected)/exhibitors/page.tsx`: Cho phép duyệt/từ chối và gán/đổi mã gian hàng trực tiếp trên sơ đồ.
- `src/app/admin/(protected)/registrations/page.tsx`: Bổ sung bộ lọc theo gian hàng, hoạt động, ngày tham dự, Buffet 40 món.

### Tạo mới
- `supabase/migrations/0005_venue_map_booths_and_schedule_sync.sql`: Bổ sung bảng `venue_maps`, `booths`, `booth_applications`, mở rộng cột cho `event_schedule` (`category`, `is_published`, `image_url`, `registration_form_slug`), thêm unique constraint chống trùng gian hàng và RLS đầy đủ.
- `src/app/(public)/lich-trinh/page.tsx`: Route tiếng Việt `/lich-trinh` (dùng chung component đồng bộ dữ liệu với `/schedule`).
- `src/app/(public)/so-do-gian-hang/page.tsx` & `src/components/booths/InteractiveBoothMap.tsx`: Sơ đồ SVG tương tác đầy đủ Zoom/Pan/Fullscreen/Reset, tìm kiếm & lọc, Drawer chi tiết gian hàng, chế độ danh sách trên Mobile, tạo QR Code từ domain thực tế.
- `src/app/(public)/gian-hang/[code]/page.tsx`: Trang chi tiết từng gian hàng (`/gian-hang/[code]`) có QR Code động trỏ về chính URL thực tế của website.
- `src/app/(public)/dang-ky/buffet-40-mon/page.tsx`: Route tiếng Việt chuẩn cho form Buffet 40 món (tích hợp dữ liệu thực từ Supabase, giữ nguyên `/register/buffet`).
- `src/app/(public)/register/visitor/page.tsx`: Form đăng ký tham quan chuẩn mục 6.1.
- `src/app/admin/(protected)/booth-map/page.tsx` & `src/components/admin/AdminBoothMapClient.tsx`: Module quản lý sơ đồ gian hàng, chỉnh vị trí tọa độ `(x, y)`, trạng thái, gán đơn vị, QR Code và lịch sử thay đổi.
- `src/features/admin/booth-actions.ts`: Server Actions cập nhật gian hàng, duyệt đơn chọn gian hàng nguyên tử (atomic check chống trùng gian hàng) và ghi `audit_logs`.

---

## 3. Route Bị Ảnh Hưởng & Bảo Toàn SEO
- **Giữ nguyên 100% route cũ**: `/`, `/activities`, `/activities/[slug]`, `/schedule`, `/exhibitors`, `/register/exhibitor`, `/register/buffet`, `/register/buffet/order/[code]`, `/register/run`, `/register/[slug]`, `/tickets/lookup`, `/news`, `/gallery`, `/contact`, `/privacy`, `/terms`, toàn bộ `/admin/*`.
- **Thêm mới**: `/lich-trinh`, `/so-do-gian-hang`, `/gian-hang/[code]`, `/dang-ky/buffet-40-mon`, `/register/visitor`, `/admin/booth-map`.

---

## 4. Database Thay Đổi (Non-Destructive Additive Migration)
- Giữ nguyên toàn bộ dữ liệu khách đăng ký, đơn Buffet, vé QR và bảng hiện có (`0001`–`0004`).
- Thêm mới `venue_maps`, `booths`, `booth_applications` trong `0005_venue_map_booths_and_schedule_sync.sql` kèm RLS và hạt giống dữ liệu 33 mã gian (`1A–16A`, `1B–16B`, `1BM`) đối chiếu từ Ảnh 1.

---

## 5. Những Phần Được Giữ Nguyên
- Thương hiệu **GENKAN VEGAN**, bảng màu (`#244D38`, `#F4F0E5`, `#E9E1D2`, `#D9B86C`), typography (`Cormorant Garamond` + `Be Vietnam Pro`), họa tiết Hoa Sen & Triện.
- Toàn bộ 18 ảnh concept đã tích hợp trong `public/images/`.
- Toàn bộ hệ thống **Buffet 2.0 (VietQR MB Bank, `/tickets/lookup`, kiểm tra sức chứa)**, **Dynamic Form Builder**, **Admin Management System**, **QR Check-in**, **Excel Export**.

---

## 6. Danh sách Thông tin Cần Khách Hàng Xác Nhận Thêm
1. **Xác nhận trạng thái thực tế của từng gian hàng**:
   - Trong Ảnh 1, các gian `1B`, `4B`, `5B` có nhãn *"ĐÃ ĐĂNG KÝ"*; các gian còn lại (`1A–16A`, `2B–3B`, `6B–16B`) chưa có đánh dấu. Hiện hệ thống lưu `1B, 4B, 5B` ở trạng thái `reserved` *(cần đối chiếu BTC)* và các gian chưa đánh dấu ở trạng thái `pending` *(chờ BTC xác nhận mở đăng ký)* chứ không tự mặc định là còn trống.
2. **Nhãn `1BM` trên sơ đồ**: Cần BTC xác nhận mục đích sử dụng chính thức (gian hàng kỹ thuật, gian bổ sung hay gian đặc biệt).
3. **Thông tin chi tiết các đơn vị đã đăng ký gian `1B, 4B, 5B`**: Tên đơn vị, logo, sản phẩm kinh doanh có được phép công khai trên sơ đồ không.
4. **Hoạt động *Đêm hội ngộ xanh* (`19:00 – 21:00` ngày `01/01/2027`)**: Đang giữ nhãn **Dự kiến** theo Ảnh 2.
5. **Workshop (`Gian bếp xanh`, `Vẽ tranh vì hòa bình`, `Đánh thức sinh khí`)**: Cần BTC quyết định trong Admin (`/admin/schedule` & `/admin/forms`) xem hoạt động nào cần bật đăng ký bắt buộc, giới hạn chỗ và phát vé QR.
6. **Lễ bế mạc & Đại tiệc Buffet Thuần chay 40 món (`16:00 – 20:00` ngày `02/01/2027`)**: Giữ ghi chú chung cho cả Lễ bế mạc và Đại tiệc Buffet (không tự giả định toàn bộ 4 tiếng chỉ là ăn buffet); giữ chính sách giá hiện có (`399.000 VNĐ/người` đã xác nhận trước đó) hoặc cập nhật qua `/admin/settings` nếu BTC điều chỉnh.
7. **Quyền áp dụng Migration `0005` lên Supabase & Deploy Production lên Vercel**: Theo nguyên tắc mục 13.10, chưa tự chạy migration lên Supabase live hay deploy Vercel khi chưa có sự chấp thuận của bạn.
