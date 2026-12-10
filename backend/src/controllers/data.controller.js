// /rest/v1/<table> (data) and /rest/v1/rpc/<function> (server functions)
import { asyncHandler as h } from '../utils/errors.js';

export function dataController({ data, rpc }) {
  return {
    query: h(async (req, res) => res.json({ data: await data.run(req.params.table, req.ctx, req.body || {}) })),
    courseRows: h(async (req, res) => {
      // the answer depends on who asks (video links for enrolled learners): never cached
      res.set({ 'Cache-Control': 'private, no-store', Vary: 'Origin, Authorization' }).json(await data.courseRows(req.ctx, String(req.query.select || '*')));
    }),
    rpc: h(async (req, res) => res.json({ data: await rpc.call(req.params.fn, req.ctx, req.body) })),
  };
}
