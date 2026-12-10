// /api/forms: website forms (public submit) and the staff inbox
import { asyncHandler as h } from '../utils/errors.js';
import { FORM_TYPES } from '../services/form.service.js';

export function formController({ forms }) {
  return {
    types: (req, res) => res.json({ types: FORM_TYPES }),
    submit: h(async (req, res) => res.status(201).json(await forms.submit(req.ctx, req.body || {}, req.ip))),
    list: h(async (req, res) => res.json(await forms.list(req.query))),
    stats: h(async (req, res) => res.json(await forms.stats())),
    get: h(async (req, res) => res.json(await forms.get(req.params.id))),
    update: h(async (req, res) => res.json(await forms.update(req.ctx, req.params.id, req.body || {}))),
    remove: h(async (req, res) => res.json(await forms.remove(req.params.id))),
    attachment: h(async (req, res) => {
      const f = await forms.openFile(req.params.id);
      res.set({ 'Content-Type': f.type, 'Content-Length': f.size, 'Content-Disposition': `attachment; filename="${f.name.replace(/"/g, '')}"`, 'Cache-Control': 'private, no-store' });
      f.stream.on('error', () => res.destroy()).pipe(res);
    }),
  };
}
