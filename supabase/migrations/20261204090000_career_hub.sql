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
