# InGage backend API

Base address: `PUBLIC_API_URL` (e.g. `https://api.ingageedutech.com`). JSON in and out unless noted.
Signed-in calls send `Authorization: Bearer <access_token>` (from sign-up / log-in). Browsers may call only from
`ALLOWED_ORIGINS`. Errors look like `{ "error": "…", "message": "…", "code": "…" }` with an HTTP status.

```
React website / learning portal  ⇄  HTTP / REST  ⇄  routes → auth middleware → controllers → services → Mongoose models  ⇄  MongoDB
                                                                                   └→ Amazon S3 (videos)   └→ CCAvenue (payments)
```

Code: `src/routes/index.js` (every route) · `src/middleware/` · `src/controllers/` · `src/services/` · `src/models/index.js`.

Who: **anyone** = no sign-in needed · **user** = signed in · **owner** = only your own rows · **staff** = admin or mentor
(collection `staff`; make one with `npm run make-admin -- email@domain admin`).

**Test every endpoint in Postman:** import `postman/InGage-API.postman_collection.json` and
`postman/InGage-Local.postman_environment.json` (or `InGage-Live`), pick the environment, then **Run collection**
(58 requests, each with tests; they run in order and pass tokens and ids along). Locally start `npm run dev:memory` first.
Regenerate after API changes: `npm run postman`.

## 1. Health

| Method | Path | Who | Does |
|---|---|---|---|
| GET | `/health` | anyone | `{ ok: true }` when the server and MongoDB are up |

## 2. Accounts and sign-in (`/auth/v1`)

| Method | Path | Who | Body → answer |
|---|---|---|---|
| GET | `/auth/v1/settings` | anyone | which log-in methods are on (`google`, `google_client_id`) |
| POST | `/auth/v1/signup` | anyone | `{ email, password, data: { full_name, phone } }` → `{ user, session }` (session `null` when email confirmation is on) |
| POST | `/auth/v1/token?grant_type=password` | anyone | `{ email, password }` → session `{ access_token, refresh_token, expires_in, user }` |
| POST | `/auth/v1/token?grant_type=refresh_token` | anyone | `{ refresh_token }` → new session (each refresh token works once) |
| POST | `/auth/v1/token?grant_type=id_token` | anyone | Google: `{ id_token }` or `{ access_token }` → session (account linked by email) |
| POST | `/auth/v1/otp` | anyone | `{ email, create_user, data, redirect_to }` → emails a sign-in link (Admin student invites use this) |
| POST | `/auth/v1/recover` | anyone | `{ email, redirect_to }` → emails a password-reset link |
| GET | `/auth/v1/verify?token=…&type=…` | anyone | the link in those emails: signs in once and redirects to the site with the session in the `#hash` |
| GET | `/auth/v1/user` | user | the signed-in account |
| PUT | `/auth/v1/user` | user | `{ password }` and/or `{ data: {…} }` → updated account |
| POST | `/auth/v1/logout?scope=global` | user | `{ refresh_token }` → 204; `scope=global` logs out every device |

Passwords: 8–72 characters with a letter and a number. Log-in is limited to 10 tries per 5 minutes per email; sign-up to
20 per hour per network; email links to 1 per minute per address.

## 3. Courses and videos (Amazon S3)

| Method | Path | Who | Does |
|---|---|---|---|
| GET | `/api/courses` | anyone | catalogue: `{ data: [{ id, title, category, hours, fee, summary, status, modules, lessons }] }` |
| GET | `/api/courses/:id` | anyone | one course in full: details, modules, lessons, quizzes, capstones. **Video / slide links only for enrolled learners and staff** |
| GET | `/rest/v1/site_courses?select=id,data,deleted` | anyone | every course row (what the portal loads), same link rule |
| GET | `/api/media/:token/<S3 key>` | link holder | opens one lesson file: checks the token, then **302** to the file on S3 (a signed S3 link when AWS keys are set) |

How video links work: course rows in MongoDB keep the permanent S3 addresses
(`https://ingage-lms.s3.ap-south-1.amazonaws.com/PCB+Design/Videos/…mp4`). When a learner enrolled in that course (or
staff) loads it, every S3 address is rewritten to `PUBLIC_API_URL/api/media/<token>/PCB+Design/Videos/…mp4`. The token
names the course, the learner, the S3 folders of that course, and expires after `MEDIA_LINK_HOURS`. Anyone else gets the
course with every file link empty. When Admin saves a course, media links are turned back into S3 addresses.

Load or update the courses: `npm run seed` (adds missing ones from `data/courses.json`), `npm run seed -- --force`
(overwrites). `data/courses.json` is made from the portal's course files with `node scripts/export-courses.mjs` (portal folder).

## 4. Payments: CCAvenue

| Method | Path | Who | Body → answer |
|---|---|---|---|
| GET | `/api/payments/config` | anyone | `{ ccavenue: true/false, mode: "test"/"live", qr: true }` |
| POST | `/api/payments/ccavenue/order` | user | course: `{ course: <id>, coupon?: "INGAGE10", billing?: { name, phone, address, city, state, zip } }` |
| POST | `/api/payments/ccavenue/order` | anyone | Registration & payment form: `{ registration: { name, email, phone, college, course: "<program title>" } }` |
| | | | → `{ orderId, amount, url, encRequest, accessCode }`. The page posts `encRequest` + `access_code` to `url` (CCAvenue). |
| POST | `/api/payments/ccavenue/response` | CCAvenue | form post `encResp` → decrypts, checks order id, amount and currency, then **303** to `SITE_URL/payment-success?order_id=…&kind=…&course=…` or `/payment-failed?…&status=…` |
| GET | `/api/payments` | user / staff | your orders (staff: all orders, `?status=paid`) |
| GET | `/api/payments/:orderId` | owner / staff | one order: `{ orderId, kind, course, courseTitle, amount, status, trackingId, mode, createdAt }` |

- The fee is always taken from MongoDB (course `data.f` with the coupon rule, or the program price), never from the browser.
- Paid course order → `learner_state.enrollments.<course id> = { txn, inv, date, amt, list, cp, pm: "CCAvenue · <mode>", t, bill }`.
- Paid registration → a `hub_records` registration (status `pending`, `gateway: "CCAvenue"`) for Admin to verify and invite.
- Each order is settled once; a repeated or late response cannot change a paid order.
- Order statuses (`payments` collection): `initiated` → `paid` / `failed` / `cancelled`.
- Without the CCAvenue keys the order call answers **503** "Online payment is not set up yet. Please use Scan QR & pay."

**Scan QR & pay** (UPI QR + 12-digit UTR) uses the data API: learners insert a `payment_requests` row, staff approve it.

## 5. Data API (`/rest/v1/<collection>`)

`POST /rest/v1/<collection>` with

```json
{ "action": "select | insert | upsert | update | delete",
  "columns": "id,data", "filters": [["column", "eq|neq|gt|gte|lt|lte|in|is", value]],
  "order": [["created_at", false]], "limit": 100, "offset": 0,
  "values": { … } or [ … ], "returning": true, "single": "one | maybe" }
```

→ `{ "data": rows | row }`. Update and delete need at least one filter. Access rules: `src/services/policies.js`.

| Collection | Holds | Read | Write |
|---|---|---|---|
| `profiles` | name, phone, goal, education, résumé fields | owner, staff | owner updates own row (made at sign-up) |
| `learner_state` | `enrollments` (paid courses), `lms` (progress, quiz scores) | owner, staff | owner |
| `doubts` | learner questions and mentor answers | owner, staff | learners ask; staff answer / delete |
| `site_courses` | every course (id → `data`: title, fee, modules, lessons with S3 links, quizzes, capstones); 999999 = job listings | anyone (links: enrolled / staff) | staff |
| `payment_requests` | Scan QR & pay: course, amount, UTR, status | owner, staff | learner adds (one pending per course, UTR once); staff decide |
| `hub_records` | Career Hub: registrations, colleges, students, users, programs, batches, readiness | staff; anyone sees active programs; a student sees their own record | public forms add registrations / college / readiness; staff everything |
| `staff` | admin and mentor accounts | staff | `npm run make-admin` |

Server-only collections (not in the data API): `users`, `refresh_tokens`, `email_tokens`, `payments`, `rate`, `counters`,
and the GridFS file buckets `files_resumes`, `files_course_media`, `files_receipts`.

## 6. Server functions (`POST /rest/v1/rpc/<name>`)

| Name | Who | Answer |
|---|---|---|
| `is_staff` | user | `{ data: true/false }` |
| `hub_password_set` | user | marks the learner's registration "Password created" after they set a password from the invite |
| `hub_accounts` | staff | every sign-in account (no passwords) for Admin → Users |

## 7. Uploaded files (`/storage/v1`, kept in MongoDB GridFS)

| Method | Path | Who | Does |
|---|---|---|---|
| POST | `/storage/v1/object/<bucket>/<path>` | see below | upload; body = the file, `Content-Type` = its type, `x-upsert: true` to replace |
| POST | `/storage/v1/object/sign/<bucket>/<path>` | see below | `{ expiresIn }` → `{ signedURL }` (time-limited link) |
| GET | `/storage/v1/object/sign/<bucket>/<path>?token=…` | link holder | the file (supports `Range`, so videos seek) |

| Bucket | Path | Max | Upload | Read |
|---|---|---|---|---|
| `resumes` | `<user id>/resume.pdf` | 5 MB | owner | owner, staff |
| `course-media` | `c<course id>/<file>` | 50 MB | staff | staff, learners enrolled in that course |
| `receipts` | `registration/<file>` | 5 MB | anyone (fee form) | staff |

## 7b. Website forms (`/api/forms`)

Contact, Apply, Careers, Internships, course and Centre of Excellence enquiries and the Google program registrations
(the website sends them here when it is built with `VITE_API_URL`). Saved in the `form_submissions` collection; staff
get an email at `FORM_NOTIFY_EMAIL` for each one.

| Method | Path | Who | Body → answer |
|---|---|---|---|
| GET | `/api/forms/types` | anyone | `{ types: [contact, apply, career, internship, course_enquiry, coe, program_registration, other] }` |
| POST | `/api/forms` | anyone | `{ type, subject, page, fields: { "Label": "value", … }, attachment?: { name, type, data: <base64> } }` → **201** `{ id, ok }`; a `program_registration` with CCAvenue set up also gets `payment: { orderId, amount: 499, payUrl }` |
| GET | `/api/forms` | staff | `?type=&status=&q=&limit=50&offset=0` → `{ data, total, limit, offset }` (newest first) |
| GET | `/api/forms/stats` | staff | counts per type and status |
| GET | `/api/forms/:id` | staff | one submission with every field |
| PATCH | `/api/forms/:id` | staff | `{ status: new / contacted / closed / spam, note }` |
| DELETE | `/api/forms/:id` | staff | removes it and its file |
| GET | `/api/forms/:id/attachment` | staff | the attached file (download) |
| GET | `/api/payments/ccavenue/pay/:orderId` | link holder | program registration: a page that posts the order to CCAvenue (unpaid orders under 2 hours old) |

- Name, email and phone are read from the fields (labels containing "name", "email", "phone / mobile / WhatsApp").
  An email or a phone is required. Attachments: PDF, DOC, DOCX, PNG, JPG up to 10 MB, kept in GridFS (`files_form_files`),
  never reachable through `/storage`.
- The hidden `company_website` field (bots fill it) answers 201 and stores nothing.
- At most `FORM_RATE_LIMIT` (30) submissions per 10 minutes from one internet address, then **429**.
- Paid program registration → the submission's `payment.status` becomes `paid` (with the CCAvenue tracking id); the learner
  returns to `SITE_URL/payment-success?order_id=…&kind=program`.

## 8. AI chat

| Method | Path | Who | Body → answer |
|---|---|---|---|
| POST | `/api/chat` (also `/functions/v1/chat`) | anyone (from allowed sites) | `{ messages: [{ role, content }], … }` → `{ reply }`. Signed-in learners' courses and profile are added to the context. Limited to `RATE_LIMIT` messages a minute. |

## 9. Admin check

| Method | Path | Who | Does |
|---|---|---|---|
| GET | `/api/admin/ping` | staff | `{ ok: true }` (403 for others) |

## Commands

```
npm install          # once
npm start            # run (reads .env)
npm run dev          # run, restart on changes
npm run dev:memory   # try it with a temporary in-memory MongoDB, courses loaded, admin@ingage.test / Admin12345
npm run seed         # load courses + programs into MongoDB (-- --force to overwrite)
npm run make-admin -- someone@ingageedutech.com admin
npm test             # end-to-end tests (in-memory MongoDB)
```
