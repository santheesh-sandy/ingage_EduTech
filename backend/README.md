# InGage EduTech backend (Node.js + Express + MongoDB / Mongoose)

The website and the learning portal call this server for everything: accounts, courses and their S3 videos, progress,
payments (CCAvenue + Scan QR & pay), uploaded files and the AI chat.

- **API.md**: every endpoint, who may call it, request and response.
- **API-KEYS.md**: every key and setting, and where to get it.

## Structure

```
backend/
  src/
    server.js              start: settings → MongoDB → app
    app.js                 security → who is calling → routes → errors
    config/   env.js       settings from .env          database.js   Mongoose connection, indexes, GridFS
    routes/   index.js     every path → middleware → controller
    middleware/            auth.js (attachUser, requireUser, requireStaff) · security.js (CORS, headers) · errorHandler.js
    controllers/           auth · data · course · payment · storage · chat · health   (read the request, call a service)
    services/              business logic
      auth.service.js        accounts, passwords, Google, email links, sessions, rate limits
      course.service.js      courses, who may watch, video links (S3 → /api/media) and the media check
      s3.service.js          Amazon S3 signed links
      payment.service.js     CCAvenue orders, encryption, payment results, enrolment
      data.service.js        the /rest/v1 data API          policies.js   access rules per collection
      rpc.service.js         server functions               storage.service.js   uploaded files (GridFS)
      mail.service.js        emails (SMTP)                  chat.service.js + chat-core.js   AI chat
    models/   index.js     Mongoose models: User, Profile, LearnerState, Staff, Doubt, SiteCourse, PaymentRequest,
                           Payment, HubRecord, RefreshToken, EmailToken, Rate, Counter
    utils/                 ApiError, small helpers
  data/      courses.json (25 courses, lessons with S3 links) · programs.json (Google programs)
  scripts/   setup-db.js · seed-courses.js · make-admin.js · dev-memory.js · make-postman.js
  test/      end-to-end tests (in-memory MongoDB)
```

## Run locally

```
cd Edutech/Edutech/backend
npm install
copy .env.example .env      # then fill in the keys (API-KEYS.md)
npm run setup               # check .env, connect, create indexes, load courses + programs
npm start                   # http://localhost:8787/health
```

New database (Atlas): put its connection string in MONGODB_URI, allow your IP in Atlas → Network Access, then
`npm run setup -- --admin you@ingageedutech.com` (sign up on the site first, or set ADMIN_PASSWORD in the same
terminal to create the account). It is safe to run again and prints what is in each collection.

No MongoDB at hand? `npm run dev:memory` starts an in-memory database with the courses loaded (data is lost on exit),
test AI replies, and a staff login `admin@ingage.test` / `Admin12345` for local testing only.

Tests: `npm test` (26 end-to-end tests against an in-memory database: accounts, data rules, files, email links,
course video links, CCAvenue orders and results).

## Make an admin or mentor

```
npm run make-admin -- someone@example.com admin     # or: mentor
```
The person signs up on the site first, then run this.

## Course videos (Amazon S3)

Course content is in MongoDB (`site_courses`); lesson videos and slides stay in the S3 bucket `ingage-lms`. Learners get
working links only for courses they are enrolled in, through `/api/media/…`, which sends them on to S3 (with a signed link
when the AWS keys are set, so the bucket can be private). Admin → Courses edits are saved to MongoDB.

To refresh `data/courses.json` after changing the portal's course files: `node scripts/export-courses.mjs` in
`../portal`, then `npm run seed -- --force` here (this overwrites Admin edits to those courses).

## Postman

`postman/` has a collection with every endpoint (58 requests with tests) and Local / Live environments. Import them in
Postman and **Run collection**; details in API-KEYS.md → "Testing with Postman". Regenerate with `npm run postman`.

## Deploy

1. MongoDB Atlas cluster (or your own server): connection string in `MONGODB_URI`.
2. Host this folder on any Node 20+ host (Render, Railway, a VPS with pm2 …): start command `npm start`, then run
   `npm run seed` once.
3. Settings on the host: `NODE_ENV=production` plus everything under "Required" in **API-KEYS.md**.
4. CCAvenue dashboard: redirect and cancel URL = `<PUBLIC_API_URL>/api/payments/ccavenue/response`.
5. Build the portal with the API address and copy it into the website:
   ```
   cd portal
   set INGAGE_API_URL=https://api.ingageedutech.com
   node scripts/build.mjs
   cd ..
   node scripts/sync-lms.mjs
   ```
   With `INGAGE_API_URL` the built portal leaves out its built-in course files: courses and video links come from this
   backend. Without it the portal runs in demo mode (everything stays in each browser).

Reference of every collection, field, endpoint and setting: `db-backup/InGage-Reference-Data.xlsx`.
