export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', 'https://zjbenjamin.github.io');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(404).json({ error: 'not_found' });
  const body = typeof req.body === 'string' ? req.body : new URLSearchParams(req.body || {}).toString();
  const r = await fetch('https://github.com/login/oauth/access_token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/json' }, body });
  const text = await r.text();
  res.setHeader('Content-Type', 'application/json');
  return res.status(r.status).send(text);
}
