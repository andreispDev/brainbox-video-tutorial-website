-- Lessons (YouTube videos) for BrainBox Reviewer.
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- Optional: lessons from the BrainBox channel load on their own. Use this table only to
-- add older or extra videos yourself. Visitors can only read it; run admin.sql so the admin can post.

create table if not exists public.videos (
  id bigint generated always as identity primary key,
  youtube_id text not null unique check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  title text not null check (char_length(title) between 1 and 200),
  channel text check (char_length(channel) <= 120),
  description text check (char_length(description) <= 4000),
  subject text check (char_length(subject) <= 80),
  created_at timestamptz not null default now()
);

alter table public.videos enable row level security;

create policy "Anyone can read videos"
  on public.videos for select
  using (true);

revoke insert, update, delete, truncate on public.videos from anon;

-- Which exam a hand-posted video is for (empty = the next exam after it was posted).
alter table public.videos add column if not exists exam_date date;
