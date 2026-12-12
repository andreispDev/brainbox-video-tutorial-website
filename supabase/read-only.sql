-- Protect the reviews table. Safe to run more than once.
-- Run in Supabase: Dashboard > SQL Editor > New query > paste > Run.
--
-- The anon key in the app is public by design. These rules decide what it can do:
-- anyone can read and add topics, nobody can edit or delete them from the app.

alter table public.reviews enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where tablename = 'reviews' and cmd = 'SELECT') then
    create policy "Anyone can read reviews" on public.reviews for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename = 'reviews' and cmd = 'INSERT') then
    create policy "Anyone can add reviews" on public.reviews for insert with check (true);
  end if;
end $$;

-- List any policy that still allows edits or deletes, so you can remove it by name:
select policyname, cmd from pg_policies
where tablename = 'reviews' and cmd in ('UPDATE', 'DELETE', 'ALL');

-- Length and link checks for new rows (NOT VALID leaves existing rows untouched).
alter table public.reviews drop constraint if exists reviews_topic_length;
alter table public.reviews add constraint reviews_topic_length
  check (char_length(topic) between 1 and 2000) not valid;

alter table public.reviews drop constraint if exists reviews_link_http;
alter table public.reviews add constraint reviews_link_http
  check (link is null or link = '' or link ~* '^https?://') not valid;
