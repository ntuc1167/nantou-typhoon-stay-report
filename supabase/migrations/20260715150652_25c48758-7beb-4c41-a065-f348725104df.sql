DROP POLICY IF EXISTS "public read" ON public.registrations;
REVOKE SELECT ON public.registrations FROM anon;