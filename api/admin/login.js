import { json, verifyPassword, makeSession, sessionCookie, clientIp, rateLimit, sameOrigin, readBody } from '../_lib/security.js';
import { fetchFresh } from '../_lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });
  if (!sameOrigin(req)) return json(res, 403, { error: 'forbidden' });

  const rl = rateLimit(`login:${clientIp(req)}`, 6, 10 * 60 * 1000);
  if (!rl.ok) {
    return json(res, 429, { error: 'too_many_attempts', retryAfter: Math.max(1, Math.ceil((rl.reset - Date.now()) / 1000)) }, { 'Retry-After': '600' });
  }

  const body = readBody(req);
  const password = String(body?.password || '').slice(0, 200);
  if (!password) return json(res, 400, { error: 'password_required' });

  try {
    const site = await fetchFresh();
    const hash = site?._admin?.passwordHash;
    if (!hash || !verifyPassword(password, hash)) {
      // small constant delay to slow down guessing
      await new Promise((r) => setTimeout(r, 350));
      return json(res, 401, { error: 'invalid_credentials' });
    }
    const token = makeSession(hash);
    res.setHeader('Set-Cookie', sessionCookie(req, token, 8 * 3600));
    return json(res, 200, { ok: true });
  } catch {
    return json(res, 502, { error: 'storage_unavailable' });
  }
}
