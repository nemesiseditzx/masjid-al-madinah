/**
 * Masjid Al Madinah — client behaviour
 *  - live prayer widget (date, hijri date, begins/iqamah, countdown)
 *  - light/dark theme toggle
 *  - mobile navigation
 *  - gallery lightbox (<dialog>)
 */
import { getPrayerTimes, zonedNowMinutes, countdownText } from './prayer-times.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------------- prayer widget ---------------- */
const widgets = $$('[data-prayer-widget]');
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
  const ring = document.querySelector('[data-dial-ring]');
  if (!ring) return;
  const C = ring.getTotalLength ? ring.getTotalLength() : 326.73;
  if (ring.dataset.mmReady !== '1') {
    ring.style.strokeDasharray = String(C);
    ring.dataset.mmReady = '1';
  }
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
  ring.style.strokeDashoffset = String(C * frac);
}

function remainingMinutes(now) {
  const nowMin = zonedNowMinutes(now);
  const target = schedule.next.atMin + (schedule.next.tomorrow ? 1440 : 0);
  return target - nowMin;
}

function tick() {
  const now = new Date();
  if (Date.now() - lastRefresh > 60000) {
    schedule = getPrayerTimes(now);
    lastRefresh = Date.now();
    paint();
  }
  let remain = remainingMinutes(now);
  if (remain < 0) {
    schedule = getPrayerTimes(now);
    lastRefresh = Date.now();
    paint();
    remain = remainingMinutes(now);
  }
  const text = countdownText(remain / 60);
  for (const el of $$('[data-prayer="countdown"]')) el.textContent = text;
  updateDial(zonedNowMinutes(now));
}

if (widgets.length) {
  paint();
  tick();
  setInterval(tick, 1000);
}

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
    localStorage.setItem('mm-mode', next);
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
