// Every API route: path → middleware → controller. The full list with request/response examples is in backend/API.md.
import express from 'express';
import { requireUser, requireStaff } from '../middleware/auth.js';
import { authController } from '../controllers/auth.controller.js';
import { dataController } from '../controllers/data.controller.js';
import { storageController } from '../controllers/storage.controller.js';
import { courseController } from '../controllers/course.controller.js';
import { paymentController } from '../controllers/payment.controller.js';
import { chatController } from '../controllers/chat.controller.js';
import { healthController } from '../controllers/health.controller.js';
import { formController } from '../controllers/form.controller.js';

export function buildRoutes({ services, config }) {
  const r = express.Router();
  const json = express.json({ limit: '10mb' });
  const A = authController(services), D = dataController(services), S = storageController(services);
  const C = courseController(services), P = paymentController(services), CH = chatController({ ...services, config }), H = healthController();
  const F = formController(services);

  // ---- health ----
  r.get('/health', H.health);

  // ---- accounts & sign-in ----
  const auth = express.Router();
  auth.get('/settings', A.settings);
  auth.post('/signup', json, A.signup);
  auth.post('/token', json, A.token);               // ?grant_type=password | refresh_token | id_token (Google)
  auth.post('/otp', json, A.otp);                   // email sign-in link / Admin invite
  auth.post('/recover', json, A.recover);           // password-reset email
  auth.get('/verify', A.verify);                    // the link in those emails
  auth.get('/user', requireUser, A.getUser);
  auth.put('/user', json, requireUser, A.updateUser);
  auth.post('/logout', json, A.logout);
  r.use('/auth/v1', auth);

  // ---- data (collections) & server functions ----
  r.get('/rest/v1/site_courses', D.courseRows);
  r.post('/rest/v1/rpc/:fn', json, D.rpc);
  r.post('/rest/v1/:table', json, D.query);

  // ---- uploaded files ----
  r.post('/storage/v1/object/:bucket/*', express.raw({ type: () => true, limit: '55mb' }), S.upload);
  r.post('/storage/v1/object/sign/:bucket/*', json, S.sign);
  r.get('/storage/v1/object/sign/:bucket/*', S.download);

  // ---- courses & videos (Amazon S3) ----
  r.get('/api/courses', C.list);
  r.get('/api/courses/:id', C.get);
  r.get('/api/media/:token/*', C.media);

  // ---- payments (CCAvenue) ----
  r.get('/api/payments/config', P.status);
  r.post('/api/payments/ccavenue/order', json, P.createOrder); // course orders need sign-in (checked in the service)
  r.post('/api/payments/ccavenue/response', express.urlencoded({ extended: false, limit: '50kb' }), P.response);
  r.get('/api/payments/ccavenue/pay/:orderId', P.payPage);    // website program registration → CCAvenue
  r.get('/api/payments', requireUser, P.list);
  r.get('/api/payments/:orderId', requireUser, P.get);

  // ---- website forms (Contact, Apply, Careers, Internships, enquiries, program registrations) ----
  r.get('/api/forms/types', F.types);
  r.post('/api/forms', express.json({ limit: '15mb' }), F.submit);  // public; a CV may come as base64 in "attachment"
  r.get('/api/forms', requireUser, requireStaff, F.list);
  r.get('/api/forms/stats', requireUser, requireStaff, F.stats);
  r.get('/api/forms/:id', requireUser, requireStaff, F.get);
  r.patch('/api/forms/:id', json, requireUser, requireStaff, F.update);
  r.delete('/api/forms/:id', requireUser, requireStaff, F.remove);
  r.get('/api/forms/:id/attachment', requireUser, requireStaff, F.attachment);

  // ---- AI chat ----
  r.all(['/functions/v1/chat', '/api/chat'], express.raw({ type: () => true, limit: '200kb' }), CH.chat);

  // staff-only check, kept for admin tools
  r.get('/api/admin/ping', requireUser, requireStaff, (req, res) => res.json({ ok: true }));
  return r;
}
