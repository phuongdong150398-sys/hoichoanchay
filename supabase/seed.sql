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
  '08 Hùng Vương, Đồng Hới, Quảng Trị',
  true,
  true,
  true,
  false,
  true,
  '{"hotlines": ["0989 631 186", "0773 665 656"], "email": "lehoiamthucthuanchay@gmail.com", "fanpage": "Lễ Hội Ẩm Thực Thuần Chay – Vegan Food Fair"}'::jsonb,
  '{"mode": "manual_bank", "is_configured": false}'::jsonb
);

INSERT INTO public.buffet_ticket_types (code, name, description, price_vnd, is_active, is_price_confirmed)
VALUES
  ('ADULT', 'Vé Người lớn (Cao từ 1,3m trở lên)', 'Áp dụng cho 01 khách tham dự Đại tiệc Buffet Thuần chay 40 món (16h00 – 20h00, 02/01/2027)', 129000, true, true),
  ('CHILD', 'Vé Trẻ em (Từ đủ 3 tuổi, cao dưới 1,3m)', 'Áp dụng cho 01 trẻ em tham dự Đại tiệc Buffet Thuần chay 40 món (16h00 – 20h00, 02/01/2027)', 59000, true, true)
ON CONFLICT (code) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price_vnd = EXCLUDED.price_vnd,
  is_active = EXCLUDED.is_active,
  is_price_confirmed = EXCLUDED.is_price_confirmed;

INSERT INTO public.activities (slug, title, subtitle, summary, time_label, location_label, is_tentative, tentative_note, sort_order)
VALUES
  ('khong-gian-am-thuc-va-san-pham-xanh', '30 Gian hàng Ẩm thực, OCOP & Sản phẩm xanh', 'Không gian ẩm thực xanh • Hội chợ vào cửa tự do', 'Hội tụ 30 gian hàng ẩm thực thuần chay, trải nghiệm OCOP và đặc sản địa phương Quảng Trị.', '31/12/2026 – 02/01/2027', 'Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới', false, NULL, 1),
  ('van-hoa-nghe-thuat-va-ao-dai', 'Biểu diễn văn hóa nghệ thuật & Trình diễn áo dài', 'Ngày 01 – GIEO MẦM • 31/12/2026', 'Khai mạc Hội chợ, biểu diễn văn hóa nghệ thuật, trình diễn áo dài và không gian ẩm thực xanh.', '31/12/2026 (Chờ BTC chốt giờ)', 'Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới', true, 'Khung giờ chi tiết từng tiết mục Ngày 01 sẽ được Ban Tổ chức công bố.', 2),
  ('thien-nguyen-va-ve-tranh-vi-hoa-binh', 'Hoạt động thiện nguyện & Vẽ tranh Vì Hòa Bình', 'Ngày 02 – LAN TỎA • 01/01/2027', 'Chuỗi hoạt động cộng đồng lan tỏa lòng nhân ái với Hoạt động thiện nguyện và Vẽ tranh Vì Hòa Bình.', '01/01/2027 (Chờ BTC chốt giờ)', 'Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới', true, 'Khung giờ chi tiết Ngày 02 đang chờ xác nhận.', 3),
  ('yoga-cong-dong-va-workshop-dinh-duong', 'Yoga cộng đồng & Workshop dinh dưỡng', 'Ngày 03 – KẾT NỐI • 02/01/2027', 'Yoga cộng đồng ngoài trời và Workshop dinh dưỡng thuần thực vật.', '02/01/2027 (Chờ BTC chốt giờ)', 'Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới', true, 'Khung giờ chi tiết buổi sáng Ngày 03 đang chờ xác nhận.', 4),
  ('dai-tiec-buffet-thuan-chay-40-mon', 'Đại tiệc Buffet Thuần chay 40 món', '16h00 – 20h00, Thứ Bảy, 02/01/2027 • Vé đăng ký riêng', 'Đại tiệc Buffet Thuần chay 40 món với Vé Người lớn 129.000 VNĐ và Vé Trẻ em 59.000 VNĐ.', '16:00 – 20:00 | 02/01/2027', 'Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới', false, NULL, 5)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  summary = EXCLUDED.summary,
  time_label = EXCLUDED.time_label,
  location_label = EXCLUDED.location_label,
  is_tentative = EXCLUDED.is_tentative,
  tentative_note = EXCLUDED.tentative_note,
  sort_order = EXCLUDED.sort_order;
