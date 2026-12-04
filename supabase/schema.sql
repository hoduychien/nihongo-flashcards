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
