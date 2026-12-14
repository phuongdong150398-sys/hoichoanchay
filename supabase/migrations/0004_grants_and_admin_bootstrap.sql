-- 0004_grants_and_admin_bootstrap.sql
-- Ensure PostgreSQL schema/table/sequence/function privileges are granted
-- (Row Level Security remains strictly enforced on every table!)

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO authenticated;

GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO anon;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon;

-- Ensure existing auth users (e.g. phuongdongmi4@gmail.com) have profile + admin role
INSERT INTO public.profiles (id, full_name, email, is_active)
SELECT id, COALESCE(raw_user_meta_data->>'full_name', 'Admin Genkan Vegan'), email, true
FROM auth.users
WHERE email = 'phuongdongmi4@gmail.com'
ON CONFLICT (id) DO UPDATE SET is_active = true;

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'
FROM auth.users
WHERE email = 'phuongdongmi4@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;
