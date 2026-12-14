-- 0002_rls_and_functions.sql
-- Row Level Security Policies & Atomic Check-in RPC

-- Helper: check if authenticated user holds one of the allowed roles
CREATE OR REPLACE FUNCTION public.has_any_role(allowed_roles text[])
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles ur
    JOIN public.profiles p ON p.id = ur.user_id
    WHERE ur.user_id = auth.uid()
      AND p.is_active = true
      AND ur.role = ANY(allowed_roles)
  );
$$;

-- Enable RLS on all 19 tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_schedule ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exhibitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exhibitors_directory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buffet_ticket_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buffet_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buffet_order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.buffet_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.runners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.checkin_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- profiles & user_roles
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.has_any_role(ARRAY['admin']));

CREATE POLICY "Admin manages profiles" ON public.profiles
  FOR ALL USING (public.has_any_role(ARRAY['admin']))
  WITH CHECK (public.has_any_role(ARRAY['admin']));

CREATE POLICY "Users can read own roles" ON public.user_roles
  FOR SELECT USING (auth.uid() = user_id OR public.has_any_role(ARRAY['admin']));

CREATE POLICY "Admin manages user_roles" ON public.user_roles
  FOR ALL USING (public.has_any_role(ARRAY['admin']))
  WITH CHECK (public.has_any_role(ARRAY['admin']));

-- Public readable content tables
CREATE POLICY "Public reads event_settings" ON public.event_settings
  FOR SELECT USING (true);
CREATE POLICY "Admin updates event_settings" ON public.event_settings
  FOR ALL USING (public.has_any_role(ARRAY['admin']))
  WITH CHECK (public.has_any_role(ARRAY['admin']));

CREATE POLICY "Public reads published activities" ON public.activities
  FOR SELECT USING (is_published = true OR public.has_any_role(ARRAY['admin', 'content_editor']));
CREATE POLICY "Editors manage activities" ON public.activities
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor']));

CREATE POLICY "Public reads event_schedule" ON public.event_schedule
  FOR SELECT USING (true);
CREATE POLICY "Editors manage event_schedule" ON public.event_schedule
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor']));

CREATE POLICY "Public reads published directory" ON public.exhibitors_directory
  FOR SELECT USING (is_published = true OR public.has_any_role(ARRAY['admin', 'content_editor', 'registration_manager']));
CREATE POLICY "Staff manages directory" ON public.exhibitors_directory
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor', 'registration_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor', 'registration_manager']));

CREATE POLICY "Public reads confirmed partners" ON public.partners
  FOR SELECT USING ((is_confirmed = true AND is_published = true) OR public.has_any_role(ARRAY['admin', 'content_editor']));
CREATE POLICY "Editors manage partners" ON public.partners
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor']));

CREATE POLICY "Public reads published news" ON public.news
  FOR SELECT USING (is_published = true OR public.has_any_role(ARRAY['admin', 'content_editor']));
CREATE POLICY "Editors manage news" ON public.news
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor']));

CREATE POLICY "Public reads published gallery" ON public.gallery
  FOR SELECT USING (is_published = true OR public.has_any_role(ARRAY['admin', 'content_editor']));
CREATE POLICY "Editors manage gallery" ON public.gallery
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor']));

CREATE POLICY "Public reads media_assets" ON public.media_assets
  FOR SELECT USING (true);
CREATE POLICY "Editors manage media_assets" ON public.media_assets
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor']));

-- Private registration & financial tables (never public readable!)
CREATE POLICY "Staff manages exhibitors" ON public.exhibitors
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'registration_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'registration_manager']));

CREATE POLICY "Staff manages runners" ON public.runners
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'registration_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'registration_manager']));

CREATE POLICY "Public reads active confirmed ticket types" ON public.buffet_ticket_types
  FOR SELECT USING ((is_active = true AND is_price_confirmed = true) OR public.has_any_role(ARRAY['admin', 'payment_manager']));
CREATE POLICY "Admin & payment_manager manage ticket types" ON public.buffet_ticket_types
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'payment_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'payment_manager']));

CREATE POLICY "Finance staff manages buffet_orders" ON public.buffet_orders
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'payment_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'payment_manager']));

CREATE POLICY "Finance staff reads buffet_order_items" ON public.buffet_order_items
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'payment_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'payment_manager']));

CREATE POLICY "Ticket & checkin staff reads buffet_tickets" ON public.buffet_tickets
  FOR SELECT USING (public.has_any_role(ARRAY['admin', 'payment_manager', 'checkin_staff']));
CREATE POLICY "Finance staff updates buffet_tickets" ON public.buffet_tickets
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'payment_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'payment_manager']));

CREATE POLICY "Finance staff manages payment_transactions" ON public.payment_transactions
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'payment_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'payment_manager']));

CREATE POLICY "Checkin staff inserts & views checkin_logs" ON public.checkin_logs
  FOR SELECT USING (public.has_any_role(ARRAY['admin', 'checkin_staff']));
CREATE POLICY "Checkin staff logs scans" ON public.checkin_logs
  FOR INSERT WITH CHECK (public.has_any_role(ARRAY['admin', 'checkin_staff']));

CREATE POLICY "Admin views audit_logs" ON public.audit_logs
  FOR SELECT USING (public.has_any_role(ARRAY['admin']));

-- Atomic Check-in RPC: prevents concurrent duplicate check-ins via row lock
CREATE OR REPLACE FUNCTION public.checkin_buffet_ticket(
  p_ticket_code text,
  p_staff_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_ticket public.buffet_tickets%ROWTYPE;
BEGIN
  IF NOT public.has_any_role(ARRAY['admin', 'checkin_staff']) THEN
    RETURN jsonb_build_object('ok', false, 'result', 'unauthorized', 'message', 'Không có quyền check-in');
  END IF;

  SELECT * INTO v_ticket
  FROM public.buffet_tickets
  WHERE ticket_code = p_ticket_code
  FOR UPDATE;

  IF NOT FOUND THEN
    INSERT INTO public.checkin_logs (ticket_id, staff_id, result, notes)
    VALUES (NULL, p_staff_id, 'not_found', 'Ticket code not found: ' || p_ticket_code);
    RETURN jsonb_build_object('ok', false, 'result', 'not_found', 'message', 'Không tìm thấy mã vé');
  END IF;

  IF v_ticket.status = 'checked_in' THEN
    INSERT INTO public.checkin_logs (ticket_id, staff_id, result, notes)
    VALUES (v_ticket.id, p_staff_id, 'duplicate', 'Already checked in at ' || COALESCE(v_ticket.checked_in_at::text, 'unknown'));
    RETURN jsonb_build_object(
      'ok', false,
      'result', 'duplicate',
      'message', 'Vé đã được check-in trước đó',
      'checked_in_at', v_ticket.checked_in_at,
      'holder_name', v_ticket.holder_name
    );
  END IF;

  IF v_ticket.status <> 'issued' THEN
    INSERT INTO public.checkin_logs (ticket_id, staff_id, result, notes)
    VALUES (v_ticket.id, p_staff_id, 'invalid_status', 'Invalid status: ' || v_ticket.status);
    RETURN jsonb_build_object(
      'ok', false,
      'result', 'invalid_status',
      'message', 'Trạng thái vé không hợp lệ để check-in: ' || v_ticket.status
    );
  END IF;

  UPDATE public.buffet_tickets
  SET status = 'checked_in',
      checked_in_at = now()
  WHERE id = v_ticket.id;

  INSERT INTO public.checkin_logs (ticket_id, staff_id, result, notes)
  VALUES (v_ticket.id, p_staff_id, 'success', 'Checked in successfully');

  RETURN jsonb_build_object(
    'ok', true,
    'result', 'success',
    'message', 'Check-in thành công',
    'ticket_code', v_ticket.ticket_code,
    'holder_name', v_ticket.holder_name
  );
END;
$$;
