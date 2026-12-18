// Whitelist proxy for MiMo finance endpoints, which return no
// Access-Control-Allow-Origin (verified 2026-12-18), while /v1/models
// does. Forwards only the balance paths below, passes the caller's Key
// through, stores/logs nothing.
const cors = {
  'Access-Control-Allow-Origin': 'https://zjbenjamin.github.io',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, Accept',
};
const TARGETS = {
  balance: 'https://api.xiaomimimo.com/v1/platform/balance',
  'token-plan-cn': 'https://token-plan-cn.xiaomimimo.com/v1/platform/token_plan',
  'token-plan-sgp': 'https://token-plan-sgp.xiaomimimo.com/v1/platform/token_plan',
};
export default async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'GET') return new Response('Not found', { status: 404, headers: cors });
  const kind = new URL(req.url).searchParams.get('kind');
  const target = TARGETS[kind];
  const auth = req.headers.get('authorization');
  if (!target || !auth) return new Response('Bad request', { status: 400, headers: cors });
  // MiMo docs authenticate with an api-key header; send both forms.
  const key = auth.replace(/^Bearer\s+/i, '');
  const r = await fetch(target, { headers: { Authorization: auth, 'api-key': key, Accept: 'application/json' } });
  const text = await r.text();
  return new Response(text, { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
};
