-- Make the site view-only. Safe to run more than once.
-- Run in Supabase: Dashboard > SQL Editor > New query > paste > Run.
--
-- The anon key in the app is public by design, so these database rules are what
-- actually stop visitors from writing. After this, visitors can only read.
-- You can still add, edit and delete rows in the Supabase dashboard (Table Editor),
-- because the dashboard doesn't go through these rules.

do $$
declare
  t text;
  p record;
begin
  foreach t in array array['reviews', 'videos'] loop
    -- Skip a table that hasn't been created yet.
    continue when to_regclass('public.' || t) is null;

    execute format('alter table public.%I enable row level security', t);

    -- Remove every rule that lets visitors add, edit or delete.
    for p in
      select policyname from pg_policies
      where schemaname = 'public' and tablename = t and cmd <> 'SELECT'
    loop
      execute format('drop policy %I on public.%I', p.policyname, t);
    end loop;

    -- Keep (or create) the rule that lets everyone read.
    if not exists (
      select 1 from pg_policies where schemaname = 'public' and tablename = t and cmd = 'SELECT'
    ) then
      execute format('create policy %I on public.%I for select using (true)', 'Anyone can read ' || t, t);
    end if;

    -- Second lock: visitors' roles lose write permission on the table itself.
    execute format('revoke insert, update, delete, truncate on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- Check: this should list only SELECT rules.
select tablename, policyname, cmd from pg_policies
where schemaname = 'public' and tablename in ('reviews', 'videos')
order by tablename, cmd;
