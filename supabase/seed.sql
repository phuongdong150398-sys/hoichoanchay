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
  ('khai-mac-van-nghe-ao-dai-doan-trang', 'Ngày 01 – GIEO MẦM: Khai mạc, Văn nghệ & Áo dài Đoan Trang', 'Khởi đầu hành trình xanh • Nghi thức Thắp sáng hồn Việt', 'Đêm khai mạc chào đón năm mới với Lễ khai mạc, Văn nghệ dân tộc Quảng Trị, Trình diễn áo dài Đoan Trang và Nghi thức Thắp sáng hồn Việt.', '17:00 – 19:00 | 31/12/2026', 'Sân khấu chính – Khu vực Bảo tàng Quảng Trị', false, NULL, 1),
  ('banh-mi-yeu-thuong-va-workshop-xanh', 'Ngày 02 – LAN TỎA: Bánh mì yêu thương, Gian bếp xanh & Vẽ tranh', 'Trao yêu thương – Gửi an lành', 'Chuỗi hoạt động cộng đồng ngày đầu năm: Bánh mì yêu thương – Trao lộc đầu năm, Workshop Gian bếp xanh, Vẽ tranh vì hòa bình và Đêm hội ngộ xanh (dự kiến).', '07:30 – 21:00 | 01/01/2027', 'Khuôn viên Bảo tàng Quảng Trị', true, 'Chương trình Đêm hội ngộ xanh (19:00 – 21:00) hiện ở trạng thái Dự kiến.', 2),
  ('workshop-danh-thuc-sinh-khi', 'Workshop Đánh thức sinh khí – Dinh dưỡng & Vận động', 'Ngày 03 – KẾT NỐI • Hội tụ những giá trị xanh', 'Chia sẻ kiến thức dinh dưỡng thuần thực vật và thực hành vận động nâng cao sức khỏe cho cộng đồng.', '08:30 – 10:15 | 02/01/2027', 'Khuôn viên Bảo tàng Quảng Trị', false, NULL, 3),
  ('khong-gian-am-thuc-va-san-pham-xanh', 'Không gian văn hóa ẩm thực thuần chay & sản phẩm xanh', 'Hệ thống gian hàng tiêu chuẩn 3 × 3 m (Nhóm A & Nhóm B)', 'Các cụm gian hàng ẩm thực thuần chay, đặc sản địa phương, nông sản sạch, OCOP và sản phẩm thân thiện môi trường.', '31/12/2026 – 02/01/2027', 'Khu vực Bảo tàng Quảng Trị, đường Quang Trung', true, 'Trạng thái từng gian hàng đang được Ban Tổ chức rà soát và cập nhật trên Sơ đồ gian hàng.', 4),
  ('dai-tiec-buffet-thuan-chay-40-mon', 'Lễ bế mạc & Đại tiệc Buffet Thuần chay 40 món', 'Ngày 03 – KẾT NỐI • Vé đăng ký riêng', 'Nghi thức tổng kết hành trình 3 ngày kết hợp Đại tiệc Buffet Thuần chay 40 món (vé đăng ký riêng).', '16:00 – 20:00 | 02/01/2027', 'Khuôn viên Bảo tàng Quảng Trị', false, 'Khung giờ 16:00 – 20:00 bao gồm cả Lễ bế mạc và Đại tiệc Buffet.', 5)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  summary = EXCLUDED.summary,
  time_label = EXCLUDED.time_label,
  location_label = EXCLUDED.location_label,
  is_tentative = EXCLUDED.is_tentative,
  tentative_note = EXCLUDED.tentative_note,
  sort_order = EXCLUDED.sort_order;
