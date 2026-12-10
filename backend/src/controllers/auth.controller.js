// /auth/v1/*: accounts and sign-in
import { asyncHandler as h, ApiError } from '../utils/errors.js';

export function authController({ auth }) {
  return {
    settings: (req, res) => res.json(auth.settings()),
    signup: h(async (req, res) => res.json(await auth.signup(req.body || {}, req.ip))),
    token: h(async (req, res) => {
      const g = req.query.grant_type || (req.body && req.body.grant_type);
      if (g === 'password') return res.json(await auth.passwordLogin(req.body));
      if (g === 'refresh_token') return res.json(await auth.refresh(req.body));
      if (g === 'id_token') return res.json(await auth.google(req.body));
      throw new ApiError(400, 'Unsupported grant type');
    }),
    otp: h(async (req, res) => res.json(await auth.otp(req.body || {}))),
    recover: h(async (req, res) => res.json(await auth.recover(req.body || {}))),
    verify: h(async (req, res) => res.redirect(await auth.verifyLink(req.query))),
    getUser: h(async (req, res) => res.json(await auth.getUser(req.ctx.uid))),
    updateUser: h(async (req, res) => res.json(await auth.updateUser(req.ctx.uid, req.body || {}))),
    logout: h(async (req, res) => { await auth.logout(req.ctx, req.body, req.query.scope); res.status(204).end(); }),
  };
}
