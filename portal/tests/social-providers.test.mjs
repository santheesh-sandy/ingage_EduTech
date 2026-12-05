// Social sign-in buttons follow the providers switched on in Supabase (public /auth/v1/settings).
// A provider that is off used to send learners to a raw "Unsupported provider: provider is not enabled" page.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSite, sleep } from './helpers.mjs';

const SB = { url: 'https://sb.test', key: 'anon-test' };
function settings(ext) {
  return async (u, o) => {
    if (!u.endsWith('/auth/v1/settings')) return null;
    assert.equal(o.headers.apikey, SB.key, 'sends the public anon key');
    return { ok: true, status: 200, json: async () => ({ external: ext }), text: async () => JSON.stringify({ external: ext }) };
  };
}
const OFF = { google: false, azure: false, apple: false, linkedin_oidc: false, email: true };
const vis = (s, sel) => [...s.w.document.querySelectorAll(sel)].map((e) => e.style.display != 'none');

test('with every social provider off (the live project today), Google stays visible and the others are hidden', async () => {
  const s = await loadSite({ supabase: SB, net: settings(OFF) });
  await sleep(50); s.w.showLogin(); await sleep(30);
  assert.deepEqual(s.w.cloudProviders(), OFF);
  const shown = [...s.w.document.querySelectorAll('.au-soc .sb')].filter((b) => b.style.display != 'none').map((b) => b.getAttribute('onclick'));
  assert.equal(shown.length, 2, 'one Google button in log in and one in sign up');
  assert.ok(shown.every((x) => /Google/.test(x)), 'only Google shown: ' + shown);
  assert.ok(vis(s, '.au-soc').every((v) => v), 'button rows shown');
  assert.ok([...s.w.document.querySelectorAll('.au-soc + .or')].every((e) => e.style.display != 'none'), '"or log in with email" shown');
  assert.deepEqual(s.errors, []);
});

test('a click on a switched-off provider shows a clear message instead of going to the Supabase error page', async () => {
  const s = await loadSite({ supabase: SB, net: settings(OFF) });
  await sleep(50); s.w.showLogin(); await sleep(30);
  let went = false; s.w.sbGet = () => { went = true; };
  s.w.social('Google');
  assert.equal(went, false, 'no redirect to Supabase');
  assert.match(s.w.$('er').textContent, /Google sign-in is being set up.*email/);
});

test('when Google is switched on, only the Google button shows and it starts the Supabase sign-in', async () => {
  const s = await loadSite({ supabase: SB, net: settings({ ...OFF, google: true }) });
  await sleep(50); s.w.showLogin(); await sleep(30);
  const shown = [...s.w.document.querySelectorAll('.au-soc .sb')].filter((b) => b.style.display != 'none').map((b) => b.getAttribute('onclick'));
  assert.ok(shown.length >= 1 && shown.every((x) => /Google/.test(x)), 'only Google buttons: ' + shown);
  let went = false; s.w.sbGet = () => { went = true; };
  s.w.social('Google');
  assert.equal(went, true, 'Supabase sign-in started');
});

test('if the settings cannot be read, the buttons stay as they are', async () => {
  const s = await loadSite({ supabase: SB, net: async (u) => (u.endsWith('/auth/v1/settings') ? { ok: false, status: 500, json: async () => ({}) } : null) });
  await sleep(50); s.w.showLogin(); await sleep(30);
  assert.equal(s.w.cloudProviders(), null);
  assert.ok(vis(s, '.au-soc .sb').some((v) => v), 'buttons still shown');
});
