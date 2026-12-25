import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { getPrayerTimes, formatTime, nextPrayer, countdownText } from '../lib/prayer-times.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

const ROUTES = [
  '/',
  '/prayer-times/',
  '/about/',
  '/services/',
  '/education/',
  '/programs/',
  '/dawah/',
  '/new-muslims/',
  '/share-with-ummah/',
  '/community/',
  '/events/',
  '/ramadan/',
  '/articles/',
  '/articles/last-sermon/',
  '/articles/shaban/',
  '/donate/',
  '/contact/',
];

function fileFor(route) {
  return route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route.replace(/^\/|\/$/g, ''), 'index.html');
}

before(() => {
  execFileSync(process.execPath, ['build.mjs'], { cwd: ROOT, env: { ...process.env, SITE_URL: 'https://masjid-al-madinah.vercel.app' } });
});

test('every route is built with a 404 page', () => {
  for (const r of ROUTES) assert.ok(fs.existsSync(fileFor(r)), `missing ${r}`);
  assert.ok(fs.existsSync(path.join(DIST, '404.html')));
  assert.ok(fs.existsSync(path.join(DIST, 'sitemap.xml')));
  assert.ok(fs.existsSync(path.join(DIST, 'robots.txt')));
  assert.ok(fs.existsSync(path.join(DIST, 'site.webmanifest')));
});

test('pages have required head and structure', () => {
  for (const r of ROUTES) {
    const html = fs.readFileSync(fileFor(r), 'utf8');
    assert.match(html, /<html lang="en" data-theme="sage-ivory">/, `${r} missing html attrs`);
    assert.match(html, /<title>[^<]{10,}<\/title>/, `${r} missing title`);
    assert.match(html, /<meta name="description" content="[^"]{40,}">/, `${r} missing description`);
    assert.match(html, /<link rel="canonical" href="https:\/\/masjid-al-madinah\.vercel\.app/, `${r} missing canonical`);
    assert.match(html, /<meta property="og:image" content="https:\/\//, `${r} missing og:image`);
    assert.match(html, /<main id="main">/, `${r} missing main`);
    assert.match(html, /<header class="sl-header"/, `${r} missing header`);
    assert.match(html, /<footer class="sl-footer mm-footer"/, `${r} missing footer`);
    assert.match(html, /skipped|Skip to content/, `${r} missing skip link`);
    const h1s = html.match(/<h1[\s>]/g) || [];
    assert.equal(h1s.length, 1, `${r} should have exactly one h1, found ${h1s.length}`);
    assert.doesNotMatch(html, /transition:\s*all/, `${r} uses transition: all`);
    assert.doesNotMatch(html, /<img(?![^>]*\balt=)[^>]*>/, `${r} has an img without alt`);
  }
});

test('all internal links and local assets resolve', () => {
  const checked = new Set();
  for (const r of [...ROUTES, '/404.html']) {
    const file = r === '/404.html' ? path.join(DIST, '404.html') : fileFor(r);
    const html = fs.readFileSync(file, 'utf8');
    const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
    for (const ref of refs) {
      if (!ref.startsWith('/') || ref.startsWith('//')) continue;
      const clean = ref.split('#')[0].split('?')[0];
      if (!clean) continue;
      const key = clean;
      if (checked.has(key)) continue;
      checked.add(key);
      let target = path.join(DIST, decodeURIComponent(clean));
      if (clean.endsWith('/')) target = path.join(target, 'index.html');
      assert.ok(fs.existsSync(target), `${r}: broken internal ref ${ref}`);
    }
  }
});

test('home page carries the core masjid facts and PayPal amounts', () => {
  const html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
  for (const needle of [
    '201 S 69th Street',
    'Upper Darby, PA 19082',
    '(610) 352-4313',
    'mam.udic@gmail.com',
    'Jumu’ah',
    '12:30 PM',
    '1:10 PM',
    'chat.whatsapp.com/JOpYePIvHEMI4QQmBLEyf6',
    'paypal.com/donate?business=mam.udic%40gmail.com&amp;currency_code=USD&amp;amount=50',
    'paypal.com/donate?business=mam.udic%40gmail.com&amp;currency_code=USD&amp;amount=5000',
    'Quran 2:261',
  ]) {
    assert.ok(html.includes(needle), `home missing: ${needle}`);
  }
});

test('prayer calculation reproduces the masjid’s published table for 25 Dec 2026', () => {
  const s = getPrayerTimes(new Date('2026-12-25T15:30:00-05:00'));
  assert.equal(s.weekday, 'Friday');
  assert.equal(s.gregorian, 'December 25, 2026');
  assert.equal(s.hijri, '15 Rajab 1448 AH');
  assert.equal(s.times.fajr.begins, '6:00 AM');
  assert.equal(s.times.fajr.iqamah, '6:30 AM');
  assert.equal(s.times.sunrise.begins, '7:21 AM');
  assert.equal(s.times.dhuhr.begins, '12:07 PM');
  assert.equal(s.times.dhuhr.iqamah, '1:00 PM');
  assert.equal(s.times.asr.begins, '3:02 PM');
  assert.equal(s.times.asr.iqamah, '3:30 PM');
  assert.equal(s.times.maghrib.begins, '4:44 PM');
  assert.equal(s.times.maghrib.iqamah, '4:47 PM');
  assert.equal(s.times.isha.begins, '6:03 PM');
  assert.equal(s.times.isha.iqamah, '7:30 PM');
  // 15:30 in Upper Darby → next iqamah is Maghrib at 4:47 PM (77 minutes later)
  assert.equal(s.next.name, 'Maghrib');
  assert.equal(s.next.at, '4:47 PM');
  assert.ok(Math.abs(s.next.inMin - 77) < 0.01);
});

test('next prayer rolls over to tomorrow’s Fajr after Isha', () => {
  const s = getPrayerTimes(new Date('2026-12-25T21:00:00-05:00'));
  assert.equal(s.next.name, 'Fajr');
  assert.equal(s.next.at, '6:30 AM');
  assert.equal(s.next.tomorrow, true);
  assert.ok(s.next.inMin > 0 && s.next.inMin < 600);
  const np = nextPrayer({ fajr: { iqamahMin: 390 }, dhuhr: { iqamahMin: 780 }, asr: { iqamahMin: 930 }, maghrib: { iqamahMin: 1000 }, isha: { iqamahMin: 1170 } }, 1200);
  assert.equal(np.name, 'Fajr');
  assert.equal(np.tomorrow, true);
});

test('duration formatting', () => {
  assert.equal(formatTime(0), '12:00 AM');
  assert.equal(formatTime(390), '6:30 AM');
  assert.equal(formatTime(780), '1:00 PM');
  assert.equal(formatTime(1440), '12:00 AM');
  assert.equal(countdownText(26 + 28 / 60), '26 min 28 s');
  assert.equal(countdownText(90), '1 h 30 min');
  assert.equal(countdownText(0.75), '45s');
});

test('summer dates stay in daylight saving time', () => {
  const s = getPrayerTimes(new Date('2026-07-04T12:00:00-04:00'));
  assert.equal(s.times.dhuhr.begins, '1:11 PM');
  assert.ok(s.times.maghrib.begins.endsWith('PM'));
  assert.ok(parseInt(s.times.maghrib.begins, 10) >= 8, 'Maghrib should be around 8:36 PM in July');
});

test('sitemap lists every route', () => {
  const xml = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
  for (const r of ROUTES) assert.ok(xml.includes(`<loc>https://masjid-al-madinah.vercel.app${r}</loc>`), `sitemap missing ${r}`);
});

test('article pages keep the masjid’s text', () => {
  const last = fs.readFileSync(fileFor('/articles/last-sermon/'), 'utf8');
  assert.ok(last.includes('O People, lend me an attentive ear'));
  assert.ok(last.includes('Quran 5:3'));
  const shaban = fs.readFileSync(fileFor('/articles/shaban/'), 'utf8');
  assert.ok(shaban.includes('Mufti Taqi Usmani'));
  assert.ok(shaban.includes('The Night of Bara’ah'));
});
