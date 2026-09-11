CREATE TABLE public.guestbook (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  city text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  approved boolean NOT NULL DEFAULT true
);

GRANT SELECT, INSERT ON public.guestbook TO anon;
GRANT SELECT, INSERT ON public.guestbook TO authenticated;
GRANT ALL ON public.guestbook TO service_role;

ALTER TABLE public.guestbook ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Approved entries are public" ON public.guestbook
  FOR SELECT USING (approved = true);

CREATE POLICY "Anyone can sign the guestbook" ON public.guestbook
  FOR INSERT WITH CHECK (
    length(btrim(name)) BETWEEN 1 AND 60
    AND length(btrim(message)) BETWEEN 1 AND 240
    AND (city IS NULL OR length(city) <= 60)
  );
