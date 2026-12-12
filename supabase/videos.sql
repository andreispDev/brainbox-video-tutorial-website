-- Lessons (YouTube videos) for BrainBox Reviewer.
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- Anyone can read and add videos (no accounts), the same as the reviews table.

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

create policy "Anyone can add videos"
  on public.videos for insert
  with check (true);
