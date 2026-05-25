
-- 1. Roles infrastructure
CREATE TYPE public.app_role AS ENUM ('admin', 'staff');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE POLICY "Users can view their own roles"
ON public.user_roles FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage roles"
ON public.user_roles FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- 2. contact_enquiries: staff-only SELECT + validated public INSERT
DROP POLICY IF EXISTS "Authenticated staff can view enquiries" ON public.contact_enquiries;
DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON public.contact_enquiries;

CREATE POLICY "Staff can view enquiries"
ON public.contact_enquiries FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'staff') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can submit a validated enquiry"
ON public.contact_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 200
  AND char_length(email) BETWEEN 3 AND 320
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(message) BETWEEN 1 AND 5000
  AND (phone IS NULL OR char_length(phone) <= 50)
  AND (suburb IS NULL OR char_length(suburb) <= 120)
  AND (service IS NULL OR char_length(service) <= 120)
  AND (source IS NULL OR char_length(source) <= 60)
);

-- 3. blog_topics: staff-only read (internal pipeline)
DROP POLICY IF EXISTS "Public can read topics" ON public.blog_topics;

CREATE POLICY "Staff can read blog topics"
ON public.blog_topics FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'staff') OR public.has_role(auth.uid(), 'admin'));

-- 4. og-images storage bucket: drop broad listing policy.
-- Bucket remains public so files are served via direct public URLs;
-- this only removes the ability to enumerate/list the bucket contents.
DROP POLICY IF EXISTS "Public can read OG images" ON storage.objects;
