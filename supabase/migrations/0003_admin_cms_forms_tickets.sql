-- 0003_admin_cms_forms_tickets.sql
-- GENKAN VEGAN ADMIN MANAGEMENT SYSTEM
-- Unified Registration, Dynamic Form Builder, QR Ticketing, Website CMS & Notifications

-- 1. Configurable Registration Types
CREATE TABLE IF NOT EXISTS public.registration_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  is_enabled boolean NOT NULL DEFAULT true,
  requires_approval boolean NOT NULL DEFAULT true,
  issue_qr_ticket boolean NOT NULL DEFAULT true,
  max_capacity integer CHECK (max_capacity IS NULL OR max_capacity > 0),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_registration_types_updated_at ON public.registration_types;
CREATE TRIGGER trg_registration_types_updated_at
  BEFORE UPDATE ON public.registration_types
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 2. Dynamic Registration Forms
CREATE TABLE IF NOT EXISTS public.registration_forms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  registration_type_id uuid REFERENCES public.registration_types(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  opens_at timestamptz,
  closes_at timestamptz,
  max_registrations integer CHECK (max_registrations IS NULL OR max_registrations > 0),
  max_attendees integer CHECK (max_attendees IS NULL OR max_attendees > 0),
  dedupe_rule text NOT NULL DEFAULT 'phone_or_email' CHECK (dedupe_rule IN ('none', 'phone', 'email', 'phone_or_email')),
  auto_confirm boolean NOT NULL DEFAULT false,
  enable_waitlist boolean NOT NULL DEFAULT false,
  issue_qr_ticket boolean NOT NULL DEFAULT true,
  is_multi_step boolean NOT NULL DEFAULT false,
  success_message text NOT NULL DEFAULT 'Đã tiếp nhận đăng ký thành công.',
  full_message text NOT NULL DEFAULT 'Chương trình đã đạt giới hạn số lượng đăng ký.',
  confirmation_email_body text NOT NULL DEFAULT '',
  privacy_policy_text text NOT NULL DEFAULT 'Tôi đồng ý cho Ban Tổ chức xử lý thông tin phục vụ công tác tổ chức sự kiện.',
  active_version_id uuid,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_registration_forms_updated_at ON public.registration_forms;
CREATE TRIGGER trg_registration_forms_updated_at
  BEFORE UPDATE ON public.registration_forms
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 3. Form Versions (preserves historical field meaning)
CREATE TABLE IF NOT EXISTS public.registration_form_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_id uuid NOT NULL REFERENCES public.registration_forms(id) ON DELETE CASCADE,
  version_number integer NOT NULL CHECK (version_number > 0),
  fields_schema jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (form_id, version_number)
);

-- 4. Unified Registrations
CREATE TABLE IF NOT EXISTS public.registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_code text NOT NULL UNIQUE,
  form_id uuid REFERENCES public.registration_forms(id) ON DELETE SET NULL,
  form_version_id uuid REFERENCES public.registration_form_versions(id) ON DELETE SET NULL,
  registration_type_code text NOT NULL,
  full_name text NOT NULL,
  phone text NOT NULL,
  email text,
  province text,
  activity_slug text,
  attendance_date date,
  attendee_count integer NOT NULL DEFAULT 1 CHECK (attendee_count >= 1),
  notes text NOT NULL DEFAULT '',
  source text NOT NULL DEFAULT 'web',
  form_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'rejected', 'cancelled', 'waitlisted')),
  deleted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_registrations_status ON public.registrations(status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_registrations_type ON public.registrations(registration_type_code) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_registrations_phone ON public.registrations(phone);
CREATE INDEX IF NOT EXISTS idx_registrations_created_at ON public.registrations(created_at DESC);

DROP TRIGGER IF EXISTS trg_registrations_updated_at ON public.registrations;
CREATE TRIGGER trg_registrations_updated_at
  BEFORE UPDATE ON public.registrations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Unified Event QR Tickets (no PII embedded in token)
CREATE TABLE IF NOT EXISTS public.event_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registration_id uuid NOT NULL REFERENCES public.registrations(id) ON DELETE CASCADE,
  ticket_code text NOT NULL UNIQUE,
  qr_token text NOT NULL UNIQUE,
  ticket_type_label text NOT NULL,
  holder_name text NOT NULL,
  allowed_dates date[] NOT NULL DEFAULT '{}',
  allowed_activities text[] NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'issued' CHECK (status IN ('issued', 'used', 'revoked', 'expired')),
  issued_at timestamptz NOT NULL DEFAULT now(),
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_event_tickets_reg_id ON public.event_tickets(registration_id);
CREATE INDEX IF NOT EXISTS idx_event_tickets_status ON public.event_tickets(status);

DROP TRIGGER IF EXISTS trg_event_tickets_updated_at ON public.event_tickets;
CREATE TRIGGER trg_event_tickets_updated_at
  BEFORE UPDATE ON public.event_tickets
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. Event Ticket Check-in Logs (supports multi-day & multi-activity)
CREATE TABLE IF NOT EXISTS public.ticket_checkin_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid REFERENCES public.event_tickets(id) ON DELETE SET NULL,
  staff_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  checkin_date date NOT NULL DEFAULT CURRENT_DATE,
  activity_slug text,
  result text NOT NULL CHECK (result IN ('success', 'duplicate', 'revoked', 'expired', 'invalid_day_or_activity', 'not_found')),
  notes text NOT NULL DEFAULT '',
  scanned_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ticket_checkin_logs_ticket ON public.ticket_checkin_logs(ticket_id, checkin_date);

-- 7. Website CMS Tables
CREATE TABLE IF NOT EXISTS public.website_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  content jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.website_navigation (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location text NOT NULL CHECK (location IN ('header', 'footer')),
  label text NOT NULL,
  href text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  is_visible boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS public.website_seo (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  route_path text NOT NULL UNIQUE,
  meta_title text NOT NULL,
  meta_description text NOT NULL,
  og_image_url text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 8. Admin Notifications
CREATE TABLE IF NOT EXISTS public.admin_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  message text NOT NULL,
  category text NOT NULL DEFAULT 'system',
  is_read boolean NOT NULL DEFAULT false,
  target_role text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.registration_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registration_forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registration_form_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ticket_checkin_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_navigation ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_seo ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies
DROP POLICY IF EXISTS "Public reads enabled registration_types" ON public.registration_types;
CREATE POLICY "Public reads enabled registration_types" ON public.registration_types
  FOR SELECT USING (is_enabled = true OR public.has_any_role(ARRAY['admin', 'registration_manager']));
DROP POLICY IF EXISTS "Admin manages registration_types" ON public.registration_types;
CREATE POLICY "Admin manages registration_types" ON public.registration_types
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'registration_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'registration_manager']));

DROP POLICY IF EXISTS "Public reads published forms" ON public.registration_forms;
CREATE POLICY "Public reads published forms" ON public.registration_forms
  FOR SELECT USING (status = 'published' OR public.has_any_role(ARRAY['admin', 'registration_manager', 'content_editor']));
DROP POLICY IF EXISTS "Staff manages forms" ON public.registration_forms;
CREATE POLICY "Staff manages forms" ON public.registration_forms
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'registration_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'registration_manager']));

DROP POLICY IF EXISTS "Public reads versions of published forms" ON public.registration_form_versions;
CREATE POLICY "Public reads versions of published forms" ON public.registration_form_versions
  FOR SELECT USING (true);
DROP POLICY IF EXISTS "Staff manages form versions" ON public.registration_form_versions;
CREATE POLICY "Staff manages form versions" ON public.registration_form_versions
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'registration_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'registration_manager']));

DROP POLICY IF EXISTS "Staff manages registrations" ON public.registrations;
CREATE POLICY "Staff manages registrations" ON public.registrations
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'registration_manager', 'payment_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'registration_manager', 'payment_manager']));

DROP POLICY IF EXISTS "Staff reads event_tickets" ON public.event_tickets;
CREATE POLICY "Staff reads event_tickets" ON public.event_tickets
  FOR SELECT USING (public.has_any_role(ARRAY['admin', 'registration_manager', 'payment_manager', 'checkin_staff']));
DROP POLICY IF EXISTS "Staff manages event_tickets" ON public.event_tickets;
CREATE POLICY "Staff manages event_tickets" ON public.event_tickets
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'registration_manager', 'payment_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'registration_manager', 'payment_manager']));

DROP POLICY IF EXISTS "Checkin staff manages ticket_checkin_logs" ON public.ticket_checkin_logs;
CREATE POLICY "Checkin staff manages ticket_checkin_logs" ON public.ticket_checkin_logs
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'checkin_staff']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'checkin_staff']));

DROP POLICY IF EXISTS "Public reads website CMS" ON public.website_pages;
CREATE POLICY "Public reads website CMS" ON public.website_pages FOR SELECT USING (is_published = true OR public.has_any_role(ARRAY['admin', 'content_editor']));
DROP POLICY IF EXISTS "Editors manage website_pages" ON public.website_pages;
CREATE POLICY "Editors manage website_pages" ON public.website_pages FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor'])) WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor']));

DROP POLICY IF EXISTS "Public reads website_navigation" ON public.website_navigation;
CREATE POLICY "Public reads website_navigation" ON public.website_navigation FOR SELECT USING (true);
DROP POLICY IF EXISTS "Editors manage website_navigation" ON public.website_navigation;
CREATE POLICY "Editors manage website_navigation" ON public.website_navigation FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor'])) WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor']));

DROP POLICY IF EXISTS "Public reads website_seo" ON public.website_seo;
CREATE POLICY "Public reads website_seo" ON public.website_seo FOR SELECT USING (true);
DROP POLICY IF EXISTS "Editors manage website_seo" ON public.website_seo;
CREATE POLICY "Editors manage website_seo" ON public.website_seo FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor'])) WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor']));

DROP POLICY IF EXISTS "Staff reads admin_notifications" ON public.admin_notifications;
CREATE POLICY "Staff reads admin_notifications" ON public.admin_notifications
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor', 'registration_manager', 'payment_manager', 'checkin_staff']))
  WITH CHECK (public.has_any_role(ARRAY['admin']));

-- Seed default registration types
INSERT INTO public.registration_types (code, name, description, is_enabled, requires_approval, issue_qr_ticket, sort_order)
VALUES
  ('visitor', 'Khách tham quan', 'Đăng ký tham quan tự do Lễ hội Ẩm thực Thuần chay', true, false, true, 1),
  ('buffet', 'Buffet 40 món', 'Đại tiệc Buffet Thuần chay 40 món (399.000 VNĐ/người)', true, true, true, 2),
  ('yoga', 'Yoga Cộng Đồng', 'Chương trình Yoga Cộng Đồng sáng 02/01/2027', false, false, true, 3),
  ('banh-loc', 'Hoạt động Bánh bột lọc', 'Trình diễn Bánh lọc quê hương – Kết nối non sông', true, false, true, 4),
  ('ao-dai', 'Trình diễn Áo dài', 'Chương trình Áo dài Việt – Sắc xuân quê hương', true, false, true, 5),
  ('exhibitor', 'Đăng ký Gian hàng', 'Doanh nghiệp / thương hiệu đăng ký gian hàng xanh', true, true, false, 6),
  ('volunteer', 'Tình nguyện viên', 'Đăng ký tham gia đội ngũ tình nguyện viên lễ hội', true, true, true, 7),
  ('partner', 'Đối tác & Nhà tài trợ', 'Đăng ký đồng hành, tài trợ và phối hợp tổ chức', true, true, false, 8)
ON CONFLICT (code) DO NOTHING;

-- Atomic Event Ticket Check-in RPC (supports multi-day & activity check)
CREATE OR REPLACE FUNCTION public.verify_and_checkin_event_ticket(
  p_ticket_code text,
  p_staff_id uuid,
  p_checkin_date date DEFAULT CURRENT_DATE,
  p_activity_slug text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_ticket public.event_tickets%ROWTYPE;
  v_already_checked_today boolean;
BEGIN
  IF NOT public.has_any_role(ARRAY['admin', 'checkin_staff']) THEN
    RETURN jsonb_build_object('ok', false, 'result', 'unauthorized', 'message', 'Không có quyền check-in');
  END IF;

  SELECT * INTO v_ticket
  FROM public.event_tickets
  WHERE ticket_code = p_ticket_code
  FOR UPDATE;

  IF NOT FOUND THEN
    INSERT INTO public.ticket_checkin_logs (ticket_id, staff_id, checkin_date, activity_slug, result, notes)
    VALUES (NULL, p_staff_id, p_checkin_date, p_activity_slug, 'not_found', 'Ticket not found: ' || p_ticket_code);
    RETURN jsonb_build_object('ok', false, 'result', 'not_found', 'message', 'Không tìm thấy mã vé');
  END IF;

  IF v_ticket.status = 'revoked' THEN
    INSERT INTO public.ticket_checkin_logs (ticket_id, staff_id, checkin_date, activity_slug, result, notes)
    VALUES (v_ticket.id, p_staff_id, p_checkin_date, p_activity_slug, 'revoked', 'Ticket revoked');
    RETURN jsonb_build_object('ok', false, 'result', 'revoked', 'message', 'Vé đã bị thu hồi');
  END IF;

  IF v_ticket.status = 'expired' THEN
    INSERT INTO public.ticket_checkin_logs (ticket_id, staff_id, checkin_date, activity_slug, result, notes)
    VALUES (v_ticket.id, p_staff_id, p_checkin_date, p_activity_slug, 'expired', 'Ticket expired');
    RETURN jsonb_build_object('ok', false, 'result', 'expired', 'message', 'Vé đã hết hạn');
  END IF;

  IF array_length(v_ticket.allowed_dates, 1) IS NOT NULL AND NOT (p_checkin_date = ANY(v_ticket.allowed_dates)) THEN
    INSERT INTO public.ticket_checkin_logs (ticket_id, staff_id, checkin_date, activity_slug, result, notes)
    VALUES (v_ticket.id, p_staff_id, p_checkin_date, p_activity_slug, 'invalid_day_or_activity', 'Date not allowed');
    RETURN jsonb_build_object('ok', false, 'result', 'invalid_day_or_activity', 'message', 'Vé không hợp lệ cho ngày ' || p_checkin_date::text);
  END IF;

  IF p_activity_slug IS NOT NULL AND array_length(v_ticket.allowed_activities, 1) IS NOT NULL AND NOT (p_activity_slug = ANY(v_ticket.allowed_activities)) THEN
    INSERT INTO public.ticket_checkin_logs (ticket_id, staff_id, checkin_date, activity_slug, result, notes)
    VALUES (v_ticket.id, p_staff_id, p_checkin_date, p_activity_slug, 'invalid_day_or_activity', 'Activity not allowed');
    RETURN jsonb_build_object('ok', false, 'result', 'invalid_day_or_activity', 'message', 'Vé không áp dụng cho hoạt động này');
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM public.ticket_checkin_logs
    WHERE ticket_id = v_ticket.id
      AND checkin_date = p_checkin_date
      AND (p_activity_slug IS NULL OR activity_slug = p_activity_slug)
      AND result = 'success'
  ) INTO v_already_checked_today;

  IF v_already_checked_today OR (array_length(v_ticket.allowed_dates, 1) IS NULL AND v_ticket.status = 'used') THEN
    INSERT INTO public.ticket_checkin_logs (ticket_id, staff_id, checkin_date, activity_slug, result, notes)
    VALUES (v_ticket.id, p_staff_id, p_checkin_date, p_activity_slug, 'duplicate', 'Duplicate check-in attempt');
    RETURN jsonb_build_object('ok', false, 'result', 'duplicate', 'message', 'Vé đã được check-in trước đó', 'holder_name', v_ticket.holder_name);
  END IF;

  UPDATE public.event_tickets
  SET status = CASE WHEN array_length(allowed_dates, 1) IS NULL OR array_length(allowed_dates, 1) <= 1 THEN 'used' ELSE status END,
      used_at = COALESCE(used_at, now())
  WHERE id = v_ticket.id;

  INSERT INTO public.ticket_checkin_logs (ticket_id, staff_id, checkin_date, activity_slug, result, notes)
  VALUES (v_ticket.id, p_staff_id, p_checkin_date, p_activity_slug, 'success', 'Check-in thành công');

  RETURN jsonb_build_object(
    'ok', true,
    'result', 'success',
    'message', 'Check-in hợp lệ thành công',
    'ticket_code', v_ticket.ticket_code,
    'holder_name', v_ticket.holder_name,
    'ticket_type', v_ticket.ticket_type_label
  );
END;
$$;
