ALTER TABLE public.ggs_sales
  ADD COLUMN share_type text NOT NULL DEFAULT '',
  ADD COLUMN share_value numeric NOT NULL DEFAULT 0,
  ADD COLUMN share_amount numeric NOT NULL DEFAULT 0;
COMMENT ON COLUMN public.ggs_sales.share_type IS 'Employee revenue share entered by the admin: persen, rupiah, or empty for none';
COMMENT ON COLUMN public.ggs_sales.share_amount IS 'Employee share in rupiah; never part of the customer bill (total)';