-- Extensions for scheduling
create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Topics queue
create table public.blog_topics (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  angle text,
  position integer not null default 0,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.blog_topics enable row level security;

create policy "Public can read topics"
  on public.blog_topics for select
  using (true);

-- Generated posts
create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  content text not null,
  category text not null default 'Plumbing',
  status text not null default 'published',
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table public.blog_posts enable row level security;

create policy "Public can read published posts"
  on public.blog_posts for select
  using (status = 'published');

create index blog_posts_published_at_idx on public.blog_posts (published_at desc);
