// /api/payments/*: CCAvenue online payments
import { asyncHandler as h } from '../utils/errors.js';

export function paymentController({ payments }) {
  return {
    status: (req, res) => res.json(payments.status()),
    createOrder: h(async (req, res) => res.json(await payments.createOrder(req.ctx, req.body || {}))),
    // CCAvenue posts { encResp, orderNo } here, then the learner is sent back to the site
    response: h(async (req, res) => res.redirect(303, await payments.handleResponse(req.body || {}))),
    payPage: h(async (req, res) => res.set({ 'Cache-Control': 'no-store', 'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; form-action https://*.ccavenue.com" }).type('html').send(await payments.payPage(req.params.orderId))),
    list: h(async (req, res) => res.json({ data: await payments.listOrders(req.ctx, req.query) })),
    get: h(async (req, res) => res.json(await payments.getOrder(req.ctx, req.params.orderId))),
  };
}
