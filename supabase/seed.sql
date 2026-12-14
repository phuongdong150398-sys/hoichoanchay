-- seed.sql
-- Initial seed data for GENKAN VEGAN — VEGAN FOOD FAIR 2027
-- All unconfirmed items are explicitly marked tentative / inactive.

INSERT INTO public.event_settings (
  event_name,
  theme,
  slogan,
  start_at,
  end_at,
  venue_name,
  venue_address,
  is_venue_confirmed,
  exhibitor_reg_open,
  buffet_reg_open,
  runner_reg_open,
  show_buffet_prices,
  contact_info,
  payment_config
) VALUES (
  'VEGAN FOOD FAIR 2027',
  'Khởi đầu xanh – Lan tỏa yêu thương',
  'Ẩm thực xanh – Kết nối yêu thương',
  '2026-12-31T08:00:00+07:00',
  '2027-01-02T22:00:00+07:00',
  'Bảo tàng Quảng Trị',
  '08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị',
  false,
  true,
  true,
  false,
  true,
  '{"hotlines": ["0984 283 607", "0989 631 186"], "email": "lehoiamthucthuanchay@gmail.com", "fanpage": "Lễ Hội Ẩm Thực Thuần Chay – Vegan Food Fair"}'::jsonb,
  '{"mode": "manual_bank", "is_configured": false}'::jsonb
);

INSERT INTO public.buffet_ticket_types (code, name, description, price_vnd, is_active, is_price_confirmed)
VALUES
  ('ADULT', 'Vé Buffet Người lớn', 'Áp dụng cho Đại tiệc Buffet Thuần chay 40 món tối 02/01/2027', 399000, true, true),
  ('CHILD', 'Vé Buffet Trẻ em', 'Áp dụng theo chính sách vé trẻ em được Ban Tổ chức duyệt (chờ chốt giá)', 0, false, false)
ON CONFLICT (code) DO UPDATE SET
  price_vnd = EXCLUDED.price_vnd,
  is_active = EXCLUDED.is_active,
  is_price_confirmed = EXCLUDED.is_price_confirmed;

INSERT INTO public.activities (slug, title, subtitle, summary, time_label, location_label, is_tentative, tentative_note, sort_order)
VALUES
  ('banh-loc-que-huong', 'Bánh lọc quê hương – Kết nối non sông', 'Trình diễn nghệ thuật ẩm thực truyền thống Quảng Trị', 'Trình diễn nghệ thuật ẩm thực với mục tiêu đề xuất 10.000 chiếc bánh bột lọc thuần chay tạo hình bản đồ Việt Nam kết hợp mô hình Quảng Bình Quan.', '15h00 – 20h00 | 31/12/2026', 'Bảo tàng Quảng Trị (Dự kiến)', true, 'Mục tiêu đề xuất 10.000 bánh; hồ sơ Kỷ lục Việt Nam đang chờ xác nhận.', 1),
  ('ao-dai-viet-sac-xuan', 'Áo dài Việt – Sắc xuân quê hương', 'Chương trình trình diễn áo dài truyền thống', 'Dự kiến phối hợp với Nghệ nhân Áo dài Đoan Trang tôn vinh vẻ đẹp trang phục Việt Nam.', 'Tối 01/01/2027 (Dự kiến)', 'Sân khấu chính Hội chợ', true, 'Lịch trình và khách mời đang chờ xác nhận chính thức.', 2),
  ('quang-tri-buoc-chan-xanh', 'Chương trình Yoga Cộng Đồng', 'Khơi nguồn năng lượng xanh', 'Chương trình Yoga Cộng Đồng ngoài trời hưởng ứng lối sống tỉnh thức và bảo vệ môi trường.', '06h00 – 08h30 | 02/01/2027 (Dự kiến)', 'Khuôn viên Bảo tàng Quảng Trị (Dự kiến)', true, 'Chỉ mở đăng ký khi thống nhất phương án tổ chức và điều kiện an toàn.', 3),
  ('khong-gian-am-thuc-va-san-pham-xanh', 'Không gian văn hóa ẩm thực thuần chay & sản phẩm xanh', 'Hội chợ trải nghiệm 30 gian hàng dự kiến', '30 gian hàng ẩm thực thuần chay, đặc sản địa phương, nông sản, OCOP và sản phẩm thân thiện môi trường.', '31/12/2026 – 02/01/2027', 'Khuôn viên Bảo tàng Quảng Trị (Dự kiến)', true, 'Phí gian hàng và danh sách đơn vị tham gia cập nhật sau.', 4),
  ('dai-tiec-buffet-thuan-chay-40-mon', 'Đại tiệc Buffet Thuần chay 40 món', 'Hương vị xanh – Lan tỏa yêu thương', 'Thực đơn dự kiến 40 món thuần chay kết hợp nghệ thuật chế biến và nguyên liệu địa phương.', '16h00 – 20h00 | 02/01/2027', 'Khuôn viên Bảo tàng Quảng Trị (Dự kiến)', true, 'Giá vé và phương thức thanh toán chờ xác nhận chính thức.', 5)
ON CONFLICT (slug) DO NOTHING;
