// AI chatbot: the shared chat code (chat-core.js) with a MongoDB rate limit and the learner's own details.
import { createChatHandler } from './chat-core.js';
import { Profile, LearnerState } from '../models/index.js';

export function createChatService({ config, auth }) {
  const handle = createChatHandler({
    env: (k) => config.env[k],
    rateLimit: (key, perMin) => auth.limit('chat:' + key, perMin, 60),
    verifyUser: async (token) => {
      const ctx = auth.context({ headers: { authorization: 'Bearer ' + token } });
      if (!ctx.uid) return null;
      const [p, s] = await Promise.all([
        Profile.findById(ctx.uid, { situation: 1, goal: 1, hours_per_week: 1, education: 1 }).lean(),
        LearnerState.findById(ctx.uid, { enrollments: 1 }).lean(),
      ]);
      const en = (s && s.enrollments) || {};
      const enrolled = Object.entries(en).map(([k, v]) => (v && typeof v === 'object' && v.t) || 'course ' + k).slice(0, 10);
      if (p) delete p._id;
      return { id: ctx.uid, enrolled, profile: p || null };
    },
  });
  return { handle };
}
