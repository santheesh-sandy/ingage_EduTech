# InGage EduTech — Frontend Web Platform

A modern, high-performance, completely **Frontend-Only** web application for **InGage EduTech**, built with **React**, **JavaScript**, and **Vite**.

All navigation, interactive course exploration, Center of Excellence blueprints, careers/internship portals, hackathons, webinar registration showcases, and enquiry forms operate entirely client-side using React state, component architecture, and local data modules.

---

## 📁 Repository Structure

```text
ingage-edutech/
│
├── public/                       # Static public assets (images, logos, videos)
│   ├── assets/
│   │   ├── brand/                # InGage logos and brand badges
│   │   └── ...
│   └── videos/                   # Masterclass and media assets
│
├── src/                          # Application source code
│   ├── assets/                   # Local media and SVGs
│   ├── components/               # Reusable modular UI components
│   │   ├── About/                # About sections & features
│   │   ├── apply/                # Unified multi-journey application modals & forms
│   │   ├── Careers/              # Job cards, category filters & JobDetailModal
│   │   ├── common/               # Shared components
│   │   ├── Courses/              # Course catalogs, search, filters & CourseDetailModal
│   │   ├── Footer/               # Corporate responsive footer
│   │   ├── Hackathons/           # Hackathon showcase & challenge tracks
│   │   ├── internship/           # Internship domains & application modals
│   │   ├── legal/                # Legal modal & subcomponents
│   │   ├── CoESetupModal.jsx     # Institutional ₹1.5 Cr CoE Blueprint modal
│   │   ├── Navbar.jsx            # Sticky navigation with course dropdowns & login UI
│   │   └── ...
│   ├── data/                     # Local data stores & static content
│   │   ├── aboutData.js          # About Us content, leadership & vision
│   │   ├── applyData.js          # Unified candidate journeys & roles
│   │   ├── approvedData.js       # CoE domains, stats & certified credentials
│   │   ├── careersData.js        # Career openings & role specifications
│   │   ├── contactData.js        # Contact details & office info
│   │   ├── coursesData.js        # Google & InGage certified course tracks
│   │   ├── hackathons.js         # National hackathons & challenges
│   │   ├── internshipData.js     # Structured engineering internships
│   │   ├── legalContent.js       # Privacy Policy & Terms and Conditions
│   │   └── webinarData.js        # Career Readiness Masterclass data & video script
│   ├── i18n/                     # Internationalization configuration & translations
│   ├── pages/                    # Page components
│   │   ├── AboutUs.jsx           # Dedicated About Us page
│   │   ├── Apply.jsx             # Dedicated Apply Now talent portal
│   │   ├── CareersPage.jsx       # Dedicated Careers & Opportunities page
│   │   ├── CenterOfExcellence.jsx# Dedicated CoE Lab infrastructure page
│   │   ├── ContactUs.jsx         # Dedicated Contact Us & institutional enquiry
│   │   ├── CoursesPage.jsx       # Dedicated Courses & Certifications catalog
│   │   ├── Hackathons.jsx        # Dedicated Hackathons & challenges page
│   │   ├── InternshipPage.jsx    # Dedicated Internship Experience page
│   │   ├── PrivacyPolicy.jsx     # Privacy Policy portal
│   │   ├── TermsAndConditions.jsx# Terms & Conditions portal
│   │   └── WebinarPage.jsx       # Live Career Readiness Masterclass page
│   ├── config/site.js            # Company details, official email, portal login URL, policy links
│   ├── programs/                 # Scripts & styles for the Google Certified Career Programs pages
│   ├── styles/                   # Design system tokens & utility stylesheets
│   ├── utils/                    # Frontend helpers (form delivery, navigation)
│   ├── App.jsx                   # Main layout and client-side page router
│   ├── main.jsx                  # React DOM entrypoint
│   └── index.css                 # Global styling & responsive typography
│
├── index.html                    # Single-Page Application HTML5 template
├── google-certified-career-programs/   # Static "Google Certified Career Programs" pages
│   ├── index.html                #   Programs landing page (Tailwind CSS)
│   └── <program>/index.html      #   Registration pages: generative-ai, cloud-computing-foundations,
│                                 #   cloud-engineering, data-analytics, cyber-security
├── tailwind.config.js            # Tailwind config (programs landing page only)
├── vite.config.js                # Vite bundler configuration (multi-page build)
├── package.json                  # Frontend dependencies and npm scripts
└── README.md                     # Project documentation
```

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool / Bundler**: [Vite 6](https://vitejs.dev/)
- **Language**: JavaScript (ES Modules)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Localization**: [i18next](https://www.i18next.com/) & `react-i18next`
- **Styling**: Vanilla CSS3 with responsive fluid design tokens & modern aesthetics
- **Architecture**: one project, three parts:
  ```
  Edutech/Edutech/
  ├── src/, public/ …   React website (Vite)           npm run dev / npm run build
  ├── portal/           learning portal (one HTML app)  npm run lms   → public/lms/index.html
  └── backend/          Node.js + Express + MongoDB     npm run backend (settings: backend/.env, keys: backend/API-KEYS.md)
  ```
  The backend holds accounts, courses (videos on AWS S3, links only for enrolled learners), CCAvenue payments and
  Admin data, and every website form when `VITE_API_URL` is set — see [Forms](#-forms).

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** >= 18.18
- **npm** >= 9.0.0

### 1. Installation
Install all frontend dependencies:
```bash
npm install
```

### 2. Development Server
Start the local Vite development server:
```bash
npm run dev
```
Open your browser and visit: `http://localhost:5173`

### 3. Production Build
Generate optimized, minified production assets:
```bash
npm run build
```
The production bundle will be output to the `dist/` directory.

### 4. Preview Production Build
Preview the generated production build locally:
```bash
npm run preview
```

---

## 🌐 Features & Frontend Behavior

- **Navigation & Routing**:
  - Sticky header navigation with dropdowns for Google-Certified and InGage-Certified courses.
  - Client-side routing with instant top scroll positioning. Each page is loaded on demand (code-split) and unknown URLs show a 404 page.
  - UI-only login button.
- **Course Catalog & Filtering**:
  - In-memory search and multi-category filtering (Google Cloud, AI/ML, AR/VR, Data Analytics, Cybersecurity).
  - Interactive Course Detail modal with hands-on lab highlights and enrollment request state.
- **Center of Excellence (CoE)**:
  - 6 CoE laboratory domains and interactive CoE Blueprint Setup Modal.
- **Careers & Opportunities**:
  - Searchable job opportunities with domain and experience-level filters.
  - Direct job application flow with client-side form validation and success confirmation.
- **Internships & Hackathons**:
  - Structured engineering tracks, project highlights, cash prize hackathons, and immersion application modals.
- **Career Readiness Masterclass (Webinar)**:
  - Video showcase, 4-pillar recruiter strategy blueprint, and QR code registration link.
- **Contact Us & Institutional Inquiries**:
  - Department desks, interactive office map, and client-validated inquiry forms with immediate visual confirmation.
- **Responsive Layout**:
  - Fluid mobile-first grid supporting small mobile (320px+), mobile (375px+), tablet (768px+), and desktop (992px+).

---

## 📨 Forms

All forms — Contact, Apply, Careers job application, Internship application, Course enquiry, CoE blueprint request and the five Google program registration forms — share `src/utils/formSubmit.js`.

**With the InGage backend (recommended):** set `VITE_API_URL` (e.g. `https://api.ingageedutech.com`; locally
`http://localhost:8787`) and rebuild. Every form is then saved in MongoDB (`POST /api/forms`, attachments included), staff
get an email at the backend's `FORM_NOTIFY_EMAIL`, and a Google program registration gets its ₹499 CCAvenue payment link
straight away. Staff read them with `GET /api/forms` (see `backend/API.md`, and the Postman collection in `backend/postman/`).
For the GoDaddy deploy add `VITE_API_URL` as a GitHub secret: the workflow then also builds the learning portal against it.

**Without the backend:**

1. Create a form at a hosted form service such as [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com). File attachments (resumes, proposals) usually need a paid plan.
2. Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to the form's POST URL. Set `VITE_FORM_ACCESS_KEY` only if your provider needs it (for example, Web3Forms).
3. Rebuild. In Netlify or Vercel, add the same variables under the project's environment settings instead of committing `.env`.

If `VITE_FORM_ENDPOINT` is empty, forms open the visitor's email app pre-filled to the official address in `src/config/site.js` (info@ingageedutech.com), so no enquiry is silently lost.

### Program registration payments

The ₹499 program registration pages collect the student's details and send them like any other form. There is no payment gateway in the site itself:

- Set `VITE_PROGRAM_PAYMENT_URL` to an **https** payment page (for example a CCAvenue payment link) and students are taken there right after registering. The submit button then reads "Submit & Proceed to Payment".
- Leave it empty and the button reads "Submit Registration"; students are told the team will send the payment details on WhatsApp/email.

See [Payment Gateway Readiness](#-payment-gateway-readiness) for the full setup.

Each form validates input, limits field lengths, accepts only PDF/DOC/DOCX uploads up to 10MB, and includes a hidden honeypot field to filter spam bots.

---

## 💳 Payment Gateway Readiness

The site includes everything Indian payment gateways (Razorpay, PayU, Cashfree, CCAvenue, PhonePe) check during merchant website verification:

| Requirement | Where |
| --- | --- |
| Privacy Policy | `/privacy-policy` (includes payment data handling and Grievance Officer) |
| Terms & Conditions | `/terms-and-conditions` (pricing, payments, taxes, governing law, grievance redressal) |
| Cancellation & Refund Policy | `/cancellation-and-refund-policy` |
| Shipping & Delivery Policy | `/shipping-and-delivery-policy` (digital service delivery timelines) |
| Contact details (legal name, address, phone, email) | `/contact-us`, every policy page and every footer |
| Products with prices in INR | `/google-certified-career-programs/` and each registration page (₹499, GST inclusive) |
| Policy acceptance at checkout | Consent line with links under every registration button |

All policy pages are linked from the footer of every page (main site, legal pages and program pages).

### Before you apply

1. **Confirm the business details** in `src/config/site.js` (`COMPANY`): the registered company name, address, phone and email must match your KYC documents exactly. Add your GSTIN/CIN if you want them shown, and the Grievance Officer's name.
2. **Review the policy wording** in `src/data/legalContent.js` — especially the refund window (7 days / before program access), refund timelines and delivery timelines — and adjust to what your business will honour.
3. Deploy on your own domain with HTTPS, then submit the website URL to the payment gateway.

### Connecting the payment gateway

- **Payment link / payment page (no backend needed):** create a ₹499 payment page in the gateway dashboard and set `VITE_PROGRAM_PAYMENT_URL` to it. Students are sent there after they register.
- **Return pages:** in the gateway dashboard set the redirect URLs to `https://<your-domain>/payment-success` and `https://<your-domain>/payment-failed`. These pages show the payment reference the gateway passes back (for example `order_id`), are excluded from search engines, and link to support and the refund policy. Gateways that post the result with an HTTP POST (for example PayU's surl/furl) need a small server-side endpoint instead, because this is a static site.
  For **CCAvenue**, register the backend address `https://<api-domain>/api/payments/ccavenue/response` as the redirect / cancel URL instead: the backend checks the payment and then sends the learner to these two pages.
- **Course checkout (CCAvenue):** the InGage backend (`backend/`) creates each CCAvenue order and checks the payment with the working key; the keys stay on the server, never in this frontend. CCAvenue returns learners to `/payment-success` or `/payment-failed`.

---

## 🎓 Google Certified Career Programs

These pages live at `/google-certified-career-programs/` and are plain HTML + vanilla JS built by Vite alongside the React app (see `build.rollupOptions.input` in `vite.config.js`). They are linked from the Courses menu, the footer and the homepage search.

- The landing page uses Tailwind CSS, compiled at build time from `src/programs/landing.css` (only this page loads Tailwind).
- Each registration page has its own `style.css` next to its `index.html`, plus the shared `src/programs/registration-shared.css` and `src/programs/registration.js`.
- Icons are inline SVG (no icon web font). Program images are in `public/assets/programs/`.
- Fonts: Apple devices use their built-in San Francisco font; other devices use Inter Tight from Google Fonts.

---

## 📚 Courses page learning portal (`/courses`)

The top of the Courses page is the InGage learning portal, the same app as https://skillingwithingage.com: landing, courses, course details, student log in / sign up, My Learning, Admin, internships & jobs and the AI chatbot. It fills the page between this site's header and footer. **COURSES** in the header opens it directly (the Courses dropdown is off: `COURSES_MENU` in `src/components/Navbar.jsx`), and there is one header: on every page the site header shows the portal menu (INTERNSHIPS, MY LEARNING / ADMIN after signing in; COURSES itself opens the portal and its "Explore Courses" button lists every course) and its Log in / Log out button; the portal's own bar is hidden. On `/courses` the menu is live; other pages show the last menu the portal reported (saved in `localStorage` as `lms-menu`) and their clicks open that part of `/courses` (Log in / Log out runs there too).

- **Files:** `public/lms/index.html` (the portal, one self-contained file) plus this project's embed layer `public/lms/embed-early.js`, `embed.js`, `embed.css`; the React side is `src/components/Courses/LearningPortal.jsx`.
- **Update the portal:** run `npm run lms` (builds `portal/` → `portal/dist/index.html` and copies it to `public/lms/`), then `npm run build`. For the live backend set `INGAGE_API_URL` first (see `backend/README.md`, Deploy).
- **Inside the portal (`portal/`):** course categories on All courses; a student dashboard in My Learning (My courses, Explore, Career Hub, Profile); Admin → Career Hub (Registrations, College registrations, Students, Users, Courses, Batches, Career Readiness) and the registration form at `/courses#register`. Its data is saved on the backend.
- **COURSES menu (header):** hovering COURSES shows InGage courses by category (live list reported by the portal, `src/data/lmsCourses.js` as the default) and the InGage + Google programs (`src/components/CoursesHoverMenu.jsx`). Clicking an InGage course opens it in the portal from any page. On phones the same two lists sit under COURSES in the menu.
- **Dashboard-only header:** when a learner's My Learning or staff Admin is open, the header shows only the logo, "Student / Admin dashboard" and "← Back to courses", and the footer is hidden.
- **QR picture for payments:** put your UPI QR picture at `public/assets/pay-qr.png` and set `CFG.upi.qr:'/assets/pay-qr.png'` in the portal (`portal/public/index.html`), then `npm run sync-lms`.
- **Embed layer:** hides About, Contact, Why Us and Career, and the landing page's Our Impact and Our Courses blocks; hides learners' email IDs, dates and timestamps (staff in Admin still see them) shows slides and videos without a name watermark (they stay view-only); keeps the portal's scrolling inside it; opens Google / social sign-in in the full window and returns to `/courses#learn`; keeps the address bar in step (`/courses#learn`, `/courses#course`); reports its menu to the site header (`lms-state` message) and follows header clicks (`lms-cmd` event, see `LearningPortal.jsx`).
- **Admin → students:** the portal saves courses and job listings to the backend (staff session), so changes reach every learner, on both sites.
- **Backend `ALLOWED_ORIGINS`:** must list `https://ingageedutech.com` and `https://www.ingageedutech.com`, or email links and API calls from the site are refused.
- **Headers:** the portal needs same-site framing and inline scripts. Apache (`.htaccess`) and `vercel.json` (a `/lms/(.*)` rule) allow it. Netlify merges `public/_headers` rules, so its site-wide CSP would block the portal there.

---

## ☁️ Deployment

`npm run build` outputs a static site to `dist/`. Hashed JS and CSS go to `dist/static/` and can be cached forever.

- **Netlify / Cloudflare Pages**: build command `npm run build`, publish directory `dist`. `public/_redirects` handles client-side routes, and `public/_headers` sets the security headers (CSP, HSTS, X-Frame-Options, etc.) and cache rules.
- **Vercel**: `vercel.json` sets the build, the SPA rewrite, the security headers and the cache rules.
- **Other hosts (Nginx, S3, etc.)**: serve `index.html` for unknown paths and copy the headers from `public/_headers`.
- **GoDaddy, automatic (push → live)**: `.github/workflows/deploy-godaddy.yml` builds the site on every push to `main` and uploads `dist/` to GoDaddy over FTPS (only changed files after the first run; folders 755, files 644; nothing on the server is deleted). One-time setup in GitHub → Settings → Secrets and variables → Actions: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` (cPanel → FTP Accounts), optionally `FTP_SERVER_DIR` (default `public_html/`) and the `VITE_…` values from `.env`. Progress and errors: the repository's **Actions** tab.

### Admin → Courses (saved on the backend)

Course changes made in Admin are saved straight to the backend collection `site_courses` (`public/lms/course-cloud.js`); every learner reads that collection. Admin needs a **staff account** (sign up on the site, then `npm run make-admin -- email admin` in `ingage_EduTech/backend`); in-page admin passwords are no longer accepted when the backend is on. The backend allows course writes for staff only. A change that could not be saved (offline, not allowed) stays on that admin's computer only, with **Save online now** / **Discard** in Admin → Courses.
- **GoDaddy (cPanel, Apache)**: `public/.htaccess` (copied into `dist/`) sends every website path (`/courses`, `/fee-payment`, `/set-password`, `/courses/<course>` …) to the React app, forces HTTPS, gzips the 3 MB portal page and keeps `/lms/` uncached so updates show at once.
  1. Update the portal: in `ingage_EduTech` run `npm run build`, then here `npm run sync-lms` and `npm run build`.
  2. Make the upload zip: `npm run zip:godaddy` → `ingage-edutech-upload.zip` (contents of `dist/`, `.htaccess` included, git-ignored). It stores Linux permissions **folders 755, files 644**, which cPanel keeps when it extracts. Files that are group/world-writable (775/777) make GoDaddy answer *500 Internal Server Error*; unreadable ones give *403 Forbidden*. Don't make the zip with Windows "Send to → Compressed folder", which stores no permissions.
  3. GoDaddy → My Products → Web Hosting → **cPanel Admin** → **File Manager** → `public_html` (for an add-on domain, that domain's own folder). **Settings → Show Hidden Files**. First time: delete GoDaddy's placeholder `index.html` / `default.html`. Later updates: select the old files → **Compress** to keep a backup zip.
  4. **Upload** `ingage-edutech-upload.zip`, then right-click it → **Extract** into `public_html` (allow overwriting), then delete the zip from the server. `index.html` and `.htaccess` must sit directly in `public_html`, not in a sub-folder.
  5. The backend setting `ALLOWED_ORIGINS` lists `https://ingageedutech.com` and `https://www.ingageedutech.com`.
  6. cPanel → **SSL/TLS Status**: run AutoSSL so both `ingageedutech.com` and `www.ingageedutech.com` have a certificate (the `.htaccess` forces https).
  7. If a page shows 500 or 403 after uploading, fix the permissions. In File Manager, select `public_html` → **Permissions** → `755`, and `.htaccess` / `index.html` → `644`. Or use cPanel → **Terminal**:
     `find ~/public_html -type d -exec chmod 755 {} \;` then `find ~/public_html -type f -exec chmod 644 {} \;`
  8. Check: open `https://ingageedutech.com/fee-payment` and `https://ingageedutech.com/set-password` directly (both must load, not a 404), then a Google course → **Sign Up to Continue**.

If you embed third-party content later (analytics, chat widgets, YouTube), add its domains to the `Content-Security-Policy` in both `public/_headers` and `vercel.json`.

### Media guidelines
- Keep photos at a maximum of 1600px wide, as progressive JPEG or WebP at ~75% quality (usually 100–250KB).
- Encode background videos as H.264 MP4 at 720p–1280px with the audio track removed and `+faststart`. Give every video a `poster` image.
- Use web-safe file names (lowercase, hyphens, no spaces).

---

## 👥 Contributors & Maintainers
- **InGage EduTech Team**
- **Repository**: [ABINESH-GANESH/Ingage-Edutech](https://github.com/ABINESH-GANESH/Ingage-Edutech)
