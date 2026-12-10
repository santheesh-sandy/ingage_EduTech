// Accounts and sign-in: email + password, Google, email links (invites, magic links, password reset).
// Sessions: a short-lived access token (JWT, HS256) + a refresh token kept (hashed) in MongoDB, used once.
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { randomUUID, randomBytes } from 'node:crypto';
import { User, RefreshToken, EmailToken, Staff, Profile, Rate } from '../models/index.js';
import { ApiError } from '../utils/errors.js';
import { sha256, now, normEmail, okEmail, pwOk, iso } from '../utils/helpers.js';

export const PASSWORD_RULE = 'Password must be 8–72 characters with at least one letter and one number.';

// what the browser sees of an account (never the password hash)
export function publicUser(u) {
  if (!u) return null;
  return {
    id: u._id, email: u.email, aud: 'authenticated', role: 'authenticated',
    user_metadata: u.user_metadata || {},
    app_metadata: { provider: (u.app_metadata && u.app_metadata.provider) || 'email', providers: [...new Set((u.identities || []).map((i) => i.provider))] },
    identities: (u.identities || []).map((i) => ({ provider: i.provider, identity_id: i.id || null, created_at: iso(i.created_at) })),
    created_at: iso(u.created_at), last_sign_in_at: iso(u.last_sign_in_at), email_confirmed_at: iso(u.email_confirmed_at),
  };
}

// user metadata from the browser: plain JSON, small
function cleanMeta(m) {
  if (!m || typeof m !== 'object' || Array.isArray(m)) return {};
  const s = JSON.stringify(m);
  if (s.length > 20000) throw new ApiError(400, 'Profile data is too large.');
  return JSON.parse(s);
}

export function createAuthService({ config, mailer }) {
  const findUser = (q) => User.findOne(q).lean();

  function accessToken(u) {
    return jwt.sign({ sub: u._id, email: u.email, role: 'authenticated' }, config.jwtSecret, { algorithm: 'HS256', expiresIn: config.accessTtl });
  }
  async function session(u) {
    const refresh = randomBytes(32).toString('base64url');
    await RefreshToken.create({ hash: sha256(refresh), user_id: u._id, created_at: now(), expires_at: new Date(Date.now() + config.refreshTtlDays * 864e5) });
    await User.updateOne({ _id: u._id }, { $set: { last_sign_in_at: now() } });
    return { access_token: accessToken(u), refresh_token: refresh, token_type: 'bearer', expires_in: config.accessTtl, expires_at: Math.floor(Date.now() / 1000) + config.accessTtl, user: publicUser(u) };
  }

  // who is calling: { uid, email, role: 'anon' | 'authenticated', isStaff() }
  function context(req) {
    const h = String((req.headers && req.headers.authorization) || '');
    const t = h.startsWith('Bearer ') ? h.slice(7) : '';
    const ctx = { uid: null, email: null, role: 'anon', _staff: undefined };
    if (t && t.split('.').length === 3) {
      try {
        const p = jwt.verify(t, config.jwtSecret, { algorithms: ['HS256'] });
        if (p.role === 'authenticated' && p.sub) { ctx.uid = p.sub; ctx.email = normEmail(p.email); ctx.role = 'authenticated'; }
      } catch { /* expired or not ours: anonymous */ }
    }
    ctx.isStaff = async () => {
      if (ctx._staff === undefined) ctx._staff = !!(ctx.uid && (await Staff.exists({ _id: ctx.uid })));
      return ctx._staff;
    };
    return ctx;
  }

  // fixed-window limiter kept in MongoDB (shared by every server instance); true = allowed
  async function limit(key, max, seconds) {
    const doc = await Rate.findOneAndUpdate({ _id: key }, { $inc: { n: 1 }, $setOnInsert: { expires_at: new Date(Date.now() + seconds * 1000) } }, { upsert: true, new: true, lean: true });
    if (doc && doc.expires_at < now()) { await Rate.deleteOne({ _id: key }); return true; }
    return !doc || doc.n <= max;
  }

  // back to the site after an email link: only to an allowed site; another address keeps its page path on the first one
  function safeRedirect(to) {
    const home = config.allowedOrigins[0] || config.publicUrl;
    try {
      const u = new URL(String(to || ''));
      if (config.allowedOrigins.includes(u.origin)) return u.origin + u.pathname + u.search;
      return home + u.pathname;
    } catch { /* not a URL */ }
    return home;
  }

  async function newUser(email, { password, meta = {}, provider = 'email', confirmed = false } = {}) {
    const u = {
      _id: randomUUID(), email, password_hash: password ? await bcrypt.hash(password, 10) : null,
      user_metadata: meta, app_metadata: { provider }, identities: [{ provider, id: email, created_at: now() }],
      created_at: now(), last_sign_in_at: null, email_confirmed_at: confirmed ? now() : null,
    };
    await User.create(u);
    // every account has a profile
    await Profile.updateOne({ _id: u._id }, {
      $setOnInsert: { email, full_name: String(meta.full_name || meta.name || '').slice(0, 120) || null, phone: String(meta.phone || '').slice(0, 20) || null, updated_at: now() },
    }, { upsert: true });
    return u;
  }

  async function emailLink(u, type, redirectTo, subjectLine, intro) {
    const token = randomBytes(32).toString('base64url');
    await EmailToken.create({ hash: sha256(token), user_id: u._id, type, redirect_to: safeRedirect(redirectTo), expires_at: new Date(Date.now() + 24 * 3600e3) });
    const link = `${config.publicUrl}/auth/v1/verify?token=${token}&type=${type}`;
    await mailer.send({ to: u.email, subject: subjectLine, text: `${intro}\n\n${link}\n\nThis link works once and expires in 24 hours. If you did not ask for it, ignore this email.`,
      html: `<p>${intro}</p><p><a href="${link}">${subjectLine}</a></p><p style="color:#666;font-size:13px">This link works once and expires in 24 hours. If you did not ask for it, ignore this email.</p>` });
  }

  function settings() {
    return { external: { email: true, google: !!config.googleClientId, azure: false, apple: false, linkedin_oidc: false }, google_client_id: config.googleClientId || null, mailer_autoconfirm: !config.requireEmailConfirm };
  }

  async function signup({ email, password, data, redirect_to }, ip) {
    email = normEmail(email);
    if (!okEmail(email)) throw new ApiError(400, 'Please enter a valid email address.');
    if (!pwOk(password)) throw new ApiError(400, PASSWORD_RULE);
    if (!(await limit('signup:' + (ip || ''), 20, 3600))) throw new ApiError(429, 'Too many sign-ups from this network. Try again later.');
    if (await User.exists({ email })) throw new ApiError(400, 'User already registered', 'user_already_exists');
    const u = await newUser(email, { password, meta: cleanMeta(data || {}), confirmed: !config.requireEmailConfirm });
    if (config.requireEmailConfirm) {
      await emailLink(u, 'signup', redirect_to, `Confirm your ${config.siteName} account`, 'Welcome! Confirm your email to start learning:');
      return { user: publicUser(u), session: null };
    }
    return { user: publicUser(u), session: await session(u) };
  }

  async function passwordLogin({ email, password }) {
    email = normEmail(email);
    if (!(await limit('login:' + email, 10, 300))) throw new ApiError(429, 'Too many attempts. Wait a few minutes and try again.');
    const u = await findUser({ email });
    if (!u || !u.password_hash || !(await bcrypt.compare(String(password || ''), u.password_hash))) throw new ApiError(400, 'Invalid login credentials', 'invalid_credentials');
    if (config.requireEmailConfirm && !u.email_confirmed_at) throw new ApiError(400, 'Email not confirmed', 'email_not_confirmed');
    return session(u);
  }

  async function refresh({ refresh_token }) {
    const doc = await RefreshToken.findOneAndDelete({ hash: sha256(refresh_token || '') }).lean();
    if (!doc || doc.expires_at < now()) throw new ApiError(401, 'Invalid Refresh Token', 'refresh_token_not_found');
    const u = await findUser({ _id: doc.user_id });
    if (!u) throw new ApiError(401, 'User not found');
    return session(u);
  }

  // Google: an ID token (One Tap) or an access token (popup). An account with the same email is linked.
  async function google(body) {
    if (!config.googleClientId) throw new ApiError(400, 'Google sign-in is not switched on.');
    let info;
    if (body.id_token) {
      info = await (await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(body.id_token))).json();
      if (info.aud !== config.googleClientId) throw new ApiError(401, 'This Google sign-in is for another site.');
    } else if (body.access_token) {
      const ti = await (await fetch('https://oauth2.googleapis.com/tokeninfo?access_token=' + encodeURIComponent(body.access_token))).json();
      if (ti.aud !== config.googleClientId && ti.azp !== config.googleClientId) throw new ApiError(401, 'This Google sign-in is for another site.');
      info = await (await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + body.access_token } })).json();
      info.email_verified = info.email_verified ?? ti.email_verified;
    } else throw new ApiError(400, 'Missing Google token.');
    const email = normEmail(info.email);
    if (!okEmail(email) || !(info.email_verified === true || info.email_verified === 'true')) throw new ApiError(401, 'This Google account email is not verified.');
    let u = await findUser({ email });
    if (u) {
      const set = { email_confirmed_at: u.email_confirmed_at || now() };
      if (!(u.identities || []).some((i) => i.provider === 'google')) await User.updateOne({ _id: u._id }, { $set: set, $push: { identities: { provider: 'google', id: info.sub, created_at: now() } } });
      else await User.updateOne({ _id: u._id }, { $set: set });
    } else {
      u = await newUser(email, { meta: { full_name: info.name || '', name: info.name || '', avatar_url: info.picture || '' }, provider: 'google', confirmed: true });
      await User.updateOne({ _id: u._id }, { $set: { identities: [{ provider: 'google', id: info.sub, created_at: now() }] } });
    }
    return session(await findUser({ _id: u._id }));
  }

  // email sign-in link: Admin's student invites (create_user) and "email me a link"
  async function otp({ email, create_user, data, redirect_to }) {
    email = normEmail(email);
    if (!okEmail(email)) throw new ApiError(400, 'Please enter a valid email address.');
    if (!(await limit('otp:' + email, 1, 60))) throw new ApiError(429, 'For security purposes, you can only request this after 60 seconds.');
    let u = await findUser({ email });
    if (!u) {
      if (!create_user) throw new ApiError(400, 'Signups not allowed for otp');
      u = await newUser(email, { meta: cleanMeta(data || {}), confirmed: false });
    }
    await emailLink(u, 'magiclink', redirect_to, `Your ${config.siteName} sign-in link`, `Open this link to sign in to ${config.siteName}:`);
    return {};
  }

  async function recover({ email, redirect_to }) {
    email = normEmail(email);
    if (!okEmail(email)) throw new ApiError(400, 'Please enter a valid email address.');
    if (!(await limit('recover:' + email, 1, 60))) throw new ApiError(429, 'For security purposes, you can only request this after 60 seconds.');
    const u = await findUser({ email });
    if (u) await emailLink(u, 'recovery', redirect_to, `Reset your ${config.siteName} password`, 'Open this link to choose a new password:');
    return {}; // same answer whether or not the account exists
  }

  // the link in the email: signs the person in once; returns the address to send them back to (session in the #hash)
  async function verifyLink({ token, redirect_to }) {
    const doc = await EmailToken.findOneAndDelete({ hash: sha256(token || '') }).lean();
    const back = (doc && doc.redirect_to) || safeRedirect(redirect_to);
    if (!doc || doc.expires_at < now()) return back + '#error=access_denied&error_code=otp_expired&error_description=' + encodeURIComponent('Email link is invalid or has expired');
    await User.updateOne({ _id: doc.user_id, email_confirmed_at: null }, { $set: { email_confirmed_at: now() } });
    const u = await findUser({ _id: doc.user_id });
    if (!u) return back + '#error=access_denied&error_description=' + encodeURIComponent('Account not found');
    const s = await session(u);
    const q = new URLSearchParams({ access_token: s.access_token, refresh_token: s.refresh_token, expires_in: String(s.expires_in), expires_at: String(s.expires_at), token_type: 'bearer', type: doc.type });
    return back + '#' + q.toString();
  }

  async function getUser(uid) {
    const u = await findUser({ _id: uid });
    if (!u) throw new ApiError(401, 'User not found');
    return publicUser(u);
  }

  async function updateUser(uid, body) {
    const set = {};
    if (body.password !== undefined) {
      if (!pwOk(body.password)) throw new ApiError(400, PASSWORD_RULE);
      set.password_hash = await bcrypt.hash(body.password, 10);
    }
    const u0 = await findUser({ _id: uid });
    if (!u0) throw new ApiError(401, 'User not found');
    if (body.data) set.user_metadata = Object.assign({}, u0.user_metadata, cleanMeta(body.data));
    if (Object.keys(set).length) await User.updateOne({ _id: uid }, { $set: set });
    return publicUser(await findUser({ _id: uid }));
  }

  async function logout(ctx, { refresh_token } = {}, scope) {
    if (refresh_token) await RefreshToken.deleteOne({ hash: sha256(refresh_token) });
    if (ctx.uid && scope === 'global') await RefreshToken.deleteMany({ user_id: ctx.uid });
  }

  return { context, limit, settings, signup, passwordLogin, refresh, google, otp, recover, verifyLink, getUser, updateUser, logout };
}
