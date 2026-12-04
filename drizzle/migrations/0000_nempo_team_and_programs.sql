CREATE TABLE public.profiles (id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE, username text NOT NULL UNIQUE, display_name text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_members (user_id uuid PRIMARY KEY, active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_access_roles (user_id uuid PRIMARY KEY, role text NOT NULL DEFAULT 'member');
CREATE TABLE public.team_people (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, position text NOT NULL DEFAULT '', joined_on date, status text NOT NULL DEFAULT 'active', created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_private_details (id uuid PRIMARY KEY REFERENCES public.team_people(id) ON DELETE CASCADE, address text NOT NULL DEFAULT '', birth_date date, email text NOT NULL DEFAULT '', phone text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_tasks (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title text NOT NULL, description text NOT NULL DEFAULT '', due_on date, person_id uuid REFERENCES public.team_people(id) ON DELETE SET NULL, priority text NOT NULL DEFAULT 'normal', status text NOT NULL DEFAULT 'todo', created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_kpis (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title text NOT NULL, person_id uuid REFERENCES public.team_people(id) ON DELETE SET NULL, period text NOT NULL DEFAULT '', target numeric NOT NULL DEFAULT 0, actual numeric NOT NULL DEFAULT 0, unit text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_documents (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title text NOT NULL DEFAULT '', category text NOT NULL DEFAULT '', file_name text NOT NULL, file_path text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_messages (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), author text NOT NULL DEFAULT '', body text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_events (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title text NOT NULL, starts_at timestamptz NOT NULL, ends_at timestamptz, location text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '', person_id uuid REFERENCES public.team_people(id) ON DELETE SET NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_payroll (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), person_id uuid NOT NULL REFERENCES public.team_people(id) ON DELETE CASCADE, period text NOT NULL, base_amount numeric NOT NULL DEFAULT 0, allowance numeric NOT NULL DEFAULT 0, deduction numeric NOT NULL DEFAULT 0, status text NOT NULL DEFAULT 'pending', paid_on date, notes text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_certificates (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), person_id uuid NOT NULL REFERENCES public.team_people(id) ON DELETE CASCADE, title text NOT NULL DEFAULT '', issuer text NOT NULL DEFAULT '', issued_on date, file_name text NOT NULL, file_path text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_base_prices (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), sort_order integer NOT NULL DEFAULT 0, category text NOT NULL DEFAULT '', item text NOT NULL DEFAULT '', details text NOT NULL DEFAULT '', price numeric, unit text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_client_packages (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, client text NOT NULL DEFAULT '', pax integer NOT NULL, total numeric NOT NULL DEFAULT 0, facilities jsonb NOT NULL DEFAULT '[]'::jsonb, options jsonb NOT NULL DEFAULT '[]'::jsonb, access_hash text NOT NULL UNIQUE, active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_worksheet_settings (id uuid PRIMARY KEY, data jsonb NOT NULL DEFAULT '{}'::jsonb, updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.team_worksheet_backups (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), payload jsonb NOT NULL, reason text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.donasi_bibit (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), kode text NOT NULL UNIQUE, nama text NOT NULL, whatsapp text NOT NULL, jenis_bibit text NOT NULL, jumlah integer NOT NULL, catatan text, status text NOT NULL DEFAULT 'terdaftar', lokasi_tanam text, catatan_tim text, dibuat timestamptz NOT NULL DEFAULT now(), diperbarui timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.ggs_cms (key text PRIMARY KEY, data jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.ggs_sales (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), studio text NOT NULL, customer text NOT NULL DEFAULT '', items jsonb NOT NULL, total numeric NOT NULL, paid numeric NOT NULL, payment text NOT NULL, note text NOT NULL DEFAULT '', staff_id text NOT NULL DEFAULT '', discount_id text, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX ggs_sales_discount_id_idx ON public.ggs_sales (discount_id) WHERE discount_id IS NOT NULL;
CREATE TABLE public.lomba_pendaftaran (id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, lomba_slug text NOT NULL, kategori text NOT NULL, nama_lengkap text NOT NULL, usia integer NOT NULL, asal text, alamat text NOT NULL, whatsapp text NOT NULL, musik_path text NOT NULL, musik_nama text NOT NULL, musik_mime text NOT NULL, foto_path text NOT NULL, foto_mime text NOT NULL, biaya integer, gelombang integer, catatan text, status text NOT NULL DEFAULT 'menunggu_bayar', created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.page_content (key text PRIMARY KEY, data jsonb NOT NULL DEFAULT '{}'::jsonb, updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.portfolio_events (id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, slug text NOT NULL UNIQUE, name text NOT NULL, start_date date NOT NULL, end_date date, location text NOT NULL DEFAULT '', category text NOT NULL DEFAULT '', badge text NOT NULL DEFAULT '', image_url text, thumb_url text, link text, builtin_poster text, active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.raksa_titik_sampah (place_id text PRIMARY KEY, nama text NOT NULL, jenis text NOT NULL, lat double precision NOT NULL, lng double precision NOT NULL, alamat text NOT NULL DEFAULT '', maps_url text NOT NULL DEFAULT '', diperbarui timestamptz NOT NULL DEFAULT now());
CREATE INDEX ON public.team_tasks (person_id); CREATE INDEX ON public.team_kpis (person_id); CREATE INDEX ON public.team_events (person_id); CREATE INDEX ON public.team_payroll (person_id); CREATE INDEX ON public.team_certificates (person_id);

DO $$ DECLARE t text; BEGIN
  FOREACH t IN ARRAY ARRAY['profiles','team_members','team_access_roles','team_people','team_private_details','team_tasks','team_kpis','team_documents','team_messages','team_events','team_payroll','team_certificates','team_base_prices','team_client_packages','team_worksheet_settings','team_worksheet_backups','donasi_bibit','ggs_cms','ggs_sales','lomba_pendaftaran','page_content','portfolio_events','raksa_titik_sampah'] LOOP
    EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON public.%I TO authenticated', t);
    EXECUTE format('GRANT ALL ON public.%I TO service_role', t);
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
  END LOOP;
END $$;
GRANT SELECT ON public.ggs_cms, public.page_content, public.portfolio_events, public.raksa_titik_sampah TO anon;

CREATE OR REPLACE FUNCTION public.is_team_member() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.team_members WHERE user_id = auth.uid() AND active) $$;
CREATE OR REPLACE FUNCTION public.is_team_manager() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.team_members m JOIN public.team_access_roles r ON r.user_id = m.user_id WHERE m.user_id = auth.uid() AND m.active AND r.role = 'manager') $$;
REVOKE EXECUTE ON FUNCTION public.is_team_member() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_team_manager() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_team_member(), public.is_team_manager() TO authenticated, service_role;

CREATE POLICY "Own profile or team reads" ON public.profiles FOR SELECT TO authenticated USING (id = (select auth.uid()) OR (select public.is_team_member()));
CREATE POLICY "Own profile update" ON public.profiles FOR UPDATE TO authenticated USING (id = (select auth.uid())) WITH CHECK (id = (select auth.uid()));
CREATE POLICY "Own membership or managers" ON public.team_members FOR SELECT TO authenticated USING (user_id = (select auth.uid()) OR (select public.is_team_manager()));
CREATE POLICY "Own role or managers" ON public.team_access_roles FOR SELECT TO authenticated USING (user_id = (select auth.uid()) OR (select public.is_team_manager()));
DO $$ DECLARE t text; BEGIN
  FOREACH t IN ARRAY ARRAY['team_people','team_tasks','team_kpis','team_documents','team_messages','team_events','team_certificates','team_base_prices','team_client_packages','team_worksheet_settings'] LOOP
    EXECUTE format('CREATE POLICY "Team members manage" ON public.%I FOR ALL TO authenticated USING ((select public.is_team_member())) WITH CHECK ((select public.is_team_member()))', t);
  END LOOP;
  FOREACH t IN ARRAY ARRAY['team_payroll','team_private_details'] LOOP
    EXECUTE format('CREATE POLICY "Team managers manage" ON public.%I FOR ALL TO authenticated USING ((select public.is_team_manager())) WITH CHECK ((select public.is_team_manager()))', t);
  END LOOP;
END $$;
CREATE POLICY "Managers read backups" ON public.team_worksheet_backups FOR SELECT TO authenticated USING ((select public.is_team_manager()));
CREATE POLICY "Admins manage donasi" ON public.donasi_bibit FOR ALL TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Public reads ggs cms" ON public.ggs_cms FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage lomba" ON public.lomba_pendaftaran FOR ALL TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Public reads page content" ON public.page_content FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins write page content" ON public.page_content FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update page content" ON public.page_content FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete page content" ON public.page_content FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Public reads active portfolio" ON public.portfolio_events FOR SELECT TO anon, authenticated USING (active OR (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins insert portfolio" ON public.portfolio_events FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins update portfolio" ON public.portfolio_events FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins delete portfolio" ON public.portfolio_events FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Public reads titik sampah" ON public.raksa_titik_sampah FOR SELECT TO anon, authenticated USING (true);

CREATE OR REPLACE FUNCTION public.hidden_portfolio_event_keys() RETURNS text[] LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT coalesce(array_agg(k), '{}') FROM (SELECT slug AS k FROM public.portfolio_events WHERE NOT active UNION SELECT builtin_poster FROM public.portfolio_events WHERE NOT active AND builtin_poster IS NOT NULL) s $$;
GRANT EXECUTE ON FUNCTION public.hidden_portfolio_event_keys() TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.cek_donasi_bibit(_kode text) RETURNS TABLE(kode text, nama text, jenis_bibit text, jumlah integer, status text, lokasi_tanam text, catatan_tim text, dibuat timestamptz, diperbarui timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT d.kode, d.nama, d.jenis_bibit, d.jumlah, d.status, d.lokasi_tanam, d.catatan_tim, d.dibuat, d.diperbarui FROM public.donasi_bibit d WHERE upper(d.kode) = upper(trim(_kode)) LIMIT 1 $$;
CREATE OR REPLACE FUNCTION public.peringkat_donasi_bibit(_batas integer DEFAULT 10) RETURNS TABLE(peringkat bigint, nama text, jumlah bigint, donasi bigint, terakhir timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT row_number() OVER (ORDER BY sum(jumlah) DESC, max(dibuat) ASC), left(min(nama), 1) || repeat('*', greatest(length(min(nama)) - 1, 0)), sum(jumlah), count(*), max(dibuat)
  FROM public.donasi_bibit GROUP BY whatsapp ORDER BY sum(jumlah) DESC, max(dibuat) ASC LIMIT least(greatest(coalesce(_batas, 10), 1), 50) $$;
CREATE OR REPLACE FUNCTION public.ringkasan_donasi_bibit() RETURNS TABLE(total_bibit bigint, total_donasi bigint, total_donor bigint)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT coalesce(sum(jumlah), 0), count(*), count(DISTINCT whatsapp) FROM public.donasi_bibit $$;
GRANT EXECUTE ON FUNCTION public.cek_donasi_bibit(text), public.peringkat_donasi_bibit(integer), public.ringkasan_donasi_bibit() TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.open_team_client_package(code text) RETURNS TABLE(id uuid, name text, client text, pax integer, total numeric, facilities jsonb, options jsonb)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, extensions
AS $$ SELECT p.id, p.name, p.client, p.pax, p.total, p.facilities, p.options FROM public.team_client_packages p WHERE p.active AND p.access_hash = encode(extensions.digest(trim(code), 'sha256'), 'hex') LIMIT 1 $$;
GRANT EXECUTE ON FUNCTION public.open_team_client_package(text) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.capture_team_worksheet_backup(reason_text text DEFAULT '') RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$ DECLARE new_id uuid; BEGIN
  INSERT INTO public.team_worksheet_backups (payload, reason) VALUES (jsonb_build_object(
    'format', 'nempo-team-worksheet', 'version', 1, 'createdAt', to_char(now() AT TIME ZONE 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'),
    'prices', coalesce((SELECT jsonb_agg(jsonb_build_object('id', id, 'sort_order', sort_order, 'category', category, 'item', item, 'details', details, 'price', price, 'unit', unit, 'notes', notes,
        'created_at', to_char(created_at AT TIME ZONE 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'), 'updated_at', to_char(updated_at AT TIME ZONE 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')) ORDER BY sort_order) FROM public.team_base_prices), '[]'::jsonb),
    'packages', coalesce((SELECT jsonb_agg(jsonb_build_object('id', id, 'name', name, 'client', client, 'pax', pax, 'total', total, 'facilities', facilities, 'access_hash', access_hash, 'active', active,
        'created_at', to_char(created_at AT TIME ZONE 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'), 'options', options) ORDER BY created_at) FROM public.team_client_packages), '[]'::jsonb),
    'settings', coalesce((SELECT data FROM public.team_worksheet_settings ORDER BY updated_at DESC LIMIT 1), '{}'::jsonb)
  ), coalesce(reason_text, '')) RETURNING id INTO new_id;
  RETURN new_id;
END $$;
REVOKE EXECUTE ON FUNCTION public.capture_team_worksheet_backup(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.capture_team_worksheet_backup(text) TO service_role;

CREATE OR REPLACE FUNCTION public.create_team_worksheet_backup() RETURNS uuid
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$ BEGIN
  IF NOT public.is_team_manager() THEN RAISE EXCEPTION 'Pengelola tim diperlukan' USING ERRCODE = '42501'; END IF;
  RETURN public.capture_team_worksheet_backup('manual');
END $$;

CREATE OR REPLACE FUNCTION public.restore_team_worksheet_backup(document jsonb) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$ BEGIN
  IF NOT public.is_team_manager() THEN RAISE EXCEPTION 'Pengelola tim diperlukan' USING ERRCODE = '42501'; END IF;
  IF document->>'format' IS DISTINCT FROM 'nempo-team-worksheet' THEN RAISE EXCEPTION 'Format cadangan tidak dikenal'; END IF;
  PERFORM public.capture_team_worksheet_backup('before-restore');
  DELETE FROM public.team_base_prices WHERE id IS NOT NULL;
  INSERT INTO public.team_base_prices (id, sort_order, category, item, details, price, unit, notes, created_at, updated_at)
    SELECT (p->>'id')::uuid, (p->>'sort_order')::int, p->>'category', p->>'item', p->>'details', (p->>'price')::numeric, p->>'unit', p->>'notes', (p->>'created_at')::timestamptz, (p->>'updated_at')::timestamptz
    FROM jsonb_array_elements(coalesce(document->'prices', '[]')) p;
  DELETE FROM public.team_client_packages WHERE id IS NOT NULL;
  INSERT INTO public.team_client_packages (id, name, client, pax, total, facilities, options, access_hash, active, created_at)
    SELECT (p->>'id')::uuid, p->>'name', p->>'client', (p->>'pax')::int, (p->>'total')::numeric, coalesce(p->'facilities', '[]'), coalesce(p->'options', '[]'), p->>'access_hash', (p->>'active')::boolean, (p->>'created_at')::timestamptz
    FROM jsonb_array_elements(coalesce(document->'packages', '[]')) p;
  INSERT INTO public.team_worksheet_settings (id, data, updated_at) VALUES ('aa3cb908-cc34-43f8-8466-54993d20b805', coalesce(document->'settings', '{}'), now())
    ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now();
END $$;
REVOKE EXECUTE ON FUNCTION public.create_team_worksheet_backup(), public.restore_team_worksheet_backup(jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_team_worksheet_backup(), public.restore_team_worksheet_backup(jsonb) TO authenticated, service_role;

CREATE POLICY "Admins manage event posters" ON storage.objects FOR ALL TO authenticated USING (bucket_id = 'event-posters' AND (select public.has_role((select auth.uid()), 'admin'))) WITH CHECK (bucket_id = 'event-posters' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins manage lomba files" ON storage.objects FOR ALL TO authenticated USING (bucket_id = 'lomba-pendaftaran' AND (select public.has_role((select auth.uid()), 'admin'))) WITH CHECK (bucket_id = 'lomba-pendaftaran' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Team manages team documents" ON storage.objects FOR ALL TO authenticated USING (bucket_id = 'team-documents' AND (select public.is_team_member())) WITH CHECK (bucket_id = 'team-documents' AND (select public.is_team_member()));
CREATE POLICY "Admins read yearbook moments" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'yearbook-moments' AND (select public.has_role((select auth.uid()), 'admin')));