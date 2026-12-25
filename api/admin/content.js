import { json, readBody, rateLimit, clientIp } from '../_lib/security.js';
import { guard } from '../_lib/auth.js';
import { saveSite, triggerDeploy, publicView } from '../_lib/store.js';
import { sanitizeSite } from '../_lib/validate.js';

/**
 * GET  /api/admin/content  → current settings (admin only)
 * POST /api/admin/content  → validate, commit to GitHub, trigger a rebuild
 */
export default async function handler(req, res) {
  const auth = await guard(req, res);
  if (!auth.authorized) return;

  if (req.method === 'GET') {
    return json(res, 200, { settings: publicView(auth.site) });
  }

  if (req.method !== 'POST' && req.method !== 'PUT') return json(res, 405, { error: 'method_not_allowed' });

  // CSRF guard: custom header + same-origin + SameSite=Strict cookie
  if (req.headers['x-mm-admin'] !== '1') return json(res, 403, { error: 'missing_header' });

  const rl = rateLimit(`save:${clientIp(req)}`, 30, 10 * 60 * 1000);
  if (!rl.ok) return json(res, 429, { error: 'too_many_requests' });

  const rawLength = Number(req.headers['content-length'] || 0);
  if (rawLength > 20000) return json(res, 413, { error: 'payload_too_large' });
  const body = readBody(req);
  if (!body || typeof body !== 'object') return json(res, 400, { error: 'invalid_json' });

  const next = sanitizeSite(body, auth.site);
  try {
    await saveSite(next, 'chore(content): update prayer settings / alerts via admin');
  } catch {
    return json(res, 502, { error: 'save_failed' });
  }
  const deployed = await triggerDeploy();
  return json(res, 200, { ok: true, updatedAt: next.updatedAt, rebuild: deployed, settings: publicView(next) });
}
