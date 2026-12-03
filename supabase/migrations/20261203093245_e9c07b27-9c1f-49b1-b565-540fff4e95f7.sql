ALTER TABLE public.leads
  ADD COLUMN IF NOT EXISTS page_path text,
  ADD COLUMN IF NOT EXISTS traffic_source text,
  ADD COLUMN IF NOT EXISTS utm_campaign text,
  ADD COLUMN IF NOT EXISTS became_client boolean NOT NULL DEFAULT false;
CREATE INDEX IF NOT EXISTS leads_traffic_source_idx ON public.leads (traffic_source);
CREATE INDEX IF NOT EXISTS leads_page_path_idx ON public.leads (page_path);