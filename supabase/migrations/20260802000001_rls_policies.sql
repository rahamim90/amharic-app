-- Phase 1 (plan section 9): Row Level Security for every table created in
-- 20260802000000_init_schema.sql.
--
-- Note on `units`/`words`/`fidel_characters`/`achievements`: the schema
-- doesn't give these their own is_published flag (only `courses` and
-- `lessons` have one). They're reference/catalog content rather than
-- course-flow content, so they're publicly readable once entered by an
-- admin; `units` visibility instead follows its parent course, and
-- `lessons`/`exercises` visibility follows the full course→unit→lesson
-- publish chain.

alter table public.courses enable row level security;
alter table public.units enable row level security;
alter table public.lessons enable row level security;
alter table public.exercises enable row level security;
alter table public.words enable row level security;
alter table public.lesson_words enable row level security;
alter table public.fidel_characters enable row level security;
alter table public.achievements enable row level security;
alter table public.media_assets enable row level security;
alter table public.admin_roles enable row level security;

alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.user_exercise_attempts enable row level security;
alter table public.user_word_srs enable row level security;
alter table public.streaks enable row level security;
alter table public.xp_events enable row level security;
alter table public.user_hearts enable row level security;
alter table public.user_achievements enable row level security;

-- ============================================================
-- Content tables
-- ============================================================

create policy "public read published courses" on public.courses
  for select using (is_published or public.is_admin(auth.uid()));
create policy "admin write courses" on public.courses
  for insert with check (public.is_admin(auth.uid()));
create policy "admin update courses" on public.courses
  for update using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "admin delete courses" on public.courses
  for delete using (public.is_admin(auth.uid()));

create policy "public read units of published courses" on public.units
  for select using (
    exists (select 1 from public.courses c where c.id = units.course_id and c.is_published)
    or public.is_admin(auth.uid())
  );
create policy "admin write units" on public.units
  for insert with check (public.is_admin(auth.uid()));
create policy "admin update units" on public.units
  for update using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "admin delete units" on public.units
  for delete using (public.is_admin(auth.uid()));

create policy "public read published lessons" on public.lessons
  for select using (
    (
      is_published
      and exists (
        select 1 from public.units u
        join public.courses c on c.id = u.course_id
        where u.id = lessons.unit_id and c.is_published
      )
    )
    or public.is_admin(auth.uid())
  );
create policy "admin write lessons" on public.lessons
  for insert with check (public.is_admin(auth.uid()));
create policy "admin update lessons" on public.lessons
  for update using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "admin delete lessons" on public.lessons
  for delete using (public.is_admin(auth.uid()));

create policy "public read exercises of published lessons" on public.exercises
  for select using (
    exists (
      select 1 from public.lessons l
      join public.units u on u.id = l.unit_id
      join public.courses c on c.id = u.course_id
      where l.id = exercises.lesson_id and l.is_published and c.is_published
    )
    or public.is_admin(auth.uid())
  );
create policy "admin write exercises" on public.exercises
  for insert with check (public.is_admin(auth.uid()));
create policy "admin update exercises" on public.exercises
  for update using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "admin delete exercises" on public.exercises
  for delete using (public.is_admin(auth.uid()));

create policy "public read words" on public.words
  for select using (true);
create policy "admin write words" on public.words
  for insert with check (public.is_admin(auth.uid()));
create policy "admin update words" on public.words
  for update using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "admin delete words" on public.words
  for delete using (public.is_admin(auth.uid()));

create policy "public read lesson_words" on public.lesson_words
  for select using (true);
create policy "admin write lesson_words" on public.lesson_words
  for insert with check (public.is_admin(auth.uid()));
create policy "admin delete lesson_words" on public.lesson_words
  for delete using (public.is_admin(auth.uid()));

create policy "public read fidel_characters" on public.fidel_characters
  for select using (true);
create policy "admin write fidel_characters" on public.fidel_characters
  for insert with check (public.is_admin(auth.uid()));
create policy "admin update fidel_characters" on public.fidel_characters
  for update using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "admin delete fidel_characters" on public.fidel_characters
  for delete using (public.is_admin(auth.uid()));

create policy "public read achievements" on public.achievements
  for select using (true);
create policy "admin write achievements" on public.achievements
  for insert with check (public.is_admin(auth.uid()));
create policy "admin update achievements" on public.achievements
  for update using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));
create policy "admin delete achievements" on public.achievements
  for delete using (public.is_admin(auth.uid()));

-- media_assets: no insert/update/delete policy for authenticated users at
-- all — every write goes through the generate-audio / publish-audio Edge
-- Functions using the service_role key, which bypasses RLS entirely
-- (plan section 12). Admins get SELECT on everything to review drafts.
create policy "read approved or admin media" on public.media_assets
  for select using (status = 'approved' or public.is_admin(auth.uid()));

-- admin_roles: readable only by the row's own user (so the client can ask
-- "am I an admin?"); no client write policy — role grants are managed
-- directly in the Supabase dashboard/SQL for MVP, not through the app.
create policy "read own admin role" on public.admin_roles
  for select using (user_id = auth.uid());

-- ============================================================
-- Per-user tables — every policy scoped to user_id = auth.uid()
-- ============================================================

create policy "read own profile" on public.profiles
  for select using (id = auth.uid());
create policy "update own profile" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

create policy "read own progress" on public.user_progress
  for select using (user_id = auth.uid());
create policy "insert own progress" on public.user_progress
  for insert with check (user_id = auth.uid());
create policy "update own progress" on public.user_progress
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Append-only log: select + insert only, no update/delete policy.
create policy "read own exercise attempts" on public.user_exercise_attempts
  for select using (user_id = auth.uid());
create policy "insert own exercise attempts" on public.user_exercise_attempts
  for insert with check (user_id = auth.uid());

create policy "read own word srs" on public.user_word_srs
  for select using (user_id = auth.uid());
create policy "insert own word srs" on public.user_word_srs
  for insert with check (user_id = auth.uid());
create policy "update own word srs" on public.user_word_srs
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "read own streak" on public.streaks
  for select using (user_id = auth.uid());
create policy "update own streak" on public.streaks
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Append-only log: select + insert only, no update/delete policy.
create policy "read own xp events" on public.xp_events
  for select using (user_id = auth.uid());
create policy "insert own xp events" on public.xp_events
  for insert with check (user_id = auth.uid());

create policy "read own hearts" on public.user_hearts
  for select using (user_id = auth.uid());
create policy "update own hearts" on public.user_hearts
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Append-only log: select + insert only, no update/delete policy.
create policy "read own achievements" on public.user_achievements
  for select using (user_id = auth.uid());
create policy "insert own achievements" on public.user_achievements
  for insert with check (user_id = auth.uid());
