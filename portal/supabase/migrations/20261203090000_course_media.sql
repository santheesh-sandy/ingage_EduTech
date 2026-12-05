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
