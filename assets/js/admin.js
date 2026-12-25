/**
 * Masjid Al Madinah — admin panel client.
 * Talks to /api/admin/* with the http-only session cookie.
 */
const $ = (sel, root = document) => root.querySelector(sel);

const loginCard = $('#admin-login');
const panel = $('#admin-panel');
const loginForm = $('#login-form');
const loginStatus = $('#login-status');
const contentForm = $('#content-form');
const saveStatus = $('#save-status');
const passwordForm = $('#password-form');
const pwStatus = $('#pw-status');
const alertsList = $('#alerts-list');
const updated = $('#admin-updated');

const state = { settings: null };

async function api(path, { method = 'GET', body } = {}) {
  const headers = { accept: 'application/json' };
  if (body !== undefined) headers['content-type'] = 'application/json';
  if (method !== 'GET') headers['x-mm-admin'] = '1';
  const res = await fetch(path, {
    method,
    credentials: 'same-origin',
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }
  return { ok: res.ok, status: res.status, data: data || {} };
}

function say(el, text, kind = '') {
  if (!el) return;
  el.textContent = text;
  el.dataset.kind = kind;
}

const pad = (n) => String(n).padStart(2, '0');
const minutesToTime = (m) => `${pad(Math.floor(Number(m) / 60) % 24)}:${pad(Number(m) % 60)}`;
const timeToMinutes = (v) => {
  const [h, m] = String(v || '').split(':').map(Number);
  return Number.isFinite(h) && Number.isFinite(m) ? h * 60 + m : null;
};

/* ---------------- alerts editor ---------------- */
function addAlertRow(alert = {}) {
  const row = document.createElement('div');
  row.className = 'mm-admin__alert';
  row.dataset.id = alert.id || '';

  const text = document.createElement('input');
  text.type = 'text';
  text.className = 'al-text';
  text.maxLength = 240;
  text.placeholder = 'Alert text, e.g. “Eid prayer at 8:00 AM — bring a prayer mat.”';
  text.setAttribute('aria-label', 'Alert text');
  text.value = alert.text || '';

  const level = document.createElement('select');
  level.className = 'al-level';
  level.setAttribute('aria-label', 'Alert level');
  for (const [value, label] of [['info', 'Info'], ['warning', 'Important'], ['urgent', 'Urgent']]) {
    const opt = document.createElement('option');
    opt.value = value;
    opt.textContent = label;
    if ((alert.level || 'info') === value) opt.selected = true;
    level.appendChild(opt);
  }

  const href = document.createElement('input');
  href.type = 'text';
  href.className = 'al-href';
  href.maxLength = 200;
  href.placeholder = 'Link (optional) — /donate/ or https://…';
  href.setAttribute('aria-label', 'Alert link');
  href.value = alert.href || '';

  const until = document.createElement('input');
  until.type = 'date';
  until.className = 'al-until';
  until.setAttribute('aria-label', 'Show until (optional)');
  until.value = alert.until || '';

  const showLabel = document.createElement('label');
  showLabel.className = 'mm-admin__switch';
  const active = document.createElement('input');
  active.type = 'checkbox';
  active.className = 'al-active';
  active.checked = !!alert.active;
  showLabel.append(active, document.createTextNode(' Show'));

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'mm-admin__remove';
  remove.setAttribute('aria-label', 'Remove alert');
  remove.textContent = 'Remove';
  remove.addEventListener('click', () => row.remove());

  row.append(text, level, href, until, showLabel, remove);
  alertsList.appendChild(row);
}

function collectAlerts() {
  return Array.from(alertsList.querySelectorAll('.mm-admin__alert')).map((row) => ({
    id: row.dataset.id || '',
    text: $('.al-text', row).value.trim(),
    level: $('.al-level', row).value,
    href: $('.al-href', row).value.trim(),
    until: $('.al-until', row).value,
    active: $('.al-active', row).checked,
  }));
}

/* ---------------- fill / read the main form ---------------- */
function fill(settings) {
  state.settings = settings;
  const o = settings.prayer?.offsets || {};
  for (const key of ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha']) {
    const el = $(`#off-${key}`);
    if (el) el.value = Number.isFinite(o[key]) ? o[key] : 0;
  }
  const iq = settings.prayer?.iqamah || {};
  for (const key of ['fajr', 'dhuhr', 'asr', 'isha']) {
    const el = $(`#iq-${key}`);
    if (el && Number.isFinite(iq[key])) el.value = minutesToTime(iq[key]);
  }
  const ma = $('#iq-maghribAfter');
  if (ma) ma.value = Number.isFinite(iq.maghribAfter) ? iq.maghribAfter : 3;
  const j = settings.jummah || {};
  if ($('#ju-bayan')) $('#ju-bayan').value = j.bayan || '';
  if ($('#ju-khutbah')) $('#ju-khutbah').value = j.khutbah || '';

  alertsList.textContent = '';
  (settings.alerts || []).forEach(addAlertRow);
  if (!(settings.alerts || []).length) addAlertRow({ level: 'info', active: false });

  if (updated) {
    updated.textContent = settings.updatedAt ? `Last updated ${new Date(settings.updatedAt).toLocaleString()}` : '';
  }
}

function collect() {
  const offsets = {};
  for (const key of ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha']) {
    offsets[key] = Number($(`#off-${key}`).value || 0);
  }
  const iqamah = { maghribAfter: Number($('#iq-maghribAfter').value || 0) };
  for (const key of ['fajr', 'dhuhr', 'asr', 'isha']) {
    iqamah[key] = timeToMinutes($(`#iq-${key}`).value);
  }
  return {
    prayer: { offsets, iqamah },
    jummah: { bayan: $('#ju-bayan').value.trim(), khutbah: $('#ju-khutbah').value.trim() },
    alerts: collectAlerts().filter((a) => a.text),
  };
}

/* ---------------- session ---------------- */
async function showPanel() {
  const res = await api('/api/admin/content');
  if (!res.ok) {
    if (res.status === 401) return showLogin();
    return say(saveStatus, 'Could not load settings — try again.', 'err');
  }
  loginCard.hidden = true;
  panel.hidden = false;
  fill(res.data.settings);
}

function showLogin() {
  panel.hidden = true;
  loginCard.hidden = false;
  const pw = $('#login-password');
  if (pw) pw.focus();
}

loginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const password = $('#login-password').value;
  if (!password) return say(loginStatus, 'Enter the password.', 'err');
  say(loginStatus, 'Signing in…');
  const res = await api('/api/admin/login', { method: 'POST', body: { password } });
  if (res.ok) {
    $('#login-password').value = '';
    say(loginStatus, '');
    await showPanel();
  } else if (res.status === 429) {
    say(loginStatus, 'Too many attempts — wait 10 minutes and try again.', 'err');
  } else if (res.status === 401) {
    say(loginStatus, 'Wrong password.', 'err');
  } else {
    say(loginStatus, 'Sign-in failed — try again.', 'err');
  }
});

$('#logout-btn')?.addEventListener('click', async () => {
  await api('/api/admin/logout', { method: 'POST' });
  showLogin();
});

/* ---------------- save ---------------- */
contentForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  say(saveStatus, 'Saving…');
  const res = await api('/api/admin/content', { method: 'POST', body: collect() });
  if (res.ok) {
    fill(res.data.settings);
    say(
      saveStatus,
      res.data.rebuild
        ? 'Saved. Live on the site now, and the page rebuild has started (~1 min).'
        : 'Saved. Live on the site now (the next visitor load picks it up).',
      'ok'
    );
  } else if (res.status === 401) {
    say(saveStatus, 'Session expired — sign in again.', 'err');
    showLogin();
  } else {
    say(saveStatus, 'Could not save. ' + (res.data.error || ''), 'err');
  }
});

$('#add-alert')?.addEventListener('click', () => addAlertRow({ level: 'info', active: true }));

passwordForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const current = $('#pw-current').value;
  const next = $('#pw-next').value;
  const confirm = $('#pw-confirm').value;
  if (next.length < 10) return say(pwStatus, 'New password must be at least 10 characters.', 'err');
  if (next !== confirm) return say(pwStatus, 'The two new passwords do not match.', 'err');
  say(pwStatus, 'Updating…');
  const res = await api('/api/admin/password', { method: 'POST', body: { current, next } });
  if (res.ok) {
    passwordForm.reset();
    say(pwStatus, 'Password changed. Other sessions have been signed out.', 'ok');
  } else if (res.data.error === 'invalid_current_password') {
    say(pwStatus, 'Current password is wrong.', 'err');
  } else {
    say(pwStatus, 'Could not change the password — try again.', 'err');
  }
});

/* ---------------- boot ---------------- */
(async () => {
  try {
    const res = await api('/api/admin/session');
    if (res.ok && res.data.authenticated) {
      await showPanel();
    } else {
      showLogin();
    }
  } catch {
    showLogin();
  }
})();
