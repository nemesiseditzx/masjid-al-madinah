import { json, readBody, verifyPassword, hashPassword, makeSession, sessionCookie, rateLimit, clientIp } from '../_lib/security.js';
import { guard } from '../_lib/auth.js';
import { saveSite, triggerDeploy } from '../_lib/store.js';

/** Changes the admin password (requires the current one). Invalidates old sessions. */
export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });
  const auth = await guard(req, res);
  if (!auth.authorized) return;
  if (req.headers['x-mm-admin'] !== '1') return json(res, 403, { error: 'missing_header' });

  const rl = rateLimit(`password:${clientIp(req)}`, 10, 10 * 60 * 1000);
  if (!rl.ok) return json(res, 429, { error: 'too_many_requests' });

  const body = readBody(req);
  const current = String(body?.current || '');
  const next = String(body?.next || '');
  if (!verifyPassword(current, auth.passwordHash)) return json(res, 401, { error: 'invalid_current_password' });
  if (next.length < 10 || next.length > 100) return json(res, 400, { error: 'password_too_short' });
  if (/\s/.test(next)) return json(res, 400, { error: 'password_has_spaces' });

  const newHash = hashPassword(next);
  const updated = { ...auth.site, _admin: { ...(auth.site._admin || {}), passwordHash: newHash }, updatedAt: new Date().toISOString() };
  try {
    await saveSite(updated, 'chore(admin): rotate admin password');
  } catch {
    return json(res, 502, { error: 'save_failed' });
  }
  await triggerDeploy();
  res.setHeader('Set-Cookie', sessionCookie(req, makeSession(newHash), 8 * 3600));
  return json(res, 200, { ok: true });
}
