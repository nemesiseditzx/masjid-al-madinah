import { SITE, NAV, FOOTER_COLUMNS } from '../data/content.mjs';
import { icon, logoMark, esc } from './ui.mjs';

const THEME_SCRIPT = `(function(){try{var m=localStorage.getItem('mm-mode');if(m!=='dark'&&m!=='light'){m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-mode',m);}catch(e){document.documentElement.setAttribute('data-mode','light');}})();`;

function head({ title, description, route, siteUrl, ogImage, jsonLd, isHome, noindex, assetV = '' }) {
  const v = assetV ? `?v=${assetV}` : '';
  const fullTitle = isHome ? title : `${title} — ${SITE.name}`;
  const canonical = `${siteUrl}${route}`;
  const og = `${siteUrl}${ogImage || '/assets/img/mosque-sheikh.jpg'}`;
  const ld = (jsonLd || []).map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`).join('\n  ');
  return `<!doctype html>
<html lang="en" data-theme="sage-ivory">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script src="/assets/js/theme.js${v}"></script>
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
  <meta name="theme-color" content="#2f5d45">
  ${noindex ? '<meta name="robots" content="noindex, nofollow">' : ''}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${og}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/img/logo.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/inter-latin.woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/starloom.css${v}">
  <link rel="stylesheet" href="/assets/css/site.css${v}">
  <link rel="stylesheet" href="/assets/css/motion.css${v}">
  <link rel="stylesheet" href="/assets/css/nocturne.css${v}">
  <link rel="stylesheet" href="/assets/css/emerald.css${v}">
  ${ld}
</head>`;
}

function livePill() {
  return `<a class="mm-livebar" href="/prayer-times/" data-prayer-widget data-livebar aria-label="Next iqamah time">
          <span class="mm-livebar__dot" aria-hidden="true"></span>
          <span class="mm-livebar__txt"><span class="mm-livebar__k">Next</span> <strong data-prayer="next-name">—</strong> <span data-prayer="next-at">—</span></span>
        </a>`;
}

function liveDock() {
  return `<a class="mm-dock" href="/prayer-times/" data-prayer-widget data-live-dock aria-label="Next iqamah time">
    <span class="mm-dock__dot" aria-hidden="true"></span>
    <span class="mm-dock__name"><strong data-prayer="next-name">—</strong> · <span data-prayer="next-at">—</span></span>
    <span class="mm-dock__time">in <span data-prayer="countdown">—</span></span>
    <span class="mm-dock__go" aria-hidden="true">→</span>
  </a>`;
}

function header(route, live = true) {
  const links = NAV.map((n) => {
    const current = route === n.href || route.startsWith(n.href);
    return `<a href="${n.href}"${current ? ' aria-current="page"' : ''}>${n.label}</a>`;
  }).join('\n        ');
  const mobileLinks = NAV.map((n) => {
    const current = route === n.href || route.startsWith(n.href);
    return `<a href="${n.href}"${current ? ' aria-current="page"' : ''}>${n.label}</a>`;
  }).join('\n          ');
  const donateCurrent = route === '/donate/' ? ' aria-current="page"' : '';
  return `<header class="sl-header" data-header>
    <div class="sl-container sl-header__inner">
      <a class="mm-brand" href="/" aria-label="${esc(SITE.name)} — home">
        ${logoMark(34)}
        <span class="mm-brand__text">
          <span class="mm-brand__name">${SITE.name}</span>
          <span class="mm-brand__sub">${SITE.sub}</span>
        </span>
      </a>
      <nav class="sl-nav mm-nav" aria-label="Primary">
        ${links}
      </nav>
      <div class="mm-header__actions">
        ${live ? livePill() : ''}
        <button class="sl-icon-btn mm-theme" type="button" data-theme-toggle aria-label="Switch between light and dark theme">
          <span class="mm-theme__sun">${icon('sun', { size: 18 })}</span>
          <span class="mm-theme__moon">${icon('moon', { size: 18 })}</span>
        </button>
        <a class="sl-btn sl-btn--primary sl-btn--sm mm-donate-btn" href="/donate/"${donateCurrent}>Donate</a>
        <button class="sl-icon-btn mm-menu-btn" type="button" aria-expanded="false" aria-controls="mm-mobile" data-menu-toggle>
          <span class="mm-menu-open">${icon('menu', { size: 20 })}</span>
          <span class="mm-menu-close">${icon('close', { size: 20 })}</span>
          <span class="sl-sr-only">Menu</span>
        </button>
      </div>
    </div>
    <div class="mm-mobile" id="mm-mobile" hidden>
      <nav class="sl-container mm-mobile__nav" aria-label="Mobile">
        ${mobileLinks}
        <a class="sl-btn sl-btn--primary sl-btn--md" href="/donate/"${donateCurrent}>Donate to the masjid</a>
      </nav>
    </div>
  </header>`;
}

function footer() {
  const cols = FOOTER_COLUMNS.map((col) => `<div class="mm-footer__col">
          <h2 class="mm-footer__col-title">${col.title}</h2>
          <ul>
            ${col.links
              .map(
                (l) =>
                  `<li><a href="${l.href}"${l.external ? ' target="_blank" rel="noopener"' : ''}>${l.label}</a></li>`
              )
              .join('\n            ')}
          </ul>
        </div>`).join('\n        ');

  return `<footer class="sl-footer mm-footer">
    <div class="sl-container">
      <p class="mm-footer__mark" aria-hidden="true">Masjid Al Madinah</p>
      <div class="mm-footer__top">
        <div class="mm-footer__intro">
          <p class="mm-eyebrow">Visit us</p>
          <p class="sl-footer__statement">Come to prayer.<br><span class="sl-spectrum">Come to success.</span></p>
          <address class="mm-footer__addr">
            ${SITE.address.street}<br>${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}<br>
            <a href="${SITE.phoneHref}">${SITE.phone}</a> · <a href="mailto:${SITE.email}">${SITE.email}</a>
          </address>
          <div class="mm-footer__cta">
            <a class="sl-btn sl-btn--primary sl-btn--md" href="/donate/">Donate</a>
            <a class="sl-btn sl-btn--ghost sl-btn--md" href="/prayer-times/">Prayer times</a>
          </div>
        </div>
        <div class="mm-footer__cols">
        ${cols}
        </div>
      </div>
      <div class="sl-footer__bottom mm-footer__bottom">
        <p>© 2026 Masjid Al Madinah · Upper Darby Islamic Center</p>
        <p><a href="/contact/">Contact</a> · <a href="/about/">About</a> · <a href="/donate/">Donate</a></p>
      </div>
      <p class="mm-credit">Content published by masjidalmadinah.org · Redesign by Badhon EditzX</p>
    </div>
  </footer>`;
}

export function renderLayout({ route, title, description, body, jsonLd = [], siteUrl, ogImage, isHome = false, bodyClass = '', noindex = false, scripts = [], live = true, assetV = '' }) {
  const v = assetV ? `?v=${assetV}` : '';
  const extraScripts = scripts.map((src) => `<script type="module" src="${src}${v}"></script>`).join('\n  ');
  return `${head({ title, description, route, siteUrl, ogImage, jsonLd, isHome, noindex, assetV })}
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
  <a class="sl-sr-only sl-skip" href="#main">Skip to content</a>
  <div class="mm-progress" data-progress aria-hidden="true"></div>
  <div class="mm-loader" data-loader aria-hidden="true">
    <div class="mm-loader__inner">
      <span class="mm-loader__mark">${logoMark(56)}</span>
      <span class="mm-loader__name">${SITE.name}</span>
      <span class="mm-loader__ar" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
      <span class="mm-loader__bar"><span data-loader-bar></span></span>
    </div>
  </div>
  ${header(route, live)}
  ${live ? liveDock() : ''}
  <div class="mm-alerts" data-alerts hidden></div>
  <main id="main">
${body}
  </main>
  ${footer()}
  <dialog class="mm-lightbox" data-lightbox aria-label="Photo viewer">
    <button class="sl-icon-btn mm-lightbox__close" type="button" data-lightbox-close aria-label="Close photo viewer">${icon('close', { size: 20 })}</button>
    <figure class="mm-lightbox__figure">
      <img alt="" data-lightbox-img hidden>
      <figcaption data-lightbox-cap></figcaption>
    </figure>
  </dialog>
  <script src="/assets/vendor/gsap.min.js${v}" defer></script>
  <script src="/assets/vendor/ScrollTrigger.min.js${v}" defer></script>
  <script src="/assets/vendor/lenis.min.js${v}" defer></script>
  <script type="module" src="/assets/js/site.js${v}"></script>
  <script type="module" src="/assets/js/motion.js${v}"></script>
  <script type="module" src="/assets/js/stars.js${v}"></script>
  ${extraScripts}
</body>
</html>
`;
}

/** JSON-LD for the mosque / organisation. */
export function mosqueJsonLd(siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Mosque',
    name: SITE.name,
    alternateName: SITE.sub,
    description: SITE.description,
    url: `${siteUrl}/`,
    telephone: SITE.phone,
    email: SITE.email,
    image: `${siteUrl}/assets/img/mosque-sheikh.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.zip,
      addressCountry: 'US',
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.latitude, longitude: SITE.longitude },
    sameAs: [SITE.facebook],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        description: 'Open every day for the five daily prayers',
      },
    ],
  };
}

export function breadcrumbJsonLd(items, siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${siteUrl}${it.href}`,
    })),
  };
}
