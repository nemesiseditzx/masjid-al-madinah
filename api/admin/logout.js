import { json, sessionCookie, sameOrigin } from '../_lib/security.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });
  if (!sameOrigin(req)) return json(res, 403, { error: 'forbidden' });
  res.setHeader('Set-Cookie', sessionCookie(req, '', 0));
  return json(res, 200, { ok: true });
}
