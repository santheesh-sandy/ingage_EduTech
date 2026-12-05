// Admin login: the main admin email, and the admin username "Ingage", which is linked to a staff account in Supabase
// (CFG.admins[].email). The username's password is checked by Supabase only: it is not stored in the page.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSite, sleep } from './helpers.mjs';

const SB = { supabase: { url: 'https://sb.test', key: 'anon-test' } };
// a fake Supabase: the staff account santheeshthor@gmail.com with password "right-pass"
function fakeSupabase(w, { staff = true } = {}) {
  const seen = [];
  const q = () => { const o = { select: () => o, eq: () => o, order: () => o, range: () => o, limit: () => o, in: () => o, maybeSingle: () => Promise.resolve({ data: null, error: null }), then: (f, r) => Promise.resolve({ data: [], error: null }).then(f, r) }; return o; };
  const client = {
    auth: { signInWithPassword: (o) => { seen.push(o); return Promise.resolve(o.password == 'right-pass' ? { data: { user: { id: 'staff-1' } }, error: null } : { data: {}, error: { message: 'Invalid login credentials' } }); }, signOut() {}, getSession: () => Promise.resolve({ data: { session: null } }), onAuthStateChange() {} },
    rpc: () => Promise.resolve({ data: staff, error: null }), from: () => q(),
  };
  w.sbGet = (cb) => cb(client); w.sbClient = (cb) => cb(client);
  return seen;
}
async function tryAdmin(user, pass, opts, fake) {
  const s = await loadSite(opts);
  const seen = fake ? fakeSupabase(s.w, fake) : [];
  s.w.adminLogin(); await sleep(30);
  s.w.$('adm_e').value = user; s.w.$('adm_p').value = pass;
  s.w.adminAuth(); await sleep(80);
  return Object.assign(s, { seen });
}

test('no admin password is written in the page; Ingage is linked to the staff email', async () => {
  const s = await loadSite();
  const a = s.w.CFG.admins.find((x) => x.user == 'ingage');
  assert.equal(a.email, 'santheeshthor@gmail.com');
  assert.ok(!('pass' in a), 'no password for the Ingage username in the page');
});

test('Ingage (any case) signs in as the staff account with the password checked by Supabase', async () => {
  for (const u of ['Ingage', 'InGage', ' INGAGE ']) {
    const s = await tryAdmin(u, 'right-pass', SB, {});
    assert.deepEqual({ ...s.seen[0] }, { email: 'santheeshthor@gmail.com', password: 'right-pass' }, u);
    assert.equal(s.w.US && s.w.US.role, 'a', u + ' opens Admin');
    assert.equal(s.w.CLOUD.staff, true, 'staff session: Admin reads everyone\'s answers');
    assert.notEqual(s.w.$('nl3').style.display, 'none', 'Admin menu shown');
    assert.deepEqual(s.errors, []);
  }
});

test('a wrong password, or an account that is not staff, is refused', async () => {
  const bad = await tryAdmin('Ingage', 'wrong', SB, {});
  assert.ok(!bad.w.US || bad.w.US.role != 'a');
  assert.match(bad.w.$('er').textContent, /Incorrect staff email or password/);
  const notStaff = await tryAdmin('Ingage', 'right-pass', SB, { staff: false });
  assert.ok(!notStaff.w.US || notStaff.w.US.role != 'a');
  assert.match(notStaff.w.$('er').textContent, /not set up as ingage staff/);
});

test('the original admin login still works, and the form accepts a username', async () => {
  const s0 = await loadSite();
  const s = await tryAdmin(s0.w.CFG.admin.email, s0.w.CFG.admin.pass);
  assert.equal(s.w.US.role, 'a');
  assert.equal(s.w.$('adm_e').type, 'text');
});
