// Server functions the site calls with rpc('name').
import { User, Profile, Staff, HubRecord } from '../models/index.js';
import { ApiError } from '../utils/errors.js';
import { iso } from '../utils/helpers.js';

export function createRpcService() {
  const fns = {
    // true when the signed-in account is staff (admin or mentor)
    is_staff: async (ctx) => ctx.isStaff(),

    // a student saved a password from the invite email: Admin sees "Password created" on their registration
    hub_password_set: async (ctx) => {
      if (!ctx.uid || !ctx.email) return 0;
      const at = new Date().toISOString();
      const a = await HubRecord.updateMany({ kind: 'registration', email: ctx.email, deleted: false, status: { $in: ['verified', 'invited'] } },
        { $set: { status: 'password', 'data.passwordAt': at, updated_at: new Date() } });
      await HubRecord.updateMany({ kind: { $in: ['student', 'user'] }, email: ctx.email, deleted: false },
        { $set: { 'data.login': 'password', 'data.passwordAt': at, updated_at: new Date() } });
      return a.modifiedCount;
    },

    // Admin → Users: every sign-in account (no passwords). Staff only.
    hub_accounts: async (ctx) => {
      if (!(await ctx.isStaff())) throw new ApiError(403, 'staff only', '42501');
      const [users, profiles, staff] = await Promise.all([
        User.find({}, { password_hash: 0 }).sort({ created_at: -1 }).lean(),
        Profile.find({}, { full_name: 1, phone: 1 }).lean(),
        Staff.find({}).lean(),
      ]);
      const P = new Map(profiles.map((p) => [p._id, p])), S = new Map(staff.map((s) => [s._id, s.role]));
      return users.map((u) => {
        const p = P.get(u._id) || {}, m = u.user_metadata || {};
        return { id: u._id, email: u.email, full_name: p.full_name || m.full_name || m.name || null, phone: p.phone || m.phone || null,
          provider: (u.app_metadata && u.app_metadata.provider) || 'email', created_at: iso(u.created_at), last_sign_in_at: iso(u.last_sign_in_at),
          confirmed_at: iso(u.email_confirmed_at), staff_role: S.get(u._id) || null };
      });
    },
  };
  return {
    async call(name, ctx, body) {
      const fn = fns[name];
      if (!fn) throw new ApiError(404, `Unknown function ${name}`, '42883');
      return fn(ctx, body || {});
    },
  };
}
