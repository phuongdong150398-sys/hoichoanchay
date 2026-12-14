-- 0001_initial_schema.sql
-- GENKAN VEGAN — VEGAN FOOD FAIR 2027
-- Normalized PostgreSQL schema for Supabase

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Shared updated_at trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 1. profiles (linked to auth.users)
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  phone text,
  email text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 2. user_roles
CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (
    role IN ('admin', 'content_editor', 'registration_manager', 'payment_manager', 'checkin_staff')
  ),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

CREATE INDEX idx_user_roles_user_id ON public.user_roles(user_id);

-- 3. event_settings (singleton config row)
CREATE TABLE public.event_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name text NOT NULL,
  theme text NOT NULL,
  slogan text NOT NULL,
  start_at timestamptz NOT NULL,
  end_at timestamptz NOT NULL,
  venue_name text NOT NULL,
  venue_address text NOT NULL,
  is_venue_confirmed boolean NOT NULL DEFAULT false,
  exhibitor_reg_open boolean NOT NULL DEFAULT true,
  buffet_reg_open boolean NOT NULL DEFAULT false,
  runner_reg_open boolean NOT NULL DEFAULT false,
  show_buffet_prices boolean NOT NULL DEFAULT false,
  contact_info jsonb NOT NULL DEFAULT '{}'::jsonb,
  payment_config jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_event_settings_updated_at
  BEFORE UPDATE ON public.event_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. media_assets
CREATE TABLE public.media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  storage_path text NOT NULL UNIQUE,
  public_url text NOT NULL,
  alt_text text NOT NULL DEFAULT '',
  mime_type text NOT NULL,
  size_bytes integer NOT NULL CHECK (size_bytes >= 0),
  width integer,
  height integer,
  uploaded_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 5. activities
CREATE TABLE public.activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  subtitle text NOT NULL DEFAULT '',
  summary text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  time_label text NOT NULL DEFAULT '',
  location_label text NOT NULL DEFAULT '',
  is_tentative boolean NOT NULL DEFAULT true,
  tentative_note text,
  sort_order integer NOT NULL DEFAULT 0,
  cover_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_activities_updated_at
  BEFORE UPDATE ON public.activities
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. event_schedule
CREATE TABLE public.event_schedule (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_date date NOT NULL,
  day_theme text NOT NULL,
  start_time text NOT NULL,
  end_time text,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  activity_id uuid REFERENCES public.activities(id) ON DELETE SET NULL,
  is_tentative boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_event_schedule_date ON public.event_schedule(event_date, sort_order);

CREATE TRIGGER trg_event_schedule_updated_at
  BEFORE UPDATE ON public.event_schedule
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 7. exhibitors
CREATE TABLE public.exhibitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name text NOT NULL,
  representative_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  product_category text NOT NULL,
  booth_count integer NOT NULL CHECK (booth_count >= 1 AND booth_count <= 10),
  support_requirements text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  privacy_consent boolean NOT NULL DEFAULT false CHECK (privacy_consent = true),
  status text NOT NULL DEFAULT 'submitted' CHECK (
    status IN ('submitted', 'under_review', 'need_info', 'approved', 'rejected')
  ),
  admin_notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_exhibitors_status ON public.exhibitors(status);
CREATE INDEX idx_exhibitors_phone_email ON public.exhibitors(phone, email);

CREATE TRIGGER trg_exhibitors_updated_at
  BEFORE UPDATE ON public.exhibitors
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 8. exhibitors_directory
CREATE TABLE public.exhibitors_directory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exhibitor_id uuid REFERENCES public.exhibitors(id) ON DELETE SET NULL,
  display_name text NOT NULL,
  category text NOT NULL,
  booth_number text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  logo_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  is_published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_exhibitors_directory_updated_at
  BEFORE UPDATE ON public.exhibitors_directory
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 9. buffet_ticket_types
CREATE TABLE public.buffet_ticket_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  price_vnd integer NOT NULL CHECK (price_vnd >= 0),
  max_quantity integer CHECK (max_quantity IS NULL OR max_quantity > 0),
  is_active boolean NOT NULL DEFAULT false,
  is_price_confirmed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_buffet_ticket_types_updated_at
  BEFORE UPDATE ON public.buffet_ticket_types
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 10. buffet_orders
CREATE TABLE public.buffet_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code text NOT NULL UNIQUE,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text,
  total_amount_vnd integer NOT NULL CHECK (total_amount_vnd >= 0),
  status text NOT NULL DEFAULT 'pending_payment' CHECK (
    status IN ('pending_payment', 'paid', 'cancelled', 'refunded')
  ),
  payment_method text NOT NULL DEFAULT 'manual_bank' CHECK (
    payment_method IN ('manual_bank', 'gateway')
  ),
  notes text NOT NULL DEFAULT '',
  privacy_consent boolean NOT NULL DEFAULT false CHECK (privacy_consent = true),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_buffet_orders_status ON public.buffet_orders(status);
CREATE INDEX idx_buffet_orders_phone ON public.buffet_orders(customer_phone);

CREATE TRIGGER trg_buffet_orders_updated_at
  BEFORE UPDATE ON public.buffet_orders
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 11. buffet_order_items
CREATE TABLE public.buffet_order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.buffet_orders(id) ON DELETE CASCADE,
  ticket_type_id uuid NOT NULL REFERENCES public.buffet_ticket_types(id) ON DELETE RESTRICT,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_price_vnd integer NOT NULL CHECK (unit_price_vnd >= 0),
  subtotal_vnd integer NOT NULL CHECK (subtotal_vnd >= 0)
);

CREATE INDEX idx_buffet_order_items_order_id ON public.buffet_order_items(order_id);

-- 12. buffet_tickets
CREATE TABLE public.buffet_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.buffet_orders(id) ON DELETE CASCADE,
  ticket_type_id uuid NOT NULL REFERENCES public.buffet_ticket_types(id) ON DELETE RESTRICT,
  ticket_code text NOT NULL UNIQUE,
  qr_token text NOT NULL UNIQUE,
  holder_name text NOT NULL,
  status text NOT NULL DEFAULT 'issued' CHECK (
    status IN ('pending_payment', 'paid', 'issued', 'checked_in', 'cancelled', 'refunded')
  ),
  issued_at timestamptz,
  checked_in_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_buffet_tickets_order_id ON public.buffet_tickets(order_id);
CREATE INDEX idx_buffet_tickets_status ON public.buffet_tickets(status);

CREATE TRIGGER trg_buffet_tickets_updated_at
  BEFORE UPDATE ON public.buffet_tickets
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 13. payment_transactions
CREATE TABLE public.payment_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.buffet_orders(id) ON DELETE CASCADE,
  provider text NOT NULL,
  provider_tx_id text UNIQUE,
  amount_vnd integer NOT NULL CHECK (amount_vnd >= 0),
  status text NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'verified', 'failed', 'refunded')
  ),
  verified_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  verified_at timestamptz,
  raw_payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_payment_tx_order_id ON public.payment_transactions(order_id);

-- 14. runners
CREATE TABLE public.runners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  birth_year integer NOT NULL CHECK (birth_year >= 1930 AND birth_year <= 2022),
  phone text NOT NULL,
  organization text NOT NULL DEFAULT '',
  distance text NOT NULL,
  shirt_size text NOT NULL DEFAULT '',
  emergency_contact_name text NOT NULL,
  emergency_contact_phone text NOT NULL,
  accepted_rules boolean NOT NULL DEFAULT false CHECK (accepted_rules = true),
  guardian_consent boolean NOT NULL DEFAULT false,
  privacy_consent boolean NOT NULL DEFAULT false CHECK (privacy_consent = true),
  status text NOT NULL DEFAULT 'registered' CHECK (
    status IN ('registered', 'confirmed', 'cancelled')
  ),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_runners_distance ON public.runners(distance);
CREATE INDEX idx_runners_phone ON public.runners(phone);

CREATE TRIGGER trg_runners_updated_at
  BEFORE UPDATE ON public.runners
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 15. partners
CREATE TABLE public.partners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  tier text NOT NULL CHECK (tier IN ('organizer', 'co_organizer', 'sponsor', 'media_partner')),
  website_url text,
  logo_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  is_confirmed boolean NOT NULL DEFAULT false,
  is_published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_partners_updated_at
  BEFORE UPDATE ON public.partners
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 16. news
CREATE TABLE public.news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  cover_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  is_published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_news_updated_at
  BEFORE UPDATE ON public.news
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 17. gallery
CREATE TABLE public.gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  media_id uuid NOT NULL REFERENCES public.media_assets(id) ON DELETE CASCADE,
  title text NOT NULL,
  caption text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  is_real_event_photo boolean NOT NULL DEFAULT false,
  is_published boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 18. checkin_logs
CREATE TABLE public.checkin_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid REFERENCES public.buffet_tickets(id) ON DELETE SET NULL,
  staff_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
  result text NOT NULL CHECK (result IN ('success', 'duplicate', 'invalid_status', 'not_found')),
  notes text NOT NULL DEFAULT '',
  scanned_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_checkin_logs_ticket_id ON public.checkin_logs(ticket_id);
CREATE INDEX idx_checkin_logs_scanned_at ON public.checkin_logs(scanned_at DESC);

-- 19. audit_logs
CREATE TABLE public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_audit_logs_entity ON public.audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_logs_created_at ON public.audit_logs(created_at DESC);
