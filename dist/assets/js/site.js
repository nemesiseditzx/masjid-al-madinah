/**
 * Masjid Al Madinah — client behaviour
 *  - live prayer widget (date, hijri date, begins/iqamah, countdown)
 *  - light/dark theme toggle
 *  - mobile navigation
 *  - gallery lightbox (<dialog>)
 */
import { getPrayerTimes, zonedNowMinutes, countdownText, LOCATION, calcWithSettings } from './prayer-times.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------------- prayer widget ---------------- */
const widgets = $$('[data-prayer-widget]');
let calc = null; // filled from /api/content when the admin has changed settings
let schedule = getPrayerTimes(new Date());
let lastRefresh = Date.now();

function paint() {
  for (const w of widgets) {
    const set = (name, value) => {
      const el = w.querySelector(`[data-prayer="${name}"]`);
      if (el) el.textContent = value;
    };
    set('weekday', schedule.weekday);
    set('gregorian', schedule.gregorian);
    set('hijri', schedule.hijri);
    set('next-name', schedule.next.name);
    set('next-at', schedule.next.at);
    set('when', schedule.next.tomorrow ? 'tomorrow' : 'today');
    for (const key of Object.keys(schedule.times)) {
      const t = schedule.times[key];
      const begins = w.querySelector(`[data-prayer-cell="${key}.begins"]`);
      const iqamah = w.querySelector(`[data-prayer-cell="${key}.iqamah"]`);
      if (begins) begins.textContent = t.begins;
      if (iqamah) iqamah.textContent = t.iqamah || '—';
    }
  }
  updateDial(schedule.nowMin);
}

/* circular progress ring around the hero “next iqamah” card */
function updateDial(nowMin) {
  const order = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const next = schedule.next;
  const target = next.atMin + (next.tomorrow ? 1440 : 0);
  let prev;
  if (next.key === 'fajr') {
    prev = (schedule.times.isha.iqamahMin != null ? schedule.times.isha.iqamahMin : 1170) - 1440;
  } else {
    const i = order.indexOf(next.key);
    prev = schedule.times[order[Math.max(0, i - 1)]].iqamahMin;
  }
  const total = Math.max(1, target - prev);
  const remain = Math.max(0, target - nowMin);
  const frac = Math.min(1, Math.max(0, remain / total));

  const ring = document.querySelector('[data-dial-ring]');
  if (ring) {
    const C = ring.getTotalLength ? ring.getTotalLength() : 326.73;
    if (ring.dataset.mmReady !== '1') {
      ring.style.strokeDasharray = String(C);
      ring.dataset.mmReady = '1';
    }
    ring.style.strokeDashoffset = String(C * frac);
  }
  for (const el of $$('[data-prayer-progress]')) el.style.transform = `scaleX(${(1 - frac).toFixed(4)})`;
}

function remainingMinutes(now) {
  const nowMin = zonedNowMinutes(now);
  const target = schedule.next.atMin + (schedule.next.tomorrow ? 1440 : 0);
  return target - nowMin;
}

function tick() {
  const now = new Date();
  if (Date.now() - lastRefresh > 60000) {
    schedule = getPrayerTimes(now, LOCATION, calc || undefined);
    lastRefresh = Date.now();
    paint();
  }
  let remain = remainingMinutes(now);
  if (remain < 0) {
    schedule = getPrayerTimes(now, LOCATION, calc || undefined);
    lastRefresh = Date.now();
    paint();
    remain = remainingMinutes(now);
  }
  const text = countdownText(remain);
  for (const el of $$('[data-prayer="countdown"]')) el.textContent = text;
  updateDial(zonedNowMinutes(now));
  const soon = remain <= 10;
  for (const w of widgets) w.classList.toggle('is-soon', soon);
  updateHms(remain);
  markNextChip();
}

/* big HH : MM : SS countdown in the hero strip */
function updateHms(remainMinutes) {
  const digits = $$('[data-hms]');
  if (!digits.length) return;
  const total = Math.max(0, Math.round(remainMinutes * 60));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  for (const el of digits) {
    const k = el.dataset.hms;
    const v = k === 'h' ? h : k === 'm' ? m : s;
    const text = String(v).padStart(2, '0');
    if (el.textContent !== text) el.textContent = text;
  }
}

function markNextChip() {
  const key = schedule && schedule.next ? schedule.next.key : '';
  for (const chip of $$('[data-prayer-chip]')) {
    chip.classList.toggle('is-next', chip.dataset.prayerChip === key);
  }
}

if (widgets.length) {
  paint();
  tick();
  setInterval(tick, 1000);
}

/* ---------------- live settings from the admin panel ---------------- */
function renderAlerts(alerts) {
  const box = document.querySelector('[data-alerts]');
  if (!box) return;
  const today = new Date().toISOString().slice(0, 10);
  let dismissed = {};
  try {
    dismissed = JSON.parse(sessionStorage.getItem('mm-alerts-off') || '{}') || {};
  } catch {}
  box.textContent = '';
  const live = (Array.isArray(alerts) ? alerts : []).filter(
    (a) => a && a.active && a.text && (!a.until || a.until >= today) && !dismissed[a.id]
  );
  for (const a of live) {
    const row = document.createElement('div');
    row.className = `mm-alert mm-alert--${a.level || 'info'}`;
    row.setAttribute('role', a.level === 'urgent' ? 'alert' : 'status');
    if (a.id) row.dataset.alertId = a.id;
    const txt = document.createElement('span');
    txt.className = 'mm-alert__text';
    txt.textContent = a.text;
    row.appendChild(txt);
    if (a.href) {
      const link = document.createElement('a');
      link.className = 'mm-alert__link';
      link.href = a.href;
      link.textContent = 'More';
      if (/^https:\/\//.test(a.href)) {
        link.target = '_blank';
        link.rel = 'noopener';
      }
      row.appendChild(link);
    }
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'mm-alert__close';
    close.setAttribute('aria-label', 'Dismiss alert');
    close.textContent = '×';
    close.addEventListener('click', () => {
      if (a.id) {
        try {
          dismissed[a.id] = 1;
          sessionStorage.setItem('mm-alerts-off', JSON.stringify(dismissed));
        } catch {}
      }
      row.remove();
      if (!box.children.length) box.hidden = true;
    });
    row.appendChild(close);
    box.appendChild(row);
  }
  box.hidden = live.length === 0;
}

async function loadLive() {
  try {
    const res = await fetch('/api/content', { headers: { accept: 'application/json' } });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.prayer) {
      calc = calcWithSettings(data.prayer);
      schedule = getPrayerTimes(new Date(), LOCATION, calc);
      lastRefresh = Date.now();
      paint();
    }
    if (data && data.jummah) {
      for (const el of $$('[data-live="jummah.bayan"]')) el.textContent = data.jummah.bayan;
      for (const el of $$('[data-live="jummah.khutbah"]')) el.textContent = data.jummah.khutbah;
    }
    if (data && Array.isArray(data.alerts)) renderAlerts(data.alerts);
  } catch {
    /* offline or API unavailable — the baked-in defaults stay */
  }
}

loadLive();

/* ---------------- theme toggle ---------------- */
const themeBtn = $('[data-theme-toggle]');
function syncThemeLabel() {
  if (!themeBtn) return;
  const dark = document.documentElement.getAttribute('data-mode') === 'dark';
  themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  themeBtn.setAttribute('title', dark ? 'Switch to light theme' : 'Switch to dark theme');
}
syncThemeLabel();
themeBtn?.addEventListener('click', () => {
  const dark = document.documentElement.getAttribute('data-mode') === 'dark';
  const next = dark ? 'light' : 'dark';
  document.documentElement.setAttribute('data-mode', next);
  try {
    localStorage.setItem('mm-mode2', next);
  } catch {}
  syncThemeLabel();
});

/* ---------------- mobile navigation ---------------- */
const menuBtn = $('[data-menu-toggle]');
const mobileNav = $('#mm-mobile');
function closeMenu() {
  if (!menuBtn || !mobileNav) return;
  menuBtn.setAttribute('aria-expanded', 'false');
  mobileNav.hidden = true;
}
menuBtn?.addEventListener('click', () => {
  if (!mobileNav) return;
  const open = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!open));
  mobileNav.hidden = open;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuBtn?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuBtn.focus();
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth >= 980) closeMenu();
});

/* ---------------- gallery lightbox ---------------- */
const dialog = $('[data-lightbox]');
if (dialog && typeof dialog.showModal === 'function') {
  const lbImg = $('[data-lightbox-img]', dialog);
  const lbCap = $('[data-lightbox-cap]', dialog);
  const open = (src, alt) => {
    lbImg.hidden = false;
    lbImg.src = src;
    lbImg.alt = alt || '';
    lbCap.textContent = alt || '';
    dialog.showModal();
  };
  for (const btn of $$('[data-lightbox-src]')) {
    btn.addEventListener('click', () => open(btn.getAttribute('data-lightbox-src'), btn.getAttribute('data-lightbox-alt')));
  }
  $('[data-lightbox-close]', dialog)?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}
