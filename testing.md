# Testing Guide — VEGAN FOOD FAIR 2027

## 1. Kiểm thử tự động (Unit & Security Tests)
Chạy bộ test Vitest:
```bash
npm test
```
Các nhóm test hiện có trong `tests/unit/`:
- `validation.test.ts`: Kiểm tra Zod schema cho đăng ký Gian hàng, đặt vé Buffet và đăng ký Giải chạy.
- `qr-token.test.ts`: Kiểm tra ký HMAC-SHA256 và phát hiện giả mạo mã QR vé điện tử.
- `rbac-and-ratelimit.test.ts`: Kiểm tra nguyên tắc đặc quyền tối thiểu (`hasAnyRole`) và giới hạn tần suất (`checkRateLimit`).

## 2. Kiểm tra kiểu dữ liệu & Build
```bash
npm run typecheck
npm run build
```

## 3. Checklist Nghiệm thu Trước khi Mở chính thức (Pre-Launch QA)
- [ ] Xác nhận cấu hình `event_settings` (địa điểm, giờ mở cửa, bật/tắt từng cổng đăng ký).
- [ ] Thử nghiệm quy trình đặt vé Buffet → Xác nhận thanh toán thủ công → Phát hành vé QR → Check-in QR → Quét lại lần 2 (bắt buộc báo `duplicate`).
- [ ] Kiểm tra tài khoản `content_editor` không thể truy cập `/admin/buffet/orders` hoặc `/admin/users`.
- [ ] Kiểm tra xuất Excel `.xlsx` tại `/admin/exhibitors` và `/admin/runners`.
