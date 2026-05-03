insert into storage.buckets (id, name, public)
values ('og-images', 'og-images', true)
on conflict (id) do nothing;

create policy "Public can read OG images"
on storage.objects for select
using (bucket_id = 'og-images');
