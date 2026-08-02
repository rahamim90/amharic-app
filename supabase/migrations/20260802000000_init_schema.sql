-- Phase 1 (plan section 9): core content + per-user schema.
-- RLS policies live in the next migration (20260802000001_rls_policies.sql) —
-- kept separate so schema and access-control are each easy to review alone.

create extension if not exists pgcrypto;
create extension if not exists pg_trgm;

-- ============================================================
-- Content tables (admin/editor authored, publicly readable once published)
-- ============================================================

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  source_lang text not null check (source_lang in ('he', 'en')),
  target_lang text not null check (target_lang in ('am')),
  title text not null,
  description text not null default '',
  is_published boolean not null default false
);

create table public.units (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  order_index int not null,
  title text not null,
  description text not null default '',
  icon text
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references public.units (id) on delete cascade,
  order_index int not null,
  title text not null,
  lesson_type text not null check (lesson_type in ('vocab', 'grammar', 'fidel', 'review')),
  estimated_minutes int not null default 5,
  xp_reward int not null default 10,
  is_published boolean not null default false
);

-- media_assets before words/fidel_characters/exercises: they reference it.
create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('audio', 'image', 'video')),
  storage_bucket text not null,
  storage_path text not null,
  source text not null check (source in ('tts', 'native_speaker', 'stock')),
  speed text check (speed in ('normal', 'slow')),
  status text not null default 'draft' check (status in ('draft', 'pending_review', 'approved', 'rejected')),
  reviewed_by uuid references auth.users (id),
  reviewed_at timestamptz,
  tts_provider text,
  tts_voice text,
  created_at timestamptz not null default now()
);

-- exercise_type is a free string and content is opaque jsonb on purpose
-- (plan section 10): new exercise types are added by registering a
-- renderer + validator in the client, never by migrating this table.
create table public.exercises (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  order_index int not null,
  exercise_type text not null,
  content jsonb not null default '{}'::jsonb,
  difficulty int not null default 1
);

create table public.words (
  id uuid primary key default gen_random_uuid(),
  amharic_fidel text not null,
  translit_latin text not null,
  translit_hebrew text not null,
  translation_he text not null,
  translation_en text,
  part_of_speech text,
  context_tag text check (context_tag in ('formal', 'casual', 'friendly', 'family')),
  audio_normal_id uuid references public.media_assets (id),
  audio_slow_id uuid references public.media_assets (id),
  notes text
);

create table public.lesson_words (
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  word_id uuid not null references public.words (id) on delete cascade,
  primary key (lesson_id, word_id)
);

create table public.fidel_characters (
  id uuid primary key default gen_random_uuid(),
  glyph text not null,
  base_family text not null,
  vowel_order int not null check (vowel_order between 1 and 7),
  sound_latin text not null,
  sound_hebrew text not null,
  audio_id uuid references public.media_assets (id)
);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  description text not null default '',
  icon text
);

-- ============================================================
-- Admin/editor role
-- ============================================================

create table public.admin_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin', 'editor'))
);

-- security definer so RLS policies on other tables can call this without
-- needing their own read access to admin_roles.
create function public.is_admin(uid uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admin_roles
    where user_id = uid
  );
$$;

-- ============================================================
-- Per-user tables (RLS: user_id = auth.uid() only, see next migration)
-- ============================================================

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '',
  interface_lang text not null default 'he' check (interface_lang in ('he', 'en')),
  target_track text not null default 'am_for_he' check (target_track in ('am_for_he', 'am_for_en')),
  level text not null default 'beginner' check (level in ('beginner', 'elementary', 'intermediate')),
  daily_goal_minutes int not null default 5,
  created_at timestamptz not null default now()
);

create table public.user_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  score int not null default 0,
  attempts int not null default 0,
  last_practiced_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table public.user_exercise_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  exercise_id uuid not null references public.exercises (id) on delete cascade,
  is_correct boolean not null,
  answer_given jsonb,
  attempted_at timestamptz not null default now()
);

create table public.user_word_srs (
  user_id uuid not null references auth.users (id) on delete cascade,
  word_id uuid not null references public.words (id) on delete cascade,
  ease_factor numeric not null default 2.5,
  interval_days int not null default 0,
  next_review_at timestamptz not null default now(),
  correct_streak int not null default 0,
  primary key (user_id, word_id)
);

create table public.streaks (
  user_id uuid primary key references auth.users (id) on delete cascade,
  current_streak int not null default 0,
  longest_streak int not null default 0,
  last_active_date date,
  freeze_available int not null default 1
);

create table public.xp_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  amount int not null,
  reason text not null,
  created_at timestamptz not null default now()
);

create table public.user_hearts (
  user_id uuid primary key references auth.users (id) on delete cascade,
  current_hearts int not null default 5,
  max_hearts int not null default 5,
  last_refill_at timestamptz not null default now()
);

create table public.user_achievements (
  user_id uuid not null references auth.users (id) on delete cascade,
  achievement_id uuid not null references public.achievements (id) on delete cascade,
  earned_at timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

-- ============================================================
-- Indexes (plan section 9)
-- ============================================================

create index units_course_order_idx on public.units (course_id, order_index);
create index lessons_unit_order_idx on public.lessons (unit_id, order_index);
create index exercises_lesson_order_idx on public.exercises (lesson_id, order_index);
create index media_assets_status_idx on public.media_assets (status);

create index words_translation_he_trgm_idx on public.words using gin (translation_he gin_trgm_ops);
create index words_translit_hebrew_trgm_idx on public.words using gin (translit_hebrew gin_trgm_ops);
create index words_amharic_fidel_trgm_idx on public.words using gin (amharic_fidel gin_trgm_ops);

create index xp_events_user_idx on public.xp_events (user_id, created_at);
create index user_word_srs_due_idx on public.user_word_srs (user_id, next_review_at);

-- ============================================================
-- New-user bootstrap: create profile/streak/hearts rows on signup so the
-- client never has to (avoids a race between signup and first read).
-- ============================================================

create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id);
  insert into public.streaks (user_id) values (new.id);
  insert into public.user_hearts (user_id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
