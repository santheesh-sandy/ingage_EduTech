// Course categories, the student dashboard (student-dash.js) and the Career Hub admin pages + registration form
// (career-hub.js). Without Supabase everything is stored in this browser (sf_hub).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSite, sleep } from './helpers.mjs';

const EMAIL = 'learner@test.in';
const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
const enr = (ci) => ({ [ci]: { txn: 'T' + ci, inv: 'ING/' + ci, date: '19/11/2026', amt: 4999, list: 4999, pm: 'UPI', done: [] } });
async function learner(courses = [1]) {
  const s = await loadSite({ url: 'https://site.test/#home', storage: { sf_enr: JSON.stringify({ [EMAIL]: Object.assign({}, ...courses.map(enr)) }) } });
  s.w.US = { email: EMAIL, name: 'Test Learner', role: 's' }; s.w.upd();
  return s;
}
const hub = (w) => JSON.parse(w.localStorage.getItem('sf_hub') || '[]');

test('course categories group every department and filter the course list', async () => {
  const s = await loadSite({ url: 'https://site.test/#courses' });
  const w = s.w, all = w.cxVis().length;
  assert.equal(w.D[0], 'All');
  assert.ok(w.D.length <= 9, 'a few clear categories: ' + w.D.join(', '));
  assert.equal(new Set(w.D).size, w.D.length, 'no repeated category');
  let sum = 0;
  for (const c of w.D.slice(1)) { w.dep = c; w.render(); sum += w.document.querySelectorAll('#cl > .card:not(.gcard)').length; }
  assert.equal(sum, all, 'every course is in exactly one category');
  assert.equal(w.catOf(w.cf(6)), 'Networking & Security');
  w.dep = 'All'; w.render(); await sleep(20);
  assert.equal(w.document.querySelectorAll('#cl .gcard').length, 0, 'Google programs are not mixed into the InGage list');
  assert.equal(w.$('gsec'), null, 'Google programs have their own page on the website');
  assert.ok(w.document.querySelector('#cl .lxc .lxb'), 'some courses are marked High demand');
  assert.ok(w.document.querySelector('#cl .lxc .lxg'), 'InGage cards show the course details');
  assert.deepEqual(s.errors, []);
});

test('student dashboard: learning, career tools and profile; a course opens its lessons', async () => {
  const s = await learner([1, 12]); const w = s.w;
  w.location.hash = '#learn'; await sleep(80);
  const tabs = [...w.document.querySelectorAll('.sdt button')].map(text);
  assert.deepEqual(tabs, ['📚 My courses (2)', '🧭 Explore', '📄 Resume builder', '💼 Internships & jobs', '🎯 Placement preparation', '🎓 Certification', '🤝 Alumni community', '👤 Profile']);
  assert.deepEqual([...w.document.querySelectorAll('.sdt .sdgh')].map(text), ['LEARNING', 'CAREER', 'ACCOUNT']);
  assert.equal(w.document.querySelectorAll('.sdc').length, 2);
  w.sdOpen(12); await sleep(30);
  assert.ok(w.document.querySelector('#lw .ug'), 'lesson player');
  assert.match(text(w.$('lw')), /Computer Network through LAN & WAN/);
  w.sdTab('explore'); await sleep(30);
  assert.equal([...w.document.querySelectorAll('#sdgp .sdp')].length, 5, 'InGage + Google programs');
  assert.ok(w.document.querySelectorAll('.sdpanel .card.cc').length >= 20, 'InGage courses');
  w.sdTab('jobs'); await sleep(10);
  assert.match(text(w.$('lw')), /Career Readiness Challenge/);
  assert.match(text(w.$('lw')), /Unlocks at 50% progress/, 'career tools open at the course milestones');
  w.sdTab('cert'); await sleep(10);
  assert.equal(w.document.querySelectorAll('.sdcr').length, 2); assert.match(text(w.$('lw')), /lessons? to go/);
  // finish course 1: every tool opens
  const all = JSON.parse(w.localStorage.getItem('sf_enr'));
  all[EMAIL][1].done = w.mods(w.cf(1)).flatMap((m) => m.ls.map((l) => l.id));
  w.localStorage.setItem('sf_enr', JSON.stringify(all)); w.LC = 1;
  w.sdTab('resume'); await sleep(10);
  assert.ok(w.$('rsp'), 'resume preview'); assert.ok(w.$('rf_nm'), 'resume form');
  w.sdTab('jobs'); await sleep(10);
  const apply = [...w.document.querySelectorAll('#lw button')].find((b) => text(b) == 'Apply'); assert.ok(apply, 'job openings');
  apply.click(); await sleep(10);
  assert.equal(w.location.hash, '#learn', 'applying keeps the dashboard open');
  assert.ok([...w.document.querySelectorAll('#lw button')].some((b) => text(b) == '✓ Applied'));
  [...w.document.querySelectorAll('#lw button')].find((b) => /Build resume for this role/.test(text(b))).click(); await sleep(10);
  assert.match(text(w.document.querySelector('.sdt button.on')), /Resume builder/, 'role resume opens the Resume builder tab');
  w.sdTab('prep'); await sleep(10);
  assert.ok(w.document.querySelectorAll('#lw .prep-i').length >= 3, 'placement checklist'); assert.match(text(w.$('lw')), /Aptitude practice/);
  w.sdTab('cert'); await sleep(10);
  w.sdCert(1); await sleep(10);
  assert.ok(w.document.querySelector('#lw .pc'), 'the certificate'); assert.match(text(w.$('lw')), /Download PDF/);
  w.sdTab('alumni'); await sleep(10);
  w.alJoin(); await sleep(10);
  assert.equal(w.location.hash, '#learn'); assert.match(text(w.$('lw')), /You are in the alumni community/);
  w.sdTab('profile'); await sleep(10);
  w.$('sd_n').value = 'Renamed Learner'; w.$('sd_p').value = '9876543210'; w.sdSave(); await sleep(10);
  assert.equal(w.US.name, 'Renamed Learner');
  assert.equal(JSON.parse(w.localStorage.getItem('sf_users'))[EMAIL].ph, '9876543210');
  assert.match(text(w.$('lw')), /IT Network System Administrator.*Paid/);
  assert.deepEqual(s.errors, []);
});

test('registration form → queue → verify payment creates the student account', async () => {
  const s = await loadSite({ url: 'https://site.test/#register' }); const w = s.w;
  assert.ok(w.$('register').classList.contains('on'), 'the form page opens');
  w.$('rg_n').value = 'Asha R'; w.$('rg_e').value = 'asha@test.in'; w.$('rg_p').value = '9000000001';
  w.$('rg_c').value = 'Google Generative AI Program'; w.$('rg_t').value = 'TXN1';
  w.$('rg_co').value = 'PSG College'; w.$('rg_a').value = '4999'; w.$('rg_pn').value = 'R Kumar'; w.$('rg_u').value = '412345678901';
  const btn = w.document.querySelector('#rgf .fxsub');
  w.hubRegister(btn); await sleep(10);
  assert.equal(hub(w).length, 0, 'the receipt screenshot is required');
  Object.defineProperty(w.$('rg_f'), 'files', { value: [new w.File(['x'], 'receipt.png', { type: 'image/png' })] });
  w.hubRegister(btn); await sleep(60);
  assert.match(text(w.$('rgf')), /Thank you, Asha R/);
  assert.equal(hub(w).length, 1); assert.equal(hub(w)[0].status, 'pending');
  const r = hub(w)[0].data;
  assert.equal(r.college, 'PSG College'); assert.equal(r.amount, 4999); assert.equal(r.payee, 'R Kumar'); assert.equal(r.utr, '412345678901');
  assert.equal(r.receiptName, 'receipt.png'); assert.match(r.receipt, /^data:image\/png;base64,/, 'without Google Sheet the small receipt is kept with the record');

  w.US = { email: 'admin@ingage.in', name: 'Admin', role: 'a' }; w.upd();
  w.AT = 'hreg'; w.location.hash = '#admin'; await sleep(80);
  assert.match(text(w.$('adb')), /CAREER HUB.*Registrations \(1\).*College registrations.*Students.*Users.*Courses.*Batches.*Career Readiness/);
  assert.match(text(w.document.querySelector('.hbtbl tbody')), /Asha R.*Google Generative AI Program.*Pending/);
  const grp = (k) => w.document.querySelector('.ads .adgp[data-g="' + k + '"]');
  assert.ok(!grp('hub').classList.contains('shut'), 'the group of the open page is open');
  assert.ok(grp('learn').classList.contains('shut'), 'other groups start closed');
  w.hubGrp('learn'); assert.ok(!grp('learn').classList.contains('shut'), 'clicking LEARNING shows its options');
  w.hubGrp('hub'); assert.ok(grp('hub').classList.contains('shut'), 'clicking CAREER HUB hides its options');
  w.hubGrp('hub');
  // another script redraws Admin with an older renderer (staff sign-in data load): the sidebar and page come back
  w.AT = 'husr'; w.adRender(); await sleep(10);
  w.$('adb').innerHTML = '<div class="xo"><span class="chip">📊 Overview</span></div>'; await sleep(30);
  assert.ok(w.document.querySelector('#adb > .adl .ads'), 'sidebar restored');
  assert.match(text(w.document.querySelector('.adm')), /Users/);
  w.AT = 'hreg'; w.adRender(); await sleep(10);
  w.hubSet(hub(w)[0].id, 'verified'); await sleep(10);
  const st = hub(w).filter((r) => r.kind == 'student');
  assert.equal(st.length, 1); assert.equal(st[0].data.code, 'ING-000001'); assert.equal(st[0].data.email, 'asha@test.in');
  w.AT = 'hstu'; w.adRender();
  assert.match(text(w.document.querySelector('.hbtbl tbody')), /ING-000001\s*Asha R/);
  w.AT = 'hcrs'; w.adRender(); w.hubSeed(); await sleep(10);
  assert.equal(w.document.querySelectorAll('.hbcard').length, 5);
  assert.deepEqual(s.errors, []);
});

// a fake Career Hub (CRT) backend: records what the site sends and answers like portal.ingageedutech.com/api/v1
function crtHub(answer = () => ({ status: 201, body: { id: 'CR-1' } })) {
  const sent = [];
  const net = async (u, o) => {
    if (!/\/api\/v1\/public\/(college-registrations|career-readiness)$/.test(u)) return null;
    const body = JSON.parse(o.body); sent.push({ url: u, body });
    const a = answer(u, body);
    if (a === 'down') throw new Error('network');
    return { ok: a.status < 400, status: a.status, text: async () => JSON.stringify(a.body) };
  };
  return { sent, net };
}
async function fillCollege(w, { year = 'Final Year', yearOther = '' } = {}) {
  const doc = w.document;
  w.$('cr_c').value = 'PSG College of Technology'; w.$('cr_l').value = 'Coimbatore, Coimbatore'; w.$('cr_r').value = 'Dr. Meena';
  doc.querySelector('input[name="cr_d"][value="Training & Placement Head"]').checked = true;
  w.$('cr_e').value = 'principal@psg.test'; w.$('cr_p').value = '+91 98765 43210';
  for (const v of ['CSE', 'AI & DS', 'Other']) doc.querySelector(`input[name="cr_dp"][value="${v}"]`).checked = true;
  w.$('cr_dpo').value = 'Biotech';
  doc.querySelector(`input[name="cr_y"][value="${year}"]`).checked = true; w.$('cr_yo').value = yearOther; w.$('cr_n').value = '240';
}

test('college registration: the 9 questions are sent to the Career Hub backend and listed in Admin', async () => {
  const hubApi = crtHub();
  const s = await loadSite({ url: 'https://site.test/#college-registration', net: hubApi.net }); const w = s.w, doc = w.document;
  assert.ok(w.$('college-registration').classList.contains('on'), 'the page opens');
  assert.equal(doc.querySelectorAll('.fxpath li').length, 8, 'eight pathway steps');
  assert.deepEqual([...doc.querySelectorAll('#crf .fxq legend')].map((l) => text(l).replace(/\s*\*$/, '')), ['1Name of Institution / College', '2Institution Location (City & District)', '3Name of Management Representative',
    '4Designation', '5Official Email ID', '6Mobile Number', '7Department(s) Participating', '8Target Student Year', '9Approximate Number of Students']);
  assert.equal(doc.querySelectorAll('input[name="cr_d"]').length, 9); assert.equal(doc.querySelectorAll('input[name="cr_dp"]').length, 9); assert.equal(doc.querySelectorAll('input[name="cr_y"]').length, 4);
  const btn = () => doc.querySelector('#crf .fxsub');
  w.crSubmit(btn()); await sleep(10);
  assert.equal(doc.querySelectorAll('#crf .fxq.bad').length, 9, 'every unanswered question is marked');
  // "Other" year needs the details
  await fillCollege(w, { year: 'Other' });
  assert.equal(w.$('cr_yo').hidden, true, 'the box opens only when Other is picked');
  doc.querySelector('input[name="cr_y"][value="Other"]').dispatchEvent(new w.Event('change'));
  assert.equal(w.$('cr_yo').hidden, false);
  w.crSubmit(btn()); await sleep(10);
  assert.equal(hubApi.sent.length, 0); assert.ok(w.$('cr_yo').closest('.fxq').classList.contains('bad'));
  w.$('cr_yo').value = 'Pre-final year MBA'; w.crSubmit(btn()); await sleep(30);
  assert.equal(hubApi.sent.length, 1);
  assert.match(hubApi.sent[0].url, /^https:\/\/portal\.ingageedutech\.com\/api\/v1\/public\/college-registrations$/);
  assert.deepEqual(hubApi.sent[0].body, {
    institutionName: 'PSG College of Technology', location: 'Coimbatore, Coimbatore', representativeName: 'Dr. Meena',
    designation: 'TRAINING_PLACEMENT_HEAD', designationOther: null, email: 'principal@psg.test', mobile: '+91 98765 43210',
    departments: ['CSE', 'AI_DS', 'OTHER'], departmentsOther: 'Biotech', targetYear: 'OTHER', targetYearOther: 'Pre-final year MBA', studentCount: 240,
  });
  assert.match(text(w.$('crf')), /Thank you! PSG College of Technology is registered/);
  const r = hub(w); assert.equal(r.length, 1); assert.equal(r[0].kind, 'college');
  assert.deepEqual([r[0].data.departments, r[0].data.designation, r[0].data.year, r[0].data.students, r[0].data.crt, r[0].data.crtId], ['CSE, AI & DS, Biotech', 'Training & Placement Head', 'Pre-final year MBA', 240, 'Sent', 'CR-1']);
  // Admin → College registrations shows it, marked as in the Career Hub, with a link to the Career Hub admin
  w.US = { email: 'admin@ingage.in', name: 'Admin', role: 'a' }; w.upd(); w.AT = 'hcol'; w.location.hash = '#admin'; await sleep(80);
  assert.match(text(doc.querySelector('.hbtbl tbody')), /PSG College of Technology.*Dr\. Meena.*Training & Placement Head.*principal@psg\.test.*CSE, AI & DS, Biotech.*Pre-final year MBA.*240.*In Career Hub/);
  assert.ok([...doc.querySelectorAll('.adm a.btn')].some((a) => /Career Hub admin/.test(text(a)) && a.href.startsWith('https://portal.ingageedutech.com')));
  assert.deepEqual(s.errors, []);
});

test('college registration: Career Hub errors are shown; if it is down the answer is kept for Admin', async () => {
  let mode = 'invalid';
  const hubApi = crtHub(() => (mode == 'down' ? 'down' : { status: 400, body: { errors: [{ field: 'email', message: 'must be a well-formed email address' }] } }));
  const s = await loadSite({ url: 'https://site.test/#college-registration', net: hubApi.net }); const w = s.w;
  await fillCollege(w);
  w.crSubmit(w.document.querySelector('#crf .fxsub')); await sleep(30);
  assert.equal(hub(w).length, 0, 'a rejected form is not saved');
  assert.doesNotMatch(text(w.$('crf')), /Thank you/);
  mode = 'down';
  w.crSubmit(w.document.querySelector('#crf .fxsub')); await sleep(30);
  assert.match(text(w.$('crf')), /Thank you/);
  assert.match(hub(w)[0].data.crt, /^Not sent/);
  assert.deepEqual(s.errors, []);
});

test('career readiness challenge: 5 steps, sent to the Career Hub, its score is shown', async () => {
  const hubApi = crtHub(() => ({ status: 201, body: { id: 'RD-9', score: 100, maxScore: 125 } }));
  const s = await loadSite({ url: 'https://site.test/#career-readiness', net: hubApi.net }); const w = s.w, doc = w.document;
  assert.ok(w.$('career-readiness').classList.contains('on'));
  const next = () => w.crNext(w.$('crnext'));
  const pick = (n, v) => { doc.querySelector(`input[name="crq_${n}"][value="${v}"]`).checked = true; };
  next(); await sleep(5);
  assert.equal(doc.querySelectorAll('#crc .fxq.bad').length, 3, 'step 1 needs name, mail and mobile');
  w.$('crq_name').value = 'Asha R'; w.$('crq_email').value = 'asha@test.in'; w.$('crq_mobile').value = '+91 98765 43210'; next(); await sleep(5);
  assert.match(text(doc.querySelector('.fxstep')), /Step 2 of 5/);
  assert.equal(doc.querySelectorAll('.fxscale').length, 9, 'nine 1–5 ratings (Q5–Q13)');
  assert.match(text(doc.querySelectorAll('#crc .fxq legend')[9]), /^13What is your strongest career-readiness area/);
  pick('degree', 'No'); w.CRQ.RATE.forEach((r, i) => pick(r[0], i < 4 ? 5 : 2)); next(); await sleep(5);
  next(); await sleep(5); assert.ok(doc.querySelector('#crc .fxq.bad'), 'domain is required');
  w.$('crq_domain').value = 'Cloud Computing'; next(); await sleep(5);
  pick('strongestAsset', 'Knowledge'); pick('urgentAsset', 'Proof'); pick('candidate', 'B'); next(); await sleep(5);
  ['skill30', 'project60', 'credential90', 'action7'].forEach((k) => { w.$('crq_' + k).value = 'Plan ' + k; });
  pick('support', 'Alumni'); pick('support', 'Faculty mentor'); next(); await sleep(30);
  assert.equal(hubApi.sent.length, 1);
  const p = hubApi.sent[0].body;
  assert.match(hubApi.sent[0].url, /\/api\/v1\/public\/career-readiness$/);
  assert.deepEqual([p.name, p.email, p.mobile, p.degreeAloneEnough, p.targetDomain, p.strongestAsset, p.urgentAsset, p.candidateChoice], ['Asha R', 'asha@test.in', '+919876543210', false, 'Cloud Computing', 'KNOWLEDGE', 'PROOF', 'B']);
  assert.deepEqual([p.ratingIndustry, p.ratingCertification, p.ratingStrongestArea], [5, 2, 2]);
  assert.deepEqual(p.supportSources.sort(), ['ALUMNI', 'FACULTY_MENTOR']);
  assert.deepEqual([p.skillIn30Days, p.projectIn60Days, p.credentialIn90Days, p.firstActionIn7Days], ['Plan skill30', 'Plan project60', 'Plan credential90', 'Plan action7']);
  // the site's own score agrees with the Career Hub's: 4×10 + 5×5 ratings + 10 + 10 assets + 15 candidate B = 100
  assert.match(text(w.$('crc')), /100 out of 125/);
  assert.match(text(w.$('crc')), /Within 7 days\s*Plan action7/);
  const r = hub(w); assert.equal(r.length, 1); assert.equal(r[0].kind, 'readiness');
  assert.deepEqual([r[0].data.score, r[0].data.domain, r[0].data.ratingAi, r[0].data.crt], [100, 'Cloud Computing', 5, 'Sent']);
  assert.equal(w.crScore({}), 0);
  assert.deepEqual(s.errors, []);
});
