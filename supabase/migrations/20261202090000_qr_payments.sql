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
