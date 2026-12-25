-- 0006_official_buffet_pricing_and_venue_sync.sql
-- Non-destructive sync of official Buffet ticket prices (129.000 / 59.000 VND) and official venue/hotlines.

UPDATE public.event_settings
SET
  venue_name = 'Bảo tàng Quảng Trị',
  venue_address = '08 Hùng Vương, Đồng Hới, Quảng Trị',
  is_venue_confirmed = true,
  buffet_reg_open = true,
  show_buffet_prices = true,
  contact_info = '{"hotlines": ["0989 631 186", "0773 665 656"], "email": "lehoiamthucthuanchay@gmail.com", "fanpage": "Lễ Hội Ẩm Thực Thuần Chay – Vegan Food Fair"}'::jsonb;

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
