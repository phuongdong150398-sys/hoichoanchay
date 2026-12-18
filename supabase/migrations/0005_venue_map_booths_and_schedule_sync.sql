-- 0005_venue_map_booths_and_schedule_sync.sql
-- Non-destructive additive migration for Interactive Venue Booth Map & 3-Day Schedule Sync

-- 1. Extend event_schedule with CMS & registration integration columns
ALTER TABLE public.event_schedule
  ADD COLUMN IF NOT EXISTS day_subtitle text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS category text NOT NULL DEFAULT 'general',
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS registration_form_slug text,
  ADD COLUMN IF NOT EXISTS image_url text;

-- 2. venue_maps table
CREATE TABLE IF NOT EXISTS public.venue_maps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  version integer NOT NULL DEFAULT 1,
  layout_config jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_venue_maps_updated_at ON public.venue_maps;
CREATE TRIGGER trg_venue_maps_updated_at
  BEFORE UPDATE ON public.venue_maps
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 3. booths table (normalized coordinates 0..1000 x 0..640 on SVG canvas)
CREATE TABLE IF NOT EXISTS public.booths (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  venue_map_id uuid NOT NULL REFERENCES public.venue_maps(id) ON DELETE CASCADE,
  booth_code text NOT NULL UNIQUE,
  booth_group text NOT NULL DEFAULT 'A' CHECK (booth_group IN ('A', 'B', 'SPECIAL')),
  width_m numeric(4, 2) NOT NULL DEFAULT 3.00,
  depth_m numeric(4, 2) NOT NULL DEFAULT 3.00,
  position_x integer NOT NULL DEFAULT 0,
  position_y integer NOT NULL DEFAULT 0,
  booth_status text NOT NULL DEFAULT 'pending' CHECK (
    booth_status IN ('available', 'pending', 'reserved', 'occupied', 'unavailable')
  ),
  needs_verification boolean NOT NULL DEFAULT true,
  status_note text NOT NULL DEFAULT '',
  exhibitor_id uuid REFERENCES public.exhibitors(id) ON DELETE SET NULL,
  public_name text NOT NULL DEFAULT '',
  public_category text NOT NULL DEFAULT '',
  public_description text NOT NULL DEFAULT '',
  public_logo_url text,
  public_image_url text,
  is_public_profile boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_booths_status ON public.booths(booth_status);
CREATE INDEX IF NOT EXISTS idx_booths_group ON public.booths(booth_group);

DROP TRIGGER IF EXISTS trg_booths_updated_at ON public.booths;
CREATE TRIGGER trg_booths_updated_at
  BEFORE UPDATE ON public.booths
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. booth_applications table (protected applicant linkage)
CREATE TABLE IF NOT EXISTS public.booth_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booth_id uuid REFERENCES public.booths(id) ON DELETE SET NULL,
  exhibitor_id uuid REFERENCES public.exhibitors(id) ON DELETE CASCADE,
  requested_booth_code text NOT NULL,
  application_status text NOT NULL DEFAULT 'pending' CHECK (
    application_status IN ('pending', 'approved', 'rejected', 'cancelled')
  ),
  notes text NOT NULL DEFAULT '',
  submitted_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  reviewed_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_booth_apps_code ON public.booth_applications(requested_booth_code, application_status);

-- Ensure at most one approved application per booth_code simultaneously
CREATE UNIQUE INDEX IF NOT EXISTS idx_unique_approved_booth_app
  ON public.booth_applications(requested_booth_code)
  WHERE application_status = 'approved';

-- 5. RLS & Grants
ALTER TABLE public.venue_maps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booths ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booth_applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public reads published venue_maps" ON public.venue_maps;
CREATE POLICY "Public reads published venue_maps" ON public.venue_maps
  FOR SELECT USING (status = 'published' OR public.has_any_role(ARRAY['admin', 'content_editor', 'registration_manager']));

DROP POLICY IF EXISTS "Staff manages venue_maps" ON public.venue_maps;
CREATE POLICY "Staff manages venue_maps" ON public.venue_maps
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'content_editor', 'registration_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'content_editor', 'registration_manager']));

DROP POLICY IF EXISTS "Public reads booths" ON public.booths;
CREATE POLICY "Public reads booths" ON public.booths
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Staff manages booths" ON public.booths;
CREATE POLICY "Staff manages booths" ON public.booths
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'registration_manager', 'content_editor']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'registration_manager', 'content_editor']));

DROP POLICY IF EXISTS "Staff manages booth_applications" ON public.booth_applications;
CREATE POLICY "Staff manages booth_applications" ON public.booth_applications
  FOR ALL USING (public.has_any_role(ARRAY['admin', 'registration_manager']))
  WITH CHECK (public.has_any_role(ARRAY['admin', 'registration_manager']));

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON public.venue_maps, public.booths, public.booth_applications TO service_role;
GRANT SELECT ON public.venue_maps, public.booths TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.venue_maps, public.booths, public.booth_applications TO authenticated;
