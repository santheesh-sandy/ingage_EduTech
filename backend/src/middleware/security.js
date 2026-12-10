// CORS and basic security headers: only the site's own addresses (ALLOWED_ORIGINS) may call the API from a browser.
export const cors = (config) => (req, res, next) => {
  const o = req.headers.origin;
  if (o && config.allowedOrigins.includes(o.replace(/\/+$/, ''))) {
    res.set({ 'Access-Control-Allow-Origin': o, Vary: 'Origin', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info, x-upsert, range',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS', 'Access-Control-Max-Age': '600' });
  }
  res.set({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'DENY' });
  if (req.method === 'OPTIONS') return res.status(204).end();
  next();
};
