-- =====================================================================
-- Nihongo Studio — Supabase Database Schema (PostgreSQL + RLS)
-- Chạy toàn bộ script này trong: Supabase Dashboard -> SQL Editor -> New Query
-- =====================================================================

create table if not exists public.user_learning_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  vocab_progress jsonb not null default '{"mastered":{},"bookmarked":{}}'::jsonb,
  kanji_progress jsonb not null default '{"mastered":{},"bookmarked":{}}'::jsonb,
  custom_topics jsonb not null default '[]'::jsonb,
  custom_kanji_decks jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- Bật Row Level Security để mỗi tài khoản chỉ đọc/ghi dữ liệu của chính mình
alter table public.user_learning_data enable row level security;

drop policy if exists "Users can view own learning data" on public.user_learning_data;
create policy "Users can view own learning data"
  on public.user_learning_data
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own learning data" on public.user_learning_data;
create policy "Users can insert own learning data"
  on public.user_learning_data
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own learning data" on public.user_learning_data;
create policy "Users can update own learning data"
  on public.user_learning_data
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);


-- =====================================================================
-- Catalog Tables: Topics, Lessons & Kanji Decks (Public Read-Only RLS)
-- =====================================================================

create table if not exists public.topics (
  id text primary key,
  sort_order integer not null default 0,
  title text not null,
  subtitle text not null,
  level text not null,
  description text not null,
  sticker text not null,
  accent_color text not null,
  hide_kanji boolean not null default false,
  is_kana_studio boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id text primary key,
  topic_id text not null references public.topics(id) on delete cascade,
  lesson_number integer not null,
  sort_order integer not null default 0,
  title text not null,
  subtitle text,
  grammar jsonb not null default '[]'::jsonb,
  grammar_extras jsonb,
  kaiwa jsonb,
  vocab jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_lessons_topic_sort
  on public.lessons (topic_id, sort_order, lesson_number);

create table if not exists public.kanji_decks (
  id text primary key,
  topic_id text references public.topics(id) on delete set null,
  sort_order integer not null default 0,
  title text not null,
  level text not null,
  description text not null,
  accent_color text not null,
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_kanji_decks_topic_sort
  on public.kanji_decks (topic_id, sort_order);

alter table public.topics enable row level security;
alter table public.lessons enable row level security;
alter table public.kanji_decks enable row level security;

create policy "Public can read topics"
  on public.topics for select
  to anon, authenticated
  using (true);

create policy "Public can read lessons"
  on public.lessons for select
  to anon, authenticated
  using (true);

create policy "Public can read kanji decks"
  on public.kanji_decks for select
  to anon, authenticated
  using (true);
