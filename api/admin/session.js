import { json, readSession } from '../_lib/security.js';
import { fetchFresh } from '../_lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') return json(res, 405, { error: 'method_not_allowed' });
  try {
    const site = await fetchFresh();
    const session = readSession(req, site?._admin?.passwordHash || '');
    return json(res, 200, { authenticated: !!session, expiresAt: session?.exp || null });
  } catch {
    return json(res, 502, { error: 'storage_unavailable' });
  }
}
