create table public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  suburb text,
  service text,
  message text not null,
  source text default 'website',
  created_at timestamptz not null default now()
);

alter table public.contact_enquiries enable row level security;

create policy "Anyone can submit an enquiry"
on public.contact_enquiries
for insert
to anon, authenticated
with check (true);

create policy "Authenticated staff can view enquiries"
on public.contact_enquiries
for select
to authenticated
using (true);

create index contact_enquiries_created_at_idx on public.contact_enquiries (created_at desc);