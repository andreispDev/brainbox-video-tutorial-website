-- Admin posting. Run AFTER read-only.sql. Safe to run more than once.
-- Run in Supabase: Dashboard > SQL Editor > New query > paste > Run.
--
-- Before running:
--   1. Authentication > Sign In / Providers: turn OFF "Allow new users to sign up",
--      so nobody can make their own account.
--   2. Authentication > Users > Add user > Create new user: enter the admin's email
--      and a strong password, and tick "Auto Confirm User".
--   3. Replace admin@example.com below with that email, then run this file.
--
-- Only people listed in public.admins can add, edit or delete topics and videos.
-- Everyone else, signed in or not, can only read.

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);

-- Nobody can read or change the admins list through the app.
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

insert into public.admins (user_id)
select id from auth.users where email = 'admin@example.com'
on conflict do nothing;

-- True when the signed-in user is an admin. Runs with owner rights so it can read
-- public.admins, which visitors can't.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

do $$
declare
  t text;
begin
  foreach t in array array['reviews', 'videos'] loop
    continue when to_regclass('public.' || t) is null;

    -- Signed-in users get write permission on the table; the policies below
    -- then allow it only for admins.
    execute format('grant insert, update, delete on public.%I to authenticated', t);

    execute format('drop policy if exists %I on public.%I', 'Admins can add ' || t, t);
    execute format('drop policy if exists %I on public.%I', 'Admins can edit ' || t, t);
    execute format('drop policy if exists %I on public.%I', 'Admins can delete ' || t, t);

    execute format(
      'create policy %I on public.%I for insert to authenticated with check ((select public.is_admin()))',
      'Admins can add ' || t, t);
    execute format(
      'create policy %I on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))',
      'Admins can edit ' || t, t);
    execute format(
      'create policy %I on public.%I for delete to authenticated using ((select public.is_admin()))',
      'Admins can delete ' || t, t);
  end loop;
end $$;

-- Identity columns need sequence access to insert.
grant usage on all sequences in schema public to authenticated;

-- Check: the admin's email should appear here.
select u.email, a.added_at from public.admins a join auth.users u on u.id = a.user_id;
