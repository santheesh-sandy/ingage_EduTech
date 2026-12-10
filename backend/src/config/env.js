// Settings, read from environment variables (or backend/.env; see .env.example and API-KEYS.md).
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export function loadDotEnv(file = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '.env')) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || m[1] in process.env) continue;
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}

const list = (v) => String(v || '').split(',').map((s) => s.trim().replace(/\/+$/, '')).filter(Boolean);

export function readConfig(env = process.env) {
  const c = {
    port: +(env.PORT || 8787),
    mongoUri: env.MONGODB_URI || 'mongodb://127.0.0.1:27017',
    dbName: env.MONGODB_DB || 'ingage',
    jwtSecret: env.JWT_SECRET || '',
    // this server's address as browsers reach it (email links, file links, video links, payment return)
    publicUrl: String(env.PUBLIC_API_URL || `http://localhost:${env.PORT || 8787}`).replace(/\/+$/, ''),
    // sites allowed to call the API and to be sent back to from email links
    allowedOrigins: list(env.ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:4173'),
    siteUrl: String(env.SITE_URL || '').replace(/\/+$/, ''),
    accessTtl: +(env.ACCESS_TOKEN_TTL || 3600),
    refreshTtlDays: +(env.REFRESH_TOKEN_DAYS || 30),
    requireEmailConfirm: env.REQUIRE_EMAIL_CONFIRM === 'true',
    googleClientId: env.GOOGLE_CLIENT_ID || '',
    smtpUrl: env.SMTP_URL || '',
    mailFrom: env.MAIL_FROM || 'InGage EduTech <no-reply@ingageedutech.com>',
    siteName: env.SITE_NAME || 'InGage EduTech',
    aws: {
      region: env.AWS_REGION || 'ap-south-1',
      bucket: env.AWS_S3_BUCKET || 'ingage-lms',
      accessKeyId: env.AWS_ACCESS_KEY_ID || '',
      secretAccessKey: env.AWS_SECRET_ACCESS_KEY || '',
      signedUrlSeconds: +(env.S3_SIGNED_URL_SECONDS || 3600),
    },
    // course checkout discount codes (same as the portal's): CODE:percent,…  and the lowest fee after a discount
    coupons: Object.fromEntries(String(env.PAYMENT_COUPONS ?? 'INGAGE10:10,WELCOME5:5,LAUNCH50:50').split(',').map((s) => s.trim().split(':')).filter((p) => p[0] && +p[1] > 0 && +p[1] < 100).map((p) => [p[0].toUpperCase(), +p[1]])),
    minFee: +(env.PAYMENT_MIN_FEE || 499),
    mediaLinkHours: +(env.MEDIA_LINK_HOURS || 6),
    // website forms: who gets an email for each new submission (comma-separated; empty = none), program registration fee
    formNotifyTo: String(env.FORM_NOTIFY_EMAIL || '').trim(),
    programFee: +(env.PROGRAM_FEE || 499),
    formRateLimit: +(env.FORM_RATE_LIMIT || 30),
    ccavenue: {
      merchantId: env.CCAVENUE_MERCHANT_ID || '',
      accessCode: env.CCAVENUE_ACCESS_CODE || '',
      workingKey: env.CCAVENUE_WORKING_KEY || '',
      live: env.CCAVENUE_ENV === 'live',
    },
    env,
  };
  if (!c.siteUrl) c.siteUrl = c.allowedOrigins[0] || '';
  if (!c.jwtSecret || c.jwtSecret.length < 32) {
    if (env.NODE_ENV === 'production') throw new Error('Set JWT_SECRET (at least 32 random characters).');
    c.jwtSecret = c.jwtSecret || 'dev-only-secret-change-me-dev-only-secret';
  }
  return c;
}
