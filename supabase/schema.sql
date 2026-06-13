-- Supabase schema for a zero-cost manga/manhwa reader.
-- Apply in the Supabase SQL editor or via the Supabase CLI.

create extension if not exists pgcrypto;

create table if not exists public.series (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  alt_titles text[] not null default '{}',
  description text,
  cover_url text,
  media_type text not null check (media_type in ('manga', 'manhwa', 'manhua', 'novel')),
  status text not null default 'unknown' check (status in ('ongoing', 'completed', 'hiatus', 'cancelled', 'unknown')),
  genres text[] not null default '{}',
  source_url text,
  source_origin text,
  latest_chapter_number numeric,
  latest_chapter_title text,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  series_id uuid not null references public.series(id) on delete cascade,
  chapter_number numeric not null,
  title text,
  source_url text not null,
  source_origin text,
  image_urls text[] not null default '{}',
  page_count integer generated always as (coalesce(array_length(image_urls, 1), 0)) stored,
  published_at timestamptz,
  scraped_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (series_id, chapter_number)
);

create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  series_id uuid not null references public.series(id) on delete cascade,
  chapter_id uuid references public.chapters(id) on delete set null,
  chapter_number numeric not null default 0,
  page_index integer not null default 0 check (page_index >= 0),
  progress_percent numeric not null default 0 check (progress_percent >= 0 and progress_percent <= 100),
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  unique (user_id, series_id)
);

create index if not exists idx_series_updated_at on public.series(updated_at desc);
create index if not exists idx_chapters_series_number on public.chapters(series_id, chapter_number desc);
create index if not exists idx_progress_user_updated on public.user_progress(user_id, updated_at desc);

alter table public.series enable row level security;
alter table public.chapters enable row level security;
alter table public.user_progress enable row level security;

create policy "Public can read series" on public.series for select using (true);
create policy "Public can read chapters" on public.chapters for select using (true);
create policy "Users read own progress" on public.user_progress for select using (auth.uid() = user_id);
create policy "Users upsert own progress" on public.user_progress for insert with check (auth.uid() = user_id);
create policy "Users update own progress" on public.user_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists touch_series_updated_at on public.series;
create trigger touch_series_updated_at before update on public.series
for each row execute function public.touch_updated_at();

drop trigger if exists touch_progress_updated_at on public.user_progress;
create trigger touch_progress_updated_at before update on public.user_progress
for each row execute function public.touch_updated_at();
