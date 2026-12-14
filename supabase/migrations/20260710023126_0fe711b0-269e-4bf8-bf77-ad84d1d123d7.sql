
DROP POLICY IF EXISTS "public insert" ON public.registrations;
DROP POLICY IF EXISTS "public update" ON public.registrations;
DROP POLICY IF EXISTS "public delete" ON public.registrations;
DROP POLICY IF EXISTS "insert settings" ON public.form_settings;
DROP POLICY IF EXISTS "update settings" ON public.form_settings;
REVOKE INSERT, UPDATE, DELETE ON public.registrations FROM anon, authenticated;
REVOKE INSERT, UPDATE ON public.form_settings FROM anon, authenticated;
