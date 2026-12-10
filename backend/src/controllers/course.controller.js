// /api/courses (catalogue and one course) and /api/media/<token>/<file> (lesson videos and slides on Amazon S3)
import { asyncHandler as h } from '../utils/errors.js';

export function courseController({ courses }) {
  return {
    list: h(async (req, res) => res.set('Cache-Control', 'public, max-age=60').json({ data: await courses.list() })),
    get: h(async (req, res) => res.set('Cache-Control', 'private, no-store').json({ data: await courses.get(req.params.id, req.ctx) })),
    // checks the media token, then sends the browser to the file on S3 (signed S3 link when AWS keys are set)
    media: h(async (req, res) => {
      // the file part exactly as written in the link (Express would decode it): /api/media/<token>/<S3 key>
      const raw = req.path.split('/').slice(4).join('/');
      const to = await courses.openMedia(req.params.token, raw);
      res.set('Cache-Control', 'private, no-store').redirect(302, to);
    }),
  };
}
