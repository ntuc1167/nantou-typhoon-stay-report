
CREATE TABLE public.registrations (
  id BIGSERIAL PRIMARY KEY,
  township TEXT NOT NULL,
  school TEXT NOT NULL,
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  stay_count INT NOT NULL DEFAULT 0,
  reason TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.registrations TO anon, authenticated;
GRANT ALL ON public.registrations TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.registrations_id_seq TO anon, authenticated, service_role;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read"   ON public.registrations FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "public insert" ON public.registrations FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "public update" ON public.registrations FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "public delete" ON public.registrations FOR DELETE TO anon, authenticated USING (true);

CREATE TABLE public.form_settings (
  id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  is_open BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.form_settings TO anon, authenticated;
GRANT ALL ON public.form_settings TO service_role;
ALTER TABLE public.form_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read settings"   ON public.form_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "insert settings" ON public.form_settings FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "update settings" ON public.form_settings FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

INSERT INTO public.form_settings (id, is_open) VALUES (1, true) ON CONFLICT DO NOTHING;
