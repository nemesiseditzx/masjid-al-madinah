import { fetchFresh, publicView } from './_lib/store.js';

/** Public, sanitised copy of the editable settings (no admin hash). */
export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'method_not_allowed' }));
    return;
  }
  try {
    const site = await fetchFresh();
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const fresh = req.query && (req.query.fresh === '1' || req.query.fresh === 'true');
    res.setHeader('Cache-Control', fresh ? 'no-store' : 'public, s-maxage=30, stale-while-revalidate=120');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(JSON.stringify(publicView(site)));
  } catch {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify({ error: 'unavailable' }));
  }
}
