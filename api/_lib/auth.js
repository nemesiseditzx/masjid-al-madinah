import { readSession, json, clientIp, rateLimit, sameOrigin } from './security.js';
import { fetchFresh } from './store.js';

/** Returns { authorized, site, passwordHash } — also applies a soft rate limit. */
export async function guard(req, res, { limit = 120 } = {}) {
  if (!sameOrigin(req)) {
    json(res, 403, { error: 'forbidden' });
    return { authorized: false };
  }
  const rl = rateLimit(`admin:${clientIp(req)}`, limit, 60 * 1000);
  if (!rl.ok) {
    json(res, 429, { error: 'too_many_requests' });
    return { authorized: false };
  }
  let site;
  try {
    site = await fetchFresh();
  } catch {
    json(res, 502, { error: 'storage_unavailable' });
    return { authorized: false };
  }
  const passwordHash = site?._admin?.passwordHash || '';
  const session = readSession(req, passwordHash);
  if (!session) {
    json(res, 401, { error: 'unauthorized' });
    return { authorized: false, site, passwordHash };
  }
  return { authorized: true, site, passwordHash };
}
