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
  w.dep = 'InGage + Google'; w.render(); await sleep(20);
  assert.equal(w.document.querySelectorAll('#cl > .gcard').length, 5, 'Google programs show as course cards');
  assert.ok(w.document.querySelector('#chips .gchip.on'), 'InGage + Google chip');
  w.dep = 'All'; w.render(); await sleep(20);
  assert.equal(w.document.querySelectorAll('#cl > .gcard').length, 5, 'and under All, after the InGage courses');
  assert.deepEqual(s.errors, []);
});

test('student dashboard: My courses, Explore, Career Hub and Profile; a course opens its lessons', async () => {
  const s = await learner([1, 12]); const w = s.w;
  w.location.hash = '#learn'; await sleep(80);
  const tabs = [...w.document.querySelectorAll('.sdt button')].map(text);
  assert.deepEqual(tabs, ['📚 My courses (2)', '🧭 Explore', '💼 Career Hub', '👤 Profile']);
  assert.equal(w.document.querySelectorAll('.sdc').length, 2);
  w.sdOpen(12); await sleep(30);
  assert.ok(w.document.querySelector('#lw .ug'), 'lesson player');
  assert.match(text(w.$('lw')), /Computer Network through LAN & WAN/);
  w.sdTab('explore'); await sleep(30);
  assert.equal([...w.document.querySelectorAll('#sdgp .sdp')].length, 5, 'InGage + Google programs');
  assert.ok(w.document.querySelectorAll('.sdpanel .card.cc').length >= 20, 'InGage courses');
  w.sdTab('hub'); await sleep(10);
  assert.match(text(w.$('lw')), /Career Readiness Challenge/);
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
  w.hubRegister(w.document.querySelector('#rgf .btn')); await sleep(10);
  assert.match(text(w.$('rgf')), /Thank you, Asha R/);
  assert.equal(hub(w).length, 1); assert.equal(hub(w)[0].status, 'pending');

  w.US = { email: 'admin@ingage.in', name: 'Admin', role: 'a' }; w.upd();
  w.AT = 'hreg'; w.location.hash = '#admin'; await sleep(80);
  assert.match(text(w.$('adb')), /CAREER HUB.*Registrations \(1\).*College registrations.*Students.*Users.*Courses.*Batches.*Career Readiness/);
  assert.match(text(w.document.querySelector('.hbtbl tbody')), /Asha R.*Google Generative AI Program.*Pending/);
  w.hubSet(hub(w)[0].id, 'verified'); await sleep(10);
  const st = hub(w).filter((r) => r.kind == 'student');
  assert.equal(st.length, 1); assert.equal(st[0].data.code, 'ING-000001'); assert.equal(st[0].data.email, 'asha@test.in');
  w.AT = 'hstu'; w.adRender();
  assert.match(text(w.document.querySelector('.hbtbl tbody')), /ING-000001s*Asha R/);
  w.AT = 'hcrs'; w.adRender(); w.hubSeed(); await sleep(10);
  assert.equal(w.document.querySelectorAll('.hbcard').length, 5);
  assert.deepEqual(s.errors, []);
});
