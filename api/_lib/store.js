/**
 * Storage for the editable site settings (data/site.json in the GitHub repo).
 * Reads go through raw.githubusercontent (fast, CDN cached).
 * Writes go through the GitHub Contents API using GITHUB_TOKEN (env).
 */
const REPO = process.env.GITHUB_REPO || 'nemesiseditzx/masjid-al-madinah';
const BRANCH = process.env.GITHUB_BRANCH || 'main';
const PATH = 'data/site.json';

export function ghHeaders() {
  const token = process.env.GITHUB_TOKEN || '';
  if (!token) throw new Error('GITHUB_TOKEN missing');
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'masjid-al-madinah-admin',
  };
}

export async function fetchRaw() {
  const res = await fetch(`https://raw.githubusercontent.com/${REPO}/${BRANCH}/${PATH}?t=${Date.now()}`, {
    headers: { 'cache-control': 'no-cache' },
  });
  if (!res.ok) throw new Error(`raw ${res.status}`);
  return res.json();
}

/** Always-fresh read (GitHub Contents API when a token is available). */
export async function fetchFresh() {
  if (process.env.GITHUB_TOKEN) {
    try {
      const { json } = await fetchWithSha();
      return json;
    } catch {
      /* fall through to raw */
    }
  }
  return fetchRaw();
}

export async function fetchWithSha() {
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${PATH}?ref=${BRANCH}&t=${Date.now()}`, {
    headers: { ...ghHeaders(), 'cache-control': 'no-cache' },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`contents ${res.status}`);
  const data = await res.json();
  return { sha: data.sha, json: JSON.parse(Buffer.from(data.content, 'base64').toString('utf8')) };
}

export async function saveSite(site, message) {
  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const { sha } = await fetchWithSha();
    const body = JSON.stringify({
      message: message || 'chore(content): update site settings via admin',
      content: Buffer.from(`${JSON.stringify(site, null, 2)}\n`).toString('base64'),
      sha,
      branch: BRANCH,
    });
    const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${PATH}`, {
      method: 'PUT',
      headers: { ...ghHeaders(), 'content-type': 'application/json' },
      body,
    });
    if (res.ok) return res.json();
    lastError = new Error(`put ${res.status}`);
    if (res.status !== 409) break;
  }
  throw lastError || new Error('save failed');
}

export async function triggerDeploy() {
  const hook = process.env.VERCEL_DEPLOY_HOOK;
  if (!hook) return false;
  try {
    const res = await fetch(hook, { method: 'POST' });
    return res.ok;
  } catch {
    return false;
  }
}

export function publicView(site) {
  const { _admin, ...rest } = site || {};
  return rest;
}
