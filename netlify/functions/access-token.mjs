const cors = {
  'Access-Control-Allow-Origin': 'https://zjbenjamin.github.io',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept',
};
export default async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return new Response('Not found', { status: 404, headers: cors });
  const body = await req.text();
  const r = await fetch('https://github.com/login/oauth/access_token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/json' }, body });
  const text = await r.text();
  return new Response(text, { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
};
