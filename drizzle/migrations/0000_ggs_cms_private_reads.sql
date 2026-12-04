DROP POLICY IF EXISTS "Public reads ggs cms" ON public.ggs_cms;
REVOKE SELECT ON public.ggs_cms FROM anon;
GRANT SELECT ON public.ggs_cms TO authenticated;
GRANT ALL ON public.ggs_cms TO service_role;
CREATE POLICY "Admins read ggs cms" ON public.ggs_cms FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));