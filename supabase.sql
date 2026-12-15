-- Run once in Supabase: SQL Editor > New query.
create table items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('photo','strip','letter')),
  data jsonb not null,
  created_at timestamptz not null default now()
);
alter table items enable row level security;
create policy "read all" on items for select to anon using (true);
create policy "add all" on items for insert to anon with check (true);
-- Photos and strips can be edited or deleted. Letters cannot (no policy = blocked).
create policy "edit photos" on items for update to anon using (kind in ('photo','strip')) with check (kind in ('photo','strip'));
create policy "delete photos" on items for delete to anon using (kind in ('photo','strip'));
-- Storage bucket for images
insert into storage.buckets (id, name, public) values ('photos','photos',true) on conflict do nothing;
create policy "upload photos" on storage.objects for insert to anon with check (bucket_id = 'photos');
create policy "view photos" on storage.objects for select to anon using (bucket_id = 'photos');
