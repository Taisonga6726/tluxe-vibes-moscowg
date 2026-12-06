ALTER TABLE public.services
  ADD COLUMN number integer,
  ADD COLUMN for_whom text NOT NULL DEFAULT '',
  ADD COLUMN for_what text NOT NULL DEFAULT '',
  ADD COLUMN task text NOT NULL DEFAULT '',
  ADD COLUMN creates text NOT NULL DEFAULT '',
  ADD COLUMN client_gets text NOT NULL DEFAULT '',
  ADD COLUMN is_active boolean NOT NULL DEFAULT true;

CREATE INDEX services_active_number_idx ON public.services (is_active, number);
CREATE INDEX IF NOT EXISTS cases_service_id_idx ON public.cases (service_id);

COMMENT ON COLUMN public.services.category IS 'DEPRECATED: the catalog no longer uses categories';
COMMENT ON COLUMN public.services.benefits IS 'DEPRECATED: replaced by for_whom/for_what/task/creates/client_gets';
COMMENT ON COLUMN public.services.case_screenshots IS 'DEPRECATED: case media lives in public.cases';
COMMENT ON COLUMN public.services.case_video_url IS 'DEPRECATED: case media lives in public.cases';