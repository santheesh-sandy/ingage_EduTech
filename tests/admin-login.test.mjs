// Admin login: the main admin email and the extra admin usernames (CFG.admins) open the Admin dashboard.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSite, sleep } from './helpers.mjs';

async function tryAdmin(user, pass, opts) {
  const s = await loadSite(opts);
  s.w.adminLogin(); await sleep(30);
  s.w.$('adm_e').value = user; s.w.$('adm_p').value = pass;
  s.w.adminAuth(); await sleep(80);
  return s;
}

test('the InGage username and password log in as admin (username in any case)', async () => {
  for (const u of ['InGage', 'ingage', ' INGAGE ']) {
    const s = await tryAdmin(u, 'InGage');
    assert.equal(s.w.US && s.w.US.role, 'a', u + ' logs in as admin');
    assert.notEqual(s.w.$('nl3').style.display, 'none', 'Admin menu shown');
    assert.deepEqual(s.errors, []);
  }
});

test('wrong InGage passwords are refused; the password is case-sensitive', async () => {
  for (const p of ['ingage', 'INGAGE', 'InGage1', '']) {
    const s = await tryAdmin('InGage', p);
    assert.ok(!s.w.US || s.w.US.role != 'a', 'refused: ' + JSON.stringify(p));
  }
});

test('with Supabase on (the live site), InGage still logs in as admin instead of asking for a staff email', async () => {
  const on = { supabase: { url: 'https://sb.test', key: 'anon-test' } };
  const s = await tryAdmin('InGage', 'InGage', on);
  assert.ok(s.w.sbOn(), 'Supabase is on in this test');
  assert.equal(s.w.US && s.w.US.role, 'a');
  assert.ok(!/staff email/i.test(s.w.$('er').textContent), 'no "Please enter your staff email" error');
  const bad = await tryAdmin('InGage', 'wrong', on);
  assert.ok(!bad.w.US || bad.w.US.role != 'a', 'wrong password refused');
  assert.match(bad.w.$('er').textContent, /Incorrect admin username or password/);
});

test('the original admin login still works, and the form accepts a username', async () => {
  const s0 = await loadSite();
  const s = await tryAdmin(s0.w.CFG.admin.email, s0.w.CFG.admin.pass);
  assert.equal(s.w.US.role, 'a');
  assert.equal(s.w.$('adm_e').type, 'text');
});
