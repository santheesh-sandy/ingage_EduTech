-- ingage EduTech: the whole database setup in one file.
-- Supabase dashboard -> SQL Editor -> New query -> paste ALL of this -> Run. Safe to run again (every step checks first).
-- It creates the tables the site needs, including public.hub_records for the College registration, Career Readiness
-- and Fee payment forms, and makes santheeshthor@gmail.com an admin (create that user first in Authentication -> Users).
-- Generated from supabase/migrations/*.sql by: npm run setup-sql

-- ===================== 20261120090000_learner_data.sql =====================
-- ingage EduTech: learner data on the server (was browser-only), mentor doubts, staff roles, shared chat rate limit.
-- Every table has Row Level Security: learners see only their own rows; staff (mentors/admins) can read all and answer doubts.

-- ---------- staff (mentors and admins) ----------
create table if not exists public.staff (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'mentor' check (role in ('mentor', 'admin')),
  created_at timestamptz not null default now()
);
alter table public.staff enable row level security;
drop policy if exists "staff read own row" on public.staff;
create policy "staff read own row" on public.staff for select to authenticated using (user_id = (select auth.uid()));
-- rows are added by the project owner (SQL editor / service role) only

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.staff s where s.user_id = (select auth.uid()));
$$;
revoke execute on function public.is_staff() from public, anon;
grant execute on function public.is_staff() to authenticated;

-- ---------- learner profile (collected at sign-up, used by the chatbot) ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text check (char_length(full_name) <= 120),
  phone text check (char_length(phone) <= 20),
  situation text check (situation in ('school', 'college', 'graduate', 'working', 'career_break', 'other')),
  goal text check (char_length(goal) <= 300),
  hours_per_week smallint check (hours_per_week between 0 and 80),
  education text check (char_length(education) <= 120),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "profile select own or staff" on public.profiles;
create policy "profile select own or staff" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_staff()));
drop policy if exists "profile insert own" on public.profiles;
create policy "profile insert own" on public.profiles for insert to authenticated with check (id = (select auth.uid()));
drop policy if exists "profile update own" on public.profiles;
create policy "profile update own" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- create a profile row for every new account
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (new.id, new.email,
          left(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'), 120),
          left(new.raw_user_meta_data ->> 'phone', 20))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- ---------- learner progress (enrollments + LMS state, previously localStorage) ----------
create table if not exists public.learner_state (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  enrollments jsonb not null default '{}'::jsonb,
  lms jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint learner_state_size check (pg_column_size(enrollments) + pg_column_size(lms) < 500000)
);
alter table public.learner_state enable row level security;
drop policy if exists "state select own or staff" on public.learner_state;
create policy "state select own or staff" on public.learner_state for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_staff()));
drop policy if exists "state insert own" on public.learner_state;
create policy "state insert own" on public.learner_state for insert to authenticated with check (user_id = (select auth.uid()));
drop policy if exists "state update own" on public.learner_state;
create policy "state update own" on public.learner_state for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- ---------- mentor doubts ----------
create table if not exists public.doubts (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  course text check (char_length(course) <= 120),
  question text not null check (char_length(question) between 1 and 2000),
  source text not null default 'chat' check (source in ('chat', 'lms')),
  answer text check (char_length(answer) <= 4000),
  answered_at timestamptz,
  answered_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists doubts_user_idx on public.doubts (user_id, created_at desc);
create index if not exists doubts_open_idx on public.doubts (created_at desc) where answer is null;
alter table public.doubts enable row level security;
drop policy if exists "doubt select own or staff" on public.doubts;
create policy "doubt select own or staff" on public.doubts for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_staff()));
drop policy if exists "doubt insert own" on public.doubts;
create policy "doubt insert own" on public.doubts for insert to authenticated
  with check (user_id = (select auth.uid()) and answer is null and answered_by is null);
drop policy if exists "doubt answer staff" on public.doubts;
create policy "doubt answer staff" on public.doubts for update to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));

-- ---------- shared chat rate limit (same limit across all Edge Function instances and restarts) ----------
create table if not exists public.chat_rate (
  key text primary key,
  window_start timestamptz not null default now(),
  hits integer not null default 0
);
alter table public.chat_rate enable row level security; -- no policies: only the service role (Edge Function) touches it

create or replace function public.chat_hit(p_key text, p_limit integer) returns boolean
language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  insert into public.chat_rate as r (key, window_start, hits) values (left(p_key, 200), now(), 1)
  on conflict (key) do update set
    hits = case when r.window_start < now() - interval '60 seconds' then 1 else r.hits + 1 end,
    window_start = case when r.window_start < now() - interval '60 seconds' then now() else r.window_start end
  returning hits into n;
  if random() < 0.01 then delete from public.chat_rate where window_start < now() - interval '10 minutes'; end if;
  return n <= p_limit;
end $$;
revoke execute on function public.chat_hit(text, integer) from public, anon, authenticated;
grant execute on function public.chat_hit(text, integer) to service_role;

-- ---------- privileges (this project does not grant table access by default) ----------
revoke all on public.staff, public.profiles, public.learner_state, public.doubts, public.chat_rate from anon, authenticated;
grant select on public.staff to authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.learner_state to authenticated;
grant select, insert on public.doubts to authenticated;
grant update (answer, answered_at, answered_by) on public.doubts to authenticated; -- RLS limits this to staff
grant all on public.staff, public.profiles, public.learner_state, public.doubts, public.chat_rate to service_role;

-- ===================== 20261120120000_resumes.sql =====================
-- Resumes uploaded at sign-up (or later in the Resume builder).
-- Files: private bucket "resumes", one folder per user: <user id>/resume.<pdf|docx|txt>
-- The learner reads/writes only their own folder; staff (public.staff) can read every resume.

alter table public.profiles add column if not exists resume_path text;
alter table public.profiles add column if not exists resume_name text;
alter table public.profiles add column if not exists resume_fields jsonb;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resumes', 'resumes', false, 5242880, array[
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain'
])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "resumes read own or staff" on storage.objects;
create policy "resumes read own or staff" on storage.objects for select to authenticated
  using (bucket_id = 'resumes' and ((storage.foldername(name))[1] = (select auth.uid())::text or public.is_staff()));

drop policy if exists "resumes insert own" on storage.objects;
create policy "resumes insert own" on storage.objects for insert to authenticated
  with check (bucket_id = 'resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "resumes update own" on storage.objects;
create policy "resumes update own" on storage.objects for update to authenticated
  using (bucket_id = 'resumes' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "resumes delete own" on storage.objects;
create policy "resumes delete own" on storage.objects for delete to authenticated
  using (bucket_id = 'resumes' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- ===================== 20261125090000_site_courses.sql =====================
-- ingage EduTech: courses added or edited in Admin → Courses, shared with every visitor.
-- Before this, Admin course changes were saved only in the admin's own browser, so learners never saw them.
-- One row per course (id = the course number). "data" holds the course exactly as the Admin editor saves it
-- (title, category, picture, fee, modules, lessons, MCQs, careers…). A course removed in Admin is kept with deleted = true.
-- Everyone (signed in or not) can read; only staff (a row in public.staff, checked by is_staff()) can add, change or remove.

create table if not exists public.site_courses (
  id integer primary key check (id > 0),
  data jsonb not null default '{}'::jsonb,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid()
);
alter table public.site_courses enable row level security;

drop policy if exists "courses readable by everyone" on public.site_courses;
create policy "courses readable by everyone" on public.site_courses for select to anon, authenticated using (true);

drop policy if exists "courses insert staff" on public.site_courses;
create policy "courses insert staff" on public.site_courses for insert to authenticated with check ((select public.is_staff()));

drop policy if exists "courses update staff" on public.site_courses;
create policy "courses update staff" on public.site_courses for update to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));

drop policy if exists "courses delete staff" on public.site_courses;
create policy "courses delete staff" on public.site_courses for delete to authenticated using ((select public.is_staff()));

revoke all on public.site_courses from anon, authenticated;
grant select on public.site_courses to anon, authenticated;
grant insert, update, delete on public.site_courses to authenticated; -- RLS limits writes to staff
grant all on public.site_courses to service_role;

-- ===================== 20261202090000_qr_payments.sql =====================
-- ingage EduTech: "Scan QR & pay" requests.
-- A learner pays the course fee to the institute's UPI ID by scanning the QR at checkout, then submits the
-- 12-digit UPI transaction reference (UTR). Staff check it against the bank statement and approve or reject it.
-- The course opens for the learner only after approval.

create table if not exists public.payment_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  email text not null check (char_length(email) <= 320),
  course integer not null check (course between 1 and 10000),
  course_title text check (char_length(course_title) <= 200),
  amount numeric(10, 2) not null check (amount > 0 and amount < 1000000),
  utr text not null check (utr ~ '^[0-9]{12}$'),
  bill jsonb not null default '{}'::jsonb check (pg_column_size(bill) < 4000),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  note text check (char_length(note) <= 500),
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  decided_by uuid references auth.users (id) on delete set null
);
-- the same UTR can be used only once, and a learner has at most one open request per course
create unique index if not exists payment_requests_utr on public.payment_requests (utr);
create unique index if not exists payment_requests_open on public.payment_requests (user_id, course) where status = 'pending';
create index if not exists payment_requests_created on public.payment_requests (created_at desc);

alter table public.payment_requests enable row level security;
drop policy if exists "pay select own or staff" on public.payment_requests;
create policy "pay select own or staff" on public.payment_requests for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_staff()));
drop policy if exists "pay insert own pending" on public.payment_requests;
create policy "pay insert own pending" on public.payment_requests for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'pending' and decided_at is null and decided_by is null and note is null);
drop policy if exists "pay staff decide" on public.payment_requests;
create policy "pay staff decide" on public.payment_requests for update to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));

revoke all on public.payment_requests from anon, authenticated;
grant select, insert on public.payment_requests to authenticated;
grant update (status, note, decided_at, decided_by) on public.payment_requests to authenticated; -- RLS limits this to staff
grant all on public.payment_requests to service_role;

-- ===================== 20261203090000_course_media.sql =====================
-- ingage EduTech: private storage for course videos and slides uploaded in Admin → Courses.
-- Files live in the PRIVATE bucket "course-media" under c<course id>/<file>. They are never public:
-- the site asks for a signed link that works for one hour, and Storage gives one only to
--   * staff (a row in public.staff), and
--   * learners whose enrollments (public.learner_state) include that course.
-- Only staff can upload, replace or delete files.
-- File size: 50 MB per file (the Supabase Free plan limit). On a paid plan you can raise file_size_limit here,
-- the project's upload limit (Storage → Settings) and CFG.maxUploadMB in public/index.html.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('course-media', 'course-media', false, 52428800, array[
  'video/mp4', 'video/webm', 'video/quicktime', 'video/ogg',
  'application/pdf', 'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "course media staff insert" on storage.objects;
create policy "course media staff insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'course-media' and (select public.is_staff()));
drop policy if exists "course media staff update" on storage.objects;
create policy "course media staff update" on storage.objects for update to authenticated
  using (bucket_id = 'course-media' and (select public.is_staff()))
  with check (bucket_id = 'course-media' and (select public.is_staff()));
drop policy if exists "course media staff delete" on storage.objects;
create policy "course media staff delete" on storage.objects for delete to authenticated
  using (bucket_id = 'course-media' and (select public.is_staff()));
drop policy if exists "course media read staff or enrolled" on storage.objects;
create policy "course media read staff or enrolled" on storage.objects for select to authenticated
  using (
    bucket_id = 'course-media' and (
      (select public.is_staff())
      or exists (
        select 1 from public.learner_state s
        where s.user_id = (select auth.uid())
          and s.enrollments ? substring((storage.foldername(name))[1] from 2)  -- folder "c5" → course "5"
      )
    )
  );

-- ===================== 20261204090000_career_hub.sql =====================
-- ingage EduTech: Career Hub records in the learning portal Admin (public/career-hub.js).
-- One table holds the Career Hub lists that used to live on portal.ingageedutech.com/admin:
--   registration – registration queue (WordPress / portal registration form, "Add student manually")
--   college      – college registrations (InGage Career Launch Programme)
--   student      – student accounts (code ING-000001 …)
--   user         – system users (admin / staff / trainer / student)
--   course       – Career Hub programs (InGage + Google courses shown to learners under Explore)
--   batch        – scheduled runs of each program
--   readiness    – Career Readiness Challenge responses
-- Staff (public.is_staff()) read and manage everything. The public forms may only add a new pending registration,
-- college registration or readiness response. Learners can read active programs and their own student record.

create table if not exists public.hub_records (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('registration', 'college', 'student', 'user', 'course', 'batch', 'readiness')),
  status text not null default 'pending' check (char_length(status) between 1 and 40),
  deleted boolean not null default false,
  email text generated always as (lower(nullif(data ->> 'email', ''))) stored,
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 32000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists hub_records_kind on public.hub_records (kind, created_at desc);
create index if not exists hub_records_email on public.hub_records (kind, email);

create or replace function public.hub_touch() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists hub_records_touch on public.hub_records;
create trigger hub_records_touch before update on public.hub_records for each row execute function public.hub_touch();

alter table public.hub_records enable row level security;

drop policy if exists "hub staff all" on public.hub_records;
create policy "hub staff all" on public.hub_records for all to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));

drop policy if exists "hub read programs" on public.hub_records;
create policy "hub read programs" on public.hub_records for select to anon, authenticated
  using (kind = 'course' and status = 'active' and not deleted);

drop policy if exists "hub read own student" on public.hub_records;
create policy "hub read own student" on public.hub_records for select to authenticated
  using (kind = 'student' and not deleted and email = lower((select auth.jwt()) ->> 'email'));

drop policy if exists "hub public forms" on public.hub_records;
create policy "hub public forms" on public.hub_records for insert to anon, authenticated
  with check (kind in ('registration', 'college', 'readiness') and status = 'pending' and not deleted);

revoke all on public.hub_records from anon, authenticated;
grant select, insert on public.hub_records to anon;
grant select, insert, update, delete on public.hub_records to authenticated;
grant all on public.hub_records to service_role;

-- ===================== staff: your admin account =====================
insert into public.staff (user_id, role)
select id, 'admin' from auth.users where lower(email) = 'santheeshthor@gmail.com'
on conflict (user_id) do update set role = 'admin';

-- reload the API so the new tables are visible at once
notify pgrst, 'reload schema';
