#!/usr/bin/env node
/**
 * Static site build for Masjid Al Madinah.
 * Usage: node build.mjs   (SITE_URL=https://example.org node build.mjs)
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { renderLayout, mosqueJsonLd } from './src/layout.mjs';
import { SITE } from './data/content.mjs';

import home from './src/pages/home.mjs';
import prayerTimes from './src/pages/prayer-times.mjs';
import about from './src/pages/about.mjs';
import services from './src/pages/services.mjs';
import education from './src/pages/education.mjs';
import { programsHub, dawah, newMuslims, shareWithUmmah, community } from './src/pages/programs.mjs';
import events from './src/pages/events.mjs';
import ramadan from './src/pages/ramadan.mjs';
import { articlesIndex, lastSermon, shaban } from './src/pages/articles.mjs';
import donate from './src/pages/donate.mjs';
import contact from './src/pages/contact.mjs';
import notFound from './src/pages/not-found.mjs';
import admin from './src/pages/admin.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, 'dist');
const SITE_URL = (process.env.SITE_URL || 'https://masjid-al-madinah.vercel.app').replace(/\/$/, '');

/** Cache-busting fingerprint for CSS + JS (changes whenever any asset changes). */
const ASSET_V = (() => {
  const hash = crypto.createHash('sha1');
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else {
        hash.update(path.relative(__dirname, file));
        hash.update(fs.readFileSync(file));
      }
    }
  };
  walk(path.join(__dirname, 'assets', 'css'));
  walk(path.join(__dirname, 'assets', 'js'));
  return hash.digest('hex').slice(0, 10);
})();

const PAGES = [
  home,
  prayerTimes,
  about,
  services,
  education,
  programsHub,
  dawah,
  newMuslims,
  shareWithUmmah,
  community,
  events,
  ramadan,
  articlesIndex,
  lastSermon,
  shaban,
  donate,
  contact,
  admin,
];

function rmrf(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
}

function copyDir(from, to) {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dst = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dst);
    else fs.copyFileSync(src, dst);
  }
}

function writeRoute(route, html) {
  if (route === '/404.html') {
    fs.writeFileSync(path.join(DIST, '404.html'), html);
    return;
  }
  const dir = route === '/' ? DIST : path.join(DIST, route.replace(/^\/|\/$/g, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

function build() {
  rmrf(DIST);
  fs.mkdirSync(DIST, { recursive: true });

  const built = [];
  for (const loader of PAGES) {
    const page = loader();
    const jsonLd = [];
    if (page.isHome) jsonLd.push(mosqueJsonLd(SITE_URL));
    const html = renderLayout({ ...page, jsonLd, siteUrl: SITE_URL, assetV: ASSET_V });
    writeRoute(page.route, html);
    built.push(page.route);
  }

  const nf = notFound();
  const nfHtml = renderLayout({ ...nf, jsonLd: [], siteUrl: SITE_URL, assetV: ASSET_V }).replace(
    '</head>',
    '  <meta name="robots" content="noindex">\n</head>'
  );
  writeRoute('/404.html', nfHtml);

  // static assets
  copyDir(path.join(__dirname, 'assets'), path.join(DIST, 'assets'));
  fs.mkdirSync(path.join(DIST, 'assets', 'js'), { recursive: true });
  fs.copyFileSync(
    path.join(__dirname, 'lib', 'prayer-times.mjs'),
    path.join(DIST, 'assets', 'js', 'prayer-times.js')
  );

  // robots.txt, sitemap.xml, webmanifest
  const urls = built.filter((r) => r !== '/404.html' && r !== '/admin/');
  fs.writeFileSync(
    path.join(DIST, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  );
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
  fs.writeFileSync(
    path.join(DIST, 'site.webmanifest'),
    JSON.stringify(
      {
        name: `${SITE.name} — ${SITE.sub}`,
        short_name: SITE.short,
        description: SITE.description,
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#2f5d45',
        icons: [{ src: '/assets/img/favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
      null,
      2
    )
  );

  console.log(`Built ${built.length} pages + 404 into dist/ (SITE_URL=${SITE_URL})`);
  console.log(built.join('\n'));
}

build();
