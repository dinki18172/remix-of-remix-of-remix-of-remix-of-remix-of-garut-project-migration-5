DO $$ BEGIN
  IF to_regclass('public.ggs_sales') IS NOT NULL THEN
    ALTER TABLE public.ggs_sales ADD COLUMN IF NOT EXISTS discount_id TEXT;
    CREATE INDEX IF NOT EXISTS ggs_sales_discount_id_idx ON public.ggs_sales (discount_id) WHERE discount_id IS NOT NULL;
  END IF;
END $$;
