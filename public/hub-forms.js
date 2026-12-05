/* ingage EduTech – public Career Hub forms
 *   #college-registration  InGage Institutional Registration – Internship Enrolment 2026–27 (Career Pathway + 9 questions)
 *   #career-readiness      Career Readiness Challenge: 5 steps, 24 questions, score out of 125 and a 90-day plan
 *   #register              Course fee payment details + receipt (career-hub.js)
 * Answers are saved as Career Hub records (Admin → College registrations / Career Readiness / Registrations).
 * With CFG.sheet.url set (a Google Apps Script web app, see google-apps-script/Code.gs) each answer is also added to a
 * Google Sheet, and payment receipts are stored in Google Drive.
 */
(function (w) {
  'use strict';
  var d = w.document;
  function $(i) { return d.getElementById(i); }
  function esc(s) { return w.esc ? w.esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function sw(o) { return w.sw ? w.sw(o) : (w.alert(o.title + (o.text ? '\n' + o.text : '')), Promise.resolve({})); }
  function into(el, at) { if (el && typeof el.scrollIntoView == 'function') el.scrollIntoView({ block: at || 'start', behavior: 'smooth' }); }
  var EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/, PHONE = /^\+?[0-9][0-9\s-]{7,16}$/;

  /* ---------- Google Sheet + Drive (Apps Script web app) ---------- */
  function cfg() { return (w.CFG && w.CFG.sheet) || {}; }
  w.sheetOn = function () { return /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(String(cfg().url || '').trim()); };
  function readFile(file, cb) {
    if (file.size > 5 * 1024 * 1024) return cb('The receipt must be 5 MB or smaller.');
    if (!/^(image\/|application\/pdf$)/.test(file.type || '')) return cb('Upload a picture (screenshot) or a PDF.');
    var r = new w.FileReader();
    r.onload = function () { var s = String(r.result || ''); cb(null, { name: file.name, type: file.type, data: s.slice(s.indexOf(',') + 1) }); };
    r.onerror = function () { cb('Could not read the file. Please choose it again.'); };
    r.readAsDataURL(file);
  }
  w.fileRead = readFile;
  // send one answer (and an optional file) to the Google Sheet; cb(error, { fileUrl })
  w.sheetSend = function (kind, data, file, cb) {
    if (!w.sheetOn()) return cb(null, {});
    var go = function (f) {
      // text/plain keeps this a "simple" request, which Apps Script accepts from any site
      w.fetch(String(cfg().url).trim(), { method: 'POST', body: JSON.stringify({ kind: kind, data: data, file: f || null }) })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (j && j.ok) cb(null, j); else cb((j && j.error) || 'The Google Sheet did not accept the form.'); },
          function () { cb('Could not reach the Google Sheet. Check your internet connection and try again.'); });
    };
    if (!file) return go(null);
    readFile(file, function (e, f) { if (e) cb(e); else go(f); });
  };
  /* ---------- Career Hub (CRT) backend: portal.ingageedutech.com/api/v1 ----------
   * College registrations and Career Readiness answers go to the Career Hub's own public endpoints, so they show
   * in its admin. Its API accepts browser requests only from its own site (CORS), so from this website they go
   * through the Supabase Edge Function "crt-forward" (supabase/functions/crt-forward); if that is not deployed,
   * the site posts directly (works once the Career Hub allows this site in its CORS settings). */
  var CRT_PATH = { college: '/public/college-registrations', readiness: '/public/career-readiness' };
  function crtCfg() { return (w.CFG && w.CFG.crt) || {}; }
  function crtMsg(j) {
    if (!j || typeof j != 'object') return '';
    if (j.errors && j.errors.length) return j.errors.map(function (x) { return (x.field ? x.field + ': ' : '') + (x.message || ''); }).join('; ');
    return j.message || j.error || '';
  }
  // cb(error, result, httpStatus)
  w.crtSend = function (kind, payload, cb) {
    var c = crtCfg(), sb = (w.CFG && w.CFG.supabase) || {}, api = String(c.api || '').replace(/\/+$/, ''), path = CRT_PATH[kind];
    if (!path || !api || c.off || typeof w.fetch != 'function') return cb('The Career Hub link is off.', null, 0);
    var post = function (url, body, hd) {
      return w.fetch(url, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json', Accept: 'application/json' }, hd || {}), body: JSON.stringify(body) })
        .then(function (r) { return r.text().then(function (t) { var j = null; try { j = JSON.parse(t); } catch (e) { j = null; } return { r: r, j: j }; }); });
    };
    var direct = function () {
      post(api + path, payload).then(function (x) { if (x.r.ok) cb(null, x.j || {}, x.r.status); else cb(crtMsg(x.j) || 'The Career Hub answered ' + x.r.status + '.', null, x.r.status); },
        function () { cb('The Career Hub could not be reached from this site.', null, 0); });
    };
    var same = false; try { same = new w.URL(api, location.href).origin == location.origin; } catch (e) { same = false; }
    if (same || !sb.url || !sb.key || !c.fn) return direct();
    post(String(sb.url).replace(/\/+$/, '') + '/functions/v1/' + c.fn, { kind: kind, data: payload }, { apikey: sb.key, Authorization: 'Bearer ' + sb.key }).then(function (x) {
      if (x.r.ok && x.j && x.j.ok) return cb(null, x.j.result || {}, x.j.status || 200);
      if (x.r.status == 404 || !x.j) return direct(); // forwarder not deployed yet
      cb(crtMsg(x.j.result) || x.j.error || 'The Career Hub answered ' + (x.j.status || x.r.status) + '.', null, x.j.status || x.r.status);
    }, direct);
  };
  // College registration / Career Readiness: Career Hub (CRT) first, then this site's admin (Supabase / this browser)
  // and the Google Sheet. A form the Career Hub rejects (400) is shown to the visitor to fix; if the Career Hub
  // cannot be reached the answer is still kept in this site's admin, marked "not sent".
  function submit(kind, data, crt, btn, label, done) {
    var reset = function () { btn.disabled = false; btn.textContent = label; };
    var fail = function (m) { reset(); sw({ icon: 'error', title: 'Could not submit', text: m + ' You can also WhatsApp us on 99416 56492.' }); };
    btn.disabled = true; btn.textContent = 'Submitting…';
    w.crtSend(kind, crt, function (e, res, status) {
      if (e && status >= 400 && status < 500 && status != 403 && status != 404 && status != 429) return fail('Please check your answers. ' + e + '.');
      data.crt = e ? 'Not sent: ' + e : 'Sent';
      if (!e && res && (res.id || res.referenceId || res.reference)) data.crtId = res.id || res.referenceId || res.reference;
      var sent = !e;
      w.sheetSend(kind, data, null, function (e1) {
        if (e1 && !sent) return fail(e1);
        if (!w.hubSave) { reset(); return done(res || {}); }
        w.hubSave(kind, data, function (e2) { if (e2 && !sent) return fail(e2); reset(); done(res || {}); });
      });
    });
  }

  /* ---------- pages ---------- */
  function section(id, html) {
    if ($(id)) return $(id);
    var host = $('courses') && $('courses').parentNode; if (!host) return null;
    var s = d.createElement('section'); s.className = 'v fxpage'; s.id = id; s.innerHTML = html;
    host.insertBefore(s, $('courses').nextSibling);
    return s;
  }
  var q = function (n, lab, inner, req, help, bad) { return '<fieldset class="fxq' + (bad ? ' bad' : '') + '"><legend><span class="fxn">' + n + '</span>' + lab + (req ? ' <i>*</i>' : '') + '</legend>' + (help ? '<p class="fxh">' + help + '</p>' : '') + inner + '</fieldset>'; };
  var radios = function (name, opts, val) { return '<div class="fxopts">' + opts.map(function (o) { var v = typeof o == 'string' ? o : o[0], l = typeof o == 'string' ? o : o[1]; return '<label class="fxpick"><input type="radio" name="' + name + '" value="' + esc(v) + '"' + (val === v ? ' checked' : '') + '><span>' + esc(l) + '</span></label>'; }).join('') + '</div>'; };
  var checks = function (name, opts, vals) { return '<div class="fxopts">' + opts.map(function (o) { return '<label class="fxpick"><input type="checkbox" name="' + name + '" value="' + esc(o) + '"' + ((vals || []).indexOf(o) > -1 ? ' checked' : '') + '><span>' + esc(o) + '</span></label>'; }).join('') + '</div>'; };
  var val = function (name) { var e = d.querySelector('input[name="' + name + '"]:checked'); return e ? e.value : ''; };
  var vals = function (name) { return Array.prototype.map.call(d.querySelectorAll('input[name="' + name + '"]:checked'), function (e) { return e.value; }); };
  var txt = function (id) { return String(($(id) || {}).value || '').trim(); };

  /* ===== College registration ===== */
  var PATH = [['College Engagement', '🏛️', '#7c3aed'], ['Registration', '📋', '#2563eb'], ['Pre-Assessment', '📝', '#ea580c'], ['Domain Identification', '🔍', '#0d9488'],
    ['Skill Development', '📚', '#65a30d', '(if required)'], ['Projects, Hackathons & Certifications', '👥', '#0284c7'], ['Internship Selection', '🪪', '#9333ea'], ['Internships & Placements', '💼', '#d97706']];
  var DESIG = ['Principal', 'Director', 'Dean', 'Vice Principal', 'Head of Department', 'Placement Officer', 'Training & Placement Head', 'Management Representative', 'Other'];
  var DEPTS = ['CSE', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil', 'AI & DS', 'AI & ML', 'Other'];
  var YEARS = ['3rd Year', 'Final Year', 'Both 3rd and Final Year', 'Other'];
  function collegePage() {
    section('college-registration', '<div class="w fxw"><p class="fxo">Institutional registration</p><h2 class="fxt">InGage Institutional Registration – <em>Internship Enrolment 2026–27</em></h2>' +
      '<p class="fxl">Greetings from InGage Technologies!</p><p class="fxl">We invite your institution to collaborate with InGage Technologies for the 2026–27 Internship and Career Readiness Programme, designed to equip students with industry-relevant skills, practical exposure, internship opportunities and career preparation.</p>' +
      '<p class="fxl">Through this initiative, institutions can register their interest in facilitating internship enrolment for eligible students and connecting them with industry-oriented learning opportunities.</p>' +
      '<div class="card fxcard"><h3 class="fxph"><em>CAREER</em> Pathway</h3><ol class="fxpath">' + PATH.map(function (p, i) { return '<li style="--c:' + p[2] + '"><span class="fxpi" aria-hidden="true">' + p[1] + '</span><span class="fxpn">' + ('0' + (i + 1)).slice(-2) + '</span><b>' + esc(p[0]) + '</b>' + (p[3] ? '<small>' + p[3] + '</small>' : '') + '</li>'; }).join('') + '</ol></div>' +
      '<div class="card fxcard" id="crf"></div></div>');
  }
  function collegeForm(msg) {
    var f = $('crf'); if (!f) return;
    f.innerHTML = (msg || '') + '<p class="fxreq">Please complete this institutional registration form to express your interest. <i>*</i> marks a required question.</p>' +
      q(1, 'Name of Institution / College', '<input id="cr_c" autocomplete="organization" maxlength="200">', 1) +
      q(2, 'Institution Location (City &amp; District)', '<input id="cr_l" maxlength="200" placeholder="e.g. Coimbatore, Coimbatore District">', 1) +
      q(3, 'Name of Management Representative', '<input id="cr_r" autocomplete="name" maxlength="120">', 1) +
      q(4, 'Designation', radios('cr_d', DESIG) + '<input id="cr_do" class="fxother" placeholder="Your designation" maxlength="120" hidden>', 1) +
      q(5, 'Official Email ID', '<input id="cr_e" type="email" autocomplete="email" maxlength="200">', 1) +
      q(6, 'Mobile Number', '<input id="cr_p" type="tel" autocomplete="tel" placeholder="+91 98765 43210" maxlength="20">', 1) +
      q(7, 'Department(s) Participating', checks('cr_dp', DEPTS) + '<input id="cr_dpo" class="fxother" placeholder="Other department(s)" maxlength="200" hidden>', 1, 'Choose all that apply.') +
      q(8, 'Target Student Year', radios('cr_y', YEARS) + '<input id="cr_yo" class="fxother" placeholder="Which students?" maxlength="200" hidden>', 1) +
      q(9, 'Approximate Number of Students', '<input id="cr_n" type="number" min="1" max="100000" step="1" inputmode="numeric">', 1) +
      '<button type="button" class="btn fxsub" onclick="crSubmit(this)">Submit registration →</button>';
    // "Other" opens a text box for the details
    var other = function (name, box) { var sync = function () { var on = Array.prototype.some.call(d.querySelectorAll('input[name="' + name + '"]:checked'), function (e) { return e.value == 'Other'; }); $(box).hidden = !on; }; Array.prototype.forEach.call(d.querySelectorAll('input[name="' + name + '"]'), function (e) { e.addEventListener('change', sync); }); };
    other('cr_d', 'cr_do'); other('cr_dp', 'cr_dpo'); other('cr_y', 'cr_yo');
  }
  // Career Hub codes for the answers (portal.ingageedutech.com college registration)
  var code = function (s) { return String(s).toUpperCase().replace(/&/g, ' ').replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, ''); };
  var DESIG_CODE = { 'Training & Placement Head': 'TRAINING_PLACEMENT_HEAD' }, DEPT_CODE = { 'AI & DS': 'AI_DS', 'AI & ML': 'AI_ML' }, YEAR_CODE = { '3rd Year': 'THIRD_YEAR', 'Final Year': 'FINAL_YEAR', 'Both 3rd and Final Year': 'BOTH', 'Other': 'OTHER' };
  w.crCollegePayload = function (a) {
    return {
      institutionName: a.college, location: a.location, representativeName: a.rep,
      designation: DESIG_CODE[a.desig] || code(a.desig), designationOther: a.desig == 'Other' ? (a.desigOther || null) : null,
      email: a.email, mobile: a.phone,
      departments: a.depts.map(function (x) { return DEPT_CODE[x] || code(x); }), departmentsOther: a.depts.indexOf('Other') > -1 ? (a.deptsOther || null) : null,
      targetYear: YEAR_CODE[a.year] || code(a.year), targetYearOther: a.year == 'Other' ? a.yearOther : null,
      studentCount: Number(a.students)
    };
  };
  w.crSubmit = function (btn) {
    var a = { college: txt('cr_c'), location: txt('cr_l'), rep: txt('cr_r'), desig: val('cr_d'), desigOther: txt('cr_do'), email: txt('cr_e'), phone: txt('cr_p'),
      depts: vals('cr_dp'), deptsOther: txt('cr_dpo'), year: val('cr_y'), yearOther: txt('cr_yo'), students: txt('cr_n') };
    var n = +a.students, bad = { cr_c: !a.college, cr_l: !a.location, cr_r: !a.rep, cr_d: !a.desig, cr_e: !EMAIL.test(a.email), cr_p: !PHONE.test(a.phone),
      cr_dp: !a.depts.length, cr_y: !a.year || (a.year == 'Other' && !a.yearOther), cr_n: !(n >= 1 && n <= 100000 && Math.floor(n) == n) };
    var miss = Object.keys(bad).filter(function (k) { return bad[k]; });
    Object.keys(bad).forEach(function (k) { var e = $(k) || d.querySelector('input[name="' + k + '"]'), box = e && e.closest('.fxq'); if (box) box.classList.toggle('bad', bad[k]); });
    if (miss.length) {
      into(d.querySelector('#crf .fxq.bad'), 'center');
      return sw({ icon: 'warning', title: 'Please answer every required question', text: miss.length + ' question' + (miss.length > 1 ? 's need' : ' needs') + ' an answer (marked in red).' + (bad.cr_n && a.students ? ' Number of students: 1 to 100000.' : ''), confirmButtonText: 'OK' });
    }
    // what Admin → College registrations on this site shows
    var data = { college: a.college, location: a.location, rep: a.rep, designation: a.desig == 'Other' ? (a.desigOther || 'Other') : a.desig, email: a.email, phone: a.phone,
      departments: a.depts.filter(function (x) { return x != 'Other'; }).concat(a.depts.indexOf('Other') > -1 ? [a.deptsOther || 'Other'] : []).join(', '),
      year: a.year == 'Other' ? a.yearOther : a.year, students: n, source: 'College registration form' };
    submit('college', data, w.crCollegePayload(a), btn, 'Submit registration →', function () {
      collegeForm('<div class="fxok">✅ Thank you! <b>' + esc(data.college) + '</b> is registered for the 2026–27 Internship Enrolment. Our team will contact <b>' + esc(data.rep) + '</b> at ' + esc(data.email) + ' soon.</div>');
      into($('crf'));
    });
  };

  /* ===== Career Readiness Challenge ===== */
  var RATE = [
    ['ratingIndustry', 'Industry readiness', 'How ready are you currently for the industry?', 'Rate your current level of industry readiness based on what you can actually do today—not where you want to be. Do you have the necessary skills that the job role demands?'],
    ['ratingTechnical', 'Technical', 'Rate your Technical Readiness', 'How confident are you with the technical and practical skills related to your field of study or career goal? Examples: Programming, engineering concepts, data analysis, cloud technologies, electronics, design tools, domain-specific software, etc.'],
    ['ratingAi', 'AI', 'Rate your AI Readiness', 'How confident are you in understanding and using AI as part of your academic or professional work? Examples: Google AI Studio, Machine Learning, prompt engineering, NotebookLM, building AI applications, or applying AI to your domain.'],
    ['ratingDigital', 'Digital skills', 'Rate your Digital Skills', 'How confidently can you use digital tools and technologies required during your study and for your employability? Examples: Cloud platforms, productivity tools, collaboration platforms, data tools, digital applications, software tools.'],
    ['ratingCommunication', 'Communication', 'Rate your Communication Skills', 'How confidently can you communicate your ideas with others in academic or professional situations? Examples: AI-based presentations, explaining a technical concept using AI, interviews, professional emails, discussions, teamwork.'],
    ['ratingProblemSolving', 'Problem solving', 'Rate your Problem-Solving Ability', 'How confidently can you understand a problem, identify possible solutions, and apply your knowledge to solve it? Examples: Debugging code, solving engineering problems, analysing data, identifying causes, developing solutions.'],
    ['ratingWorkplace', 'Workplace', 'Rate your Workplace Readiness', 'How prepared are you to work effectively in a professional environment? Examples: Teamwork, professionalism, meeting deadlines, responsibility, adaptability, colleagues, feedback.'],
    ['ratingCertification', 'Certification', 'Rate your Global Certification Readiness', 'How prepared are you to pursue and demonstrate a globally recognised professional certification related to your career goal?'],
    ['ratingStrongestArea', 'Strongest area', 'What is your strongest career-readiness area?', 'Based on your self-assessment above, rate the area where you currently feel most confident.']];
  var DOMAINS = ['Artificial Intelligence & Machine Learning', 'Data Analytics & Data Science', 'Cloud Computing', 'Cybersecurity', 'Software Development & Programming', 'Web & Mobile Application Development',
    'Internet of Things (IoT) & Industrial IoT', 'Robotics & Automation', 'Electronics & Embedded Systems', 'AR / VR / XR & Metaverse', '3D Modelling & Digital Design', 'Digital Marketing & E-Commerce',
    'Finance & FinTech', 'Business & Management', 'Healthcare & HealthTech', 'Manufacturing & Industry 4.0 / 5.0', 'Automotive & Mobility', 'Education & EdTech', 'Media, Animation & Creative Technology',
    'Research & Innovation', 'Consulting & Professional Services', 'Government / Public Sector', 'Entrepreneurship / Startup', 'Not Sure Yet'];
  var ASSETS = ['Knowledge', 'Skills', 'Proof', 'Credential', 'Experience'];
  var CAND = [['A', 'Candidate A: "I know Cloud."'], ['B', 'Candidate B: "I know Cloud" + Project + Demonstrated Skills + Relevant Credential']];
  var SUPPORT = ['Faculty mentor', 'Industry professional', 'Alumni', 'Certification mentor', 'Peer group', 'Other'];
  var PLAN = [['skill30', 'What skill will you build in the next 30 days?'], ['project60', 'What project will you create in the next 60 days?'],
    ['credential90', 'What certification, portfolio, or industry experience will you pursue in the next 90 days?'], ['action7', 'What is the first action you will take within the next 7 days?']];
  var STEPS = [['Your details', 'Start with a few basics.'], ['Readiness', 'Be honest: rate what you can do today, not where you want to be.'], ['Direction', 'Where do you want to be in three years?'],
    ['Career assets', 'Knowledge, skills, proof, credential, experience: what do you have, and what do you need?'], ['Action plan', 'Turn it into action across the next 7, 30, 60 and 90 days.']];
  var CR = { step: 0, a: {}, bad: {} };
  w.CRQ = { RATE: RATE, STEPS: STEPS, MAX: 125 };
  // score (same as the Career Hub): each of the 9 ratings 1–3 = 5, 4–5 = 10 (90); each career asset chosen = 10 (20); candidate B = 15, A = 5. Max 125.
  function score(a) {
    var s = 0;
    RATE.forEach(function (r) { var v = +a[r[0]] || 0; if (v) s += v >= 4 ? 10 : 5; });
    if (a.strongestAsset) s += 10;
    if (a.urgentAsset) s += 10;
    if (a.candidate) s += a.candidate == 'B' ? 15 : 5;
    return s;
  }
  w.crScore = score;
  function readinessPage() {
    section('career-readiness', '<div class="w fxw"><p class="fxo">Career Readiness Challenge</p><h2 class="fxt">Build the Skills. Earn Global Certifications. <em>Get Industry Ready.</em></h2>' +
      '<p class="fxl">Within minutes... Get to know where you stand today &amp; set your career plan for the next 90 days.</p><div class="card fxcard" id="crc"></div></div>');
  }
  function keep() { // remember what is on screen before re-drawing
    var a = CR.a;
    ['name', 'email', 'mobile', 'gap', 'role', 'domain', 'skill30', 'project60', 'credential90', 'action7'].forEach(function (k) { var e = $('crq_' + k); if (e) a[k] = String(e.value || '').trim(); });
    RATE.forEach(function (r) { var v = val('crq_' + r[0]); if (v) a[r[0]] = +v; });
    ['degree', 'strongestAsset', 'urgentAsset', 'candidate'].forEach(function (k) { if (d.querySelector('input[name="crq_' + k + '"]')) a[k] = val('crq_' + k); });
    if (d.querySelector('input[name="crq_support"]')) a.support = vals('crq_support');
  }
  function stepHtml() {
    var a = CR.a, b = CR.bad, n = 0, t = function (k, ph, rows) { return rows ? '<textarea id="crq_' + k + '" rows="' + rows + '" maxlength="1000"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>' + esc(a[k] || '') + '</textarea>' : '<input id="crq_' + k + '" value="' + esc(a[k] || '') + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>'; };
    switch (CR.step) {
      case 0: return q(1, 'Name of the student', t('name').replace('<input', '<input autocomplete="name" maxlength="100"'), 1, '', b.name) +
        q(2, 'Mail ID', t('email').replace('<input', '<input type="email" autocomplete="email" maxlength="255"'), 1, '', b.email) +
        q(3, 'Mobile no', t('mobile', '+919876543210').replace('<input', '<input type="tel" autocomplete="tel"'), 1, '', b.mobile);
      case 1: n = 4;
        return q(4, 'Do you believe your degree alone will get you the career you want?', radios('crq_degree', ['Yes', 'No'], a.degree), 1, '', b.degree) +
          RATE.map(function (r, i) { return q(5 + i, r[2], '<div class="fxscale">' + [1, 2, 3, 4, 5].map(function (v) { return '<label><input type="radio" name="crq_' + r[0] + '" value="' + v + '"' + (+a[r[0]] === v ? ' checked' : '') + '><span>' + v + '</span></label>'; }).join('') + '</div><div class="fxends"><span>1 · Needs significant improvement</span><span>5 · Industry ready</span></div>', 1, r[3], b[r[0]]); }).join('');
      case 2: return q(14, 'What is your biggest gap between where you are today and where you want to be in 3 years?', t('gap', '', 4), 0) +
        q(15, 'In 3 years, what kind of professional do you want to become?', t('role', '', 4), 0) +
        q(16, 'Which industry or domain do you want to work in?', '<select id="crq_domain"><option value="">Choose a domain…</option>' + DOMAINS.map(function (x) { return '<option' + (a.domain == x ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select>', 1, '', b.domain);
      case 3: return q(17, 'Which career asset do you currently have the strongest evidence for?', radios('crq_strongestAsset', ASSETS, a.strongestAsset), 0) +
        q(18, 'Which career asset do you need to build most urgently?', radios('crq_urgentAsset', ASSETS, a.urgentAsset), 0) +
        q(19, 'If you were an employer, which candidate would give you more evidence of capability?', radios('crq_candidate', CAND, a.candidate), 0);
      default: return PLAN.map(function (p, i) { return q(20 + i, p[1], t(p[0], '', 3), 1, '', b[p[0]]); }).join('') +
        q(24, 'Who can support you in your career journey?', checks('crq_support', SUPPORT, a.support), 1, 'Pick at least one.', b.support);
    }
  }
  function crDraw() {
    var c = $('crc'); if (!c) return;
    if (CR.done) return resultHtml(c);
    c.innerHTML = '<ol class="fxsteps" aria-label="Progress">' + STEPS.map(function (s, i) { return '<li class="' + (i < CR.step ? 'done' : i == CR.step ? 'fxcur' : '') + '"><span>' + (i < CR.step ? '✓' : i + 1) + '</span><b>' + s[0] + '</b></li>'; }).join('') + '</ol>' +
      '<p class="fxstep">Step ' + (CR.step + 1) + ' of ' + STEPS.length + '</p><h3 class="fxsh">' + STEPS[CR.step][0] + '</h3><p class="meta" style="margin:0 0 16px">' + STEPS[CR.step][1] + '</p>' +
      '<div class="fxstack">' + stepHtml() + '</div><div class="fxact">' + (CR.step ? '<button type="button" class="btn o" onclick="crBack()">← Back</button>' : '<span></span>') +
      '<button type="button" class="btn fxsub" id="crnext" onclick="crNext(this)">' + (CR.step < STEPS.length - 1 ? 'Continue →' : 'Submit assessment →') + '</button></div>';
  }
  function check() {
    var a = CR.a, b = {};
    if (CR.step == 0) { b.name = !a.name; b.email = !EMAIL.test(a.email || ''); b.mobile = !/^\+?[0-9]{8,15}$/.test(String(a.mobile || '').replace(/[\s-]/g, '')); }
    if (CR.step == 1) { b.degree = !a.degree; RATE.forEach(function (r) { b[r[0]] = !a[r[0]]; }); }
    if (CR.step == 2) b.domain = !a.domain;
    if (CR.step == 4) { PLAN.forEach(function (p) { b[p[0]] = !a[p[0]]; }); b.support = !(a.support && a.support.length); }
    Object.keys(b).forEach(function (k) { if (!b[k]) delete b[k]; });
    CR.bad = b; return !Object.keys(b).length;
  }
  w.crBack = function () { keep(); CR.bad = {}; CR.step = Math.max(0, CR.step - 1); crDraw(); top(); };
  w.crNext = function (btn) {
    keep();
    if (!check()) { crDraw(); var e = d.querySelector('#crc .fxq.bad'); into(e, 'center'); return; }
    if (CR.step < STEPS.length - 1) { CR.step++; crDraw(); top(); return; }
    var a = CR.a, s = score(a), data = { name: a.name, email: a.email, phone: a.mobile, domain: a.domain, score: s, total: 125, degreeAloneEnough: a.degree,
      biggestGap: a.gap || '', futureRole: a.role || '', strongestAsset: a.strongestAsset || '', urgentAsset: a.urgentAsset || '', candidateChoice: a.candidate || '',
      skillIn30Days: a.skill30, projectIn60Days: a.project60, credentialIn90Days: a.credential90, firstActionIn7Days: a.action7, supportSources: (a.support || []).join(', '), source: 'Career Readiness Challenge' };
    RATE.forEach(function (r) { data[r[0]] = a[r[0]]; });
    submit('readiness', data, w.crReadinessPayload(a), btn, 'Submit assessment →', function (res) {
      var ok = res && +res.maxScore > 0 && res.score != null; // the Career Hub's own score, when it answered
      CR.done = { score: ok ? +res.score : s, max: ok ? +res.maxScore : 125 }; crDraw(); top();
    });
  };
  function top() { into($('crc')); }
  // the Career Hub's format (portal.ingageedutech.com career readiness)
  var up = function (x) { return String(x || '').toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, ''); };
  w.crReadinessPayload = function (a) {
    var p = { name: a.name, email: a.email, mobile: String(a.mobile || '').replace(/[\s-]/g, ''), degreeAloneEnough: a.degree == 'Yes' };
    RATE.forEach(function (r) { p[r[0]] = +a[r[0]]; });
    p.biggestGap = a.gap || undefined; p.futureRole = a.role || undefined; p.targetDomain = a.domain;
    p.strongestAsset = a.strongestAsset ? up(a.strongestAsset) : undefined; p.urgentAsset = a.urgentAsset ? up(a.urgentAsset) : undefined; p.candidateChoice = a.candidate || undefined;
    p.skillIn30Days = a.skill30; p.projectIn60Days = a.project60; p.credentialIn90Days = a.credential90; p.firstActionIn7Days = a.action7;
    p.supportSources = (a.support || []).map(up);
    return p;
  };
  function resultHtml(c) {
    var a = CR.a, s = CR.done.score, mx = CR.done.max || 125, pct = Math.round(s / mx * 100), first = String(a.name || '').split(/\s+/)[0];
    c.innerHTML = '<div class="fxres"><div class="fxring" style="--p:' + pct + '" role="img" aria-label="Score ' + s + ' out of ' + mx + '"><div><b>' + s + '</b> <span>out of ' + mx + '</span></div></div>' +
      '<div><h3 class="fxsh">Well done, ' + esc(first) + '! 🎉</h3><p class="meta" style="margin:0">Your score is the sum of your readiness ratings, the career assets you chose and your pick between the two candidates. Ratings of 1–3 earn 5 marks and 4–5 earn 10.</p></div></div>' +
      '<h4 class="fxh4">How you rated yourself</h4><div class="fxbars">' + RATE.map(function (r) { var v = +a[r[0]] || 0; return '<div><span>' + esc(r[1]) + '</span><i><b style="width:' + v * 20 + '%"></b></i><em>' + v + '/5</em></div>'; }).join('') + '</div>' +
      '<h4 class="fxh4">Your action plan</h4><ul class="fxplan">' + [['Within 7 days', a.action7], ['Next 30 days', a.skill30], ['Next 60 days', a.project60], ['Next 90 days', a.credential90]].map(function (p) { return '<li><b>' + p[0] + '</b><span>' + esc(p[1]) + '</span></li>'; }).join('') + '</ul>' +
      '<div class="fxcta"><div><b>Want to level up your skills even more? 🚀</b><p class="meta" style="margin:4px 0 0">Your next big opportunity is one click away.</p></div><a class="btn" href="#courses">Explore courses →</a></div>';
  }
  w.crReset = function () { CR.step = 0; CR.a = {}; CR.bad = {}; CR.done = null; if (w.US) { CR.a.name = w.US.name || ''; CR.a.email = w.US.email || ''; } crDraw(); };

  /* ---------- styles ---------- */
  var css = '.fxw{max-width:880px}.fxo{margin:0 0 8px;color:#4a7a10;font:800 13px Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase}.fxt{margin:0 0 14px;line-height:1.15}.fxt em{font-style:normal}' +
    '.fxl{color:#3d4a5c;font-size:16.5px;line-height:1.65;margin:0 0 14px;max-width:62ch}.fxcard{margin-top:22px;padding:28px;border-radius:22px;background:#fff}' +
    '.fxph{margin:0 0 18px;font-size:26px}.fxph em{font-style:normal;color:#5f8f1a}' +
    '.fxpath{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(8,1fr);gap:8px;counter-reset:p}.fxpath li{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:12px 4px;border-radius:16px;background:color-mix(in srgb,var(--c) 7%,#fff)}' +
    '.fxpath li+li:before{content:"›";position:absolute;left:-9px;top:34px;width:16px;height:16px;border-radius:50%;background:#0f1f3d;color:#fff;font:700 12px/15px Inter,sans-serif;z-index:1}' +
    '.fxpi{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font-size:24px;background:var(--c);box-shadow:0 0 0 5px color-mix(in srgb,var(--c) 18%,#fff)}.fxpn{margin-top:-14px;background:#fff;color:var(--c);border:2px solid var(--c);border-radius:999px;font:800 11px Inter,sans-serif;padding:1px 8px}' +
    '.fxpath b{font-size:12.5px;line-height:1.25;color:#0f1f3d}.fxpath small{font-size:11px;color:#6b7686}' +
    '@media(max-width:900px){.fxpath{grid-template-columns:repeat(4,1fr);row-gap:14px}.fxpath li:nth-child(5):before{display:none}}@media(max-width:520px){.fxpath{grid-template-columns:repeat(2,1fr)}.fxpath li:nth-child(odd):before{display:none}}' +
    '.fxreq{color:#55606e;margin:0 0 18px}.fxreq i,.fxq i{color:#c62828;font-style:normal}' +
    '.fxq{margin:0 0 14px;padding:18px 20px;border:1px solid #e3e8ef;border-radius:16px;background:#fff;min-width:0}.fxq legend,.fxq>label{float:left;width:100%;padding:0;margin:0 0 10px;font-weight:700;font-size:15.5px;color:#0f1f3d;text-transform:none;letter-spacing:0;line-height:1.45}.fxq legend+*,.fxq>label+*{clear:both}' +
    '.fxq.bad{border-color:#e57373;box-shadow:inset 0 4px 0 #fde3e3}.fxq input:not([type=radio]):not([type=checkbox]),.fxq select,.fxq textarea{width:100%;margin:0}' +
    '.fxn{display:inline-grid;place-items:center;min-width:26px;height:26px;padding:0 6px;margin-right:10px;border-radius:8px;background:#eef6e2;color:#3d6b0e;font:800 13px Inter,sans-serif;vertical-align:1px}' +
    '.fxh{clear:both;margin:0 0 12px;color:#6b7686;font-size:14px;line-height:1.55}.fxopts{display:flex;flex-wrap:wrap;gap:8px}' +
    '.fxpick{display:inline-flex;align-items:center;gap:8px;margin:0;padding:9px 14px;border:1.5px solid #dfe5ec;border-radius:12px;cursor:pointer;font:500 14px Inter,sans-serif;color:#1f2d44;text-transform:none;letter-spacing:0;background:#fff}' +
    '.fxpick input{width:auto;margin:0;accent-color:#5f8f1a}.fxpick:has(input:checked){border-color:#7fae2e;background:#f3f9ea}' +
    '.fxother{margin:10px 0 0!important}.fxother[hidden]{display:none!important}.fxfile{display:block;margin:0;padding:16px;border:2px dashed #cfd8e3;border-radius:14px;text-align:center;cursor:pointer;color:#3d4a5c;font-weight:600;text-transform:none;letter-spacing:0}.fxfile:hover{border-color:#7fae2e;background:#f8fbf3}.fxfile input{display:none}' +
    '.fxsub{margin-top:8px}.fxok{padding:16px 18px;margin:0 0 18px;border-radius:14px;background:#e7f6d6;color:#24480a;line-height:1.55}' +
    '.fxsteps{list-style:none;margin:0 0 22px;padding:0;display:grid;grid-template-columns:repeat(5,1fr)}.fxsteps li{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}' +
    '.fxsteps li+li:before{content:"";position:absolute;top:15px;right:50%;width:100%;height:2px;background:#e3e8ef}.fxsteps li.done:before,.fxsteps li.fxcur:before{background:#7fae2e}' +
    '.fxsteps span{position:relative;z-index:1;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font:700 14px Inter,sans-serif;background:#fff;border:2px solid #cfd8e3;color:#6b7686}' +
    '.fxsteps .done span{background:#7fae2e;border-color:#7fae2e;color:#0f1f3d}.fxsteps .fxcur span{border-color:#7fae2e;color:#3d6b0e;box-shadow:0 0 0 4px rgba(127,174,46,.15)}.fxsteps b{font-size:12px;color:#6b7686}.fxsteps .fxcur b{color:#0f1f3d}' +
    '.fxstep{margin:0;color:#6b7686;font-size:13px;font-weight:600}.fxsh{margin:2px 0 4px;font-size:22px}' +
    '.fxscale{display:flex;gap:8px}.fxscale label{flex:1;margin:0}.fxscale input{position:absolute;opacity:0}.fxscale span{display:grid;place-items:center;height:44px;border:1.5px solid #dfe5ec;border-radius:12px;font-weight:800;cursor:pointer;background:#fff}.fxscale input:checked+span{background:#7fae2e;border-color:#7fae2e;color:#0f1f3d}.fxscale input:focus-visible+span{outline:2px solid #0b3272}' +
    '.fxends{display:flex;justify-content:space-between;gap:8px;margin-top:6px;font-size:12px;color:#6b7686}' +
    '.fxact{display:flex;justify-content:space-between;gap:10px;margin-top:8px}' +
    '.fxres{display:flex;gap:22px;align-items:center;flex-wrap:wrap}.fxring{width:150px;height:150px;border-radius:50%;flex:none;display:grid;place-items:center;background:conic-gradient(#7fae2e calc(var(--p)*1%),#e8edf3 0)}' +
    '.fxring>div{width:118px;height:118px;border-radius:50%;background:#fff;display:grid;place-items:center;align-content:center}.fxring b{font-size:36px;line-height:1;color:#0f1f3d}.fxring span{font-size:12px;color:#6b7686}' +
    '.fxh4{margin:26px 0 12px;font-size:16px}.fxbars{display:grid;gap:8px}.fxbars div{display:grid;grid-template-columns:140px 1fr 40px;gap:10px;align-items:center;font-size:14px}.fxbars i{height:10px;border-radius:999px;background:#e8edf3;overflow:hidden}.fxbars i b{display:block;height:100%;background:#7fae2e;border-radius:999px}.fxbars em{font-style:normal;font-weight:700;text-align:right}' +
    '.fxplan{list-style:none;margin:0;padding:0;display:grid;gap:8px}.fxplan li{display:grid;grid-template-columns:120px 1fr;gap:12px;padding:12px 14px;border:1px solid #e3e8ef;border-radius:12px}.fxplan b{color:#3d6b0e}' +
    '.fxcta{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-top:24px;padding:18px 20px;border-radius:16px;background:#0f1f3d;color:#fff}.fxcta .meta{color:#cbd5e1}' +
    '@media(max-width:600px){.fxcard{padding:18px}.fxq{padding:14px}.fxbars div{grid-template-columns:100px 1fr 36px}.fxplan li{grid-template-columns:1fr}.fxsteps b{font-size:10.5px}}';
  try { var st = d.createElement('style'); st.textContent = css; d.head.appendChild(st); } catch (e) { /* no head */ }

  /* ---------- start ---------- */
  function init() {
    collegePage(); readinessPage();
    if ($('crf') && !$('crf').innerHTML) collegeForm();
    if ($('crc') && !$('crc').innerHTML) w.crReset();
  }
  init();
  w.addEventListener('load', function () { init(); if (/^#(college-registration|career-readiness)$/.test(location.hash) && w.route) w.route(); });
  if (/^#(college-registration|career-readiness)$/.test(location.hash) && w.route) w.route();
})(window);
