// Supabase Edge Function "crt-forward" – sends the website's College registration and Career Readiness
// answers to the InGage Career Hub (CRT) backend, so they show in its admin:
//   college   → POST {CRT_API}/public/college-registrations   (Admin → College registrations)
//   readiness → POST {CRT_API}/public/career-readiness        (Admin → Career readiness)
// Why a forwarder: the Career Hub API only accepts browser requests from its own site (CORS), so the website
// cannot post to it directly. Server-to-server requests carry no Origin header and are accepted.
// When the Career Hub backend allows https://www.ingageedutech.com in its CORS settings, the site posts
// directly and this function is no longer needed.
// Deploy:  npm run deploy:fn      Secrets (optional): CRT_API (default below), ALLOWED_ORIGINS (your site), RATE_LIMIT
const env = (k: string) => Deno.env.get(k);
const CRT_API = (env("CRT_API") || "https://portal.ingageedutech.com/api/v1").replace(/\/+$/, "");
const PATHS: Record<string, string> = { college: "/public/college-registrations", readiness: "/public/career-readiness" };
const ORIGINS = (env("ALLOWED_ORIGINS") || "*").split(",").map((s) => s.trim()).filter(Boolean);
const PER_MIN = Math.max(1, Number(env("CRT_RATE_LIMIT") || 10));
const URL_ = env("SUPABASE_URL") || "", KEY = env("CHAT_DB_KEY") || env("SUPABASE_SERVICE_ROLE_KEY") || "";

function cors(origin: string | null): Record<string, string> {
  const ok = ORIGINS.includes("*") || (origin && ORIGINS.includes(origin));
  return {
    "Access-Control-Allow-Origin": ok ? (origin || "*") : ORIGINS[0] || "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Vary": "Origin",
  };
}
const json = (o: unknown, status: number, h: Record<string, string>) =>
  new Response(JSON.stringify(o), { status, headers: { ...h, "Content-Type": "application/json" } });

// shared per-IP limit (Postgres function public.chat_hit, also used by the chatbot); skipped if not set up
async function allowed(ip: string): Promise<boolean> {
  if (!URL_ || !KEY) return true;
  try {
    const r = await fetch(URL_ + "/rest/v1/rpc/chat_hit", {
      method: "POST",
      headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ p_key: "crt:" + ip, p_limit: PER_MIN }),
    });
    return r.ok ? (await r.json()) === true : true;
  } catch { return true; }
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin"), h = cors(origin);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  if (req.method !== "POST") return json({ ok: false, error: "Use POST." }, 405, h);
  if (origin && !ORIGINS.includes("*") && !ORIGINS.includes(origin)) return json({ ok: false, error: "This site is not allowed." }, 403, h);
  const raw = await req.text();
  if (raw.length > 20000) return json({ ok: false, error: "The form is too large." }, 413, h);
  let body: { kind?: string; data?: unknown };
  try { body = JSON.parse(raw); } catch { return json({ ok: false, error: "Invalid form data." }, 400, h); }
  const path = PATHS[String(body.kind || "")];
  if (!path || !body.data || typeof body.data !== "object") return json({ ok: false, error: "Unknown form." }, 400, h);
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "anon";
  if (!(await allowed(ip))) return json({ ok: false, error: "Too many submissions. Please wait a minute." }, 429, h);
  try {
    const r = await fetch(CRT_API + path, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body.data) });
    const text = (await r.text()).slice(0, 8000);
    let result: unknown = null;
    try { result = JSON.parse(text); } catch { result = text; }
    return json({ ok: r.ok, status: r.status, result }, r.ok ? 200 : r.status >= 500 ? 502 : r.status, h);
  } catch {
    return json({ ok: false, error: "The Career Hub could not be reached." }, 502, h);
  }
});
