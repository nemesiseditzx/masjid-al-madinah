/**
 * Shared UI helpers: icons, buttons, section heads, small HTML builders.
 */

export function esc(s = '') {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const ICON_PATHS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.8 7.2 8.2 5.8 8.2-5.8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  star: '<path d="M12 3.5l2.4 5.6 6.1.5-4.6 4 1.4 5.9L12 16.6l-5.3 2.9 1.4-5.9-4.6-4 6.1-.5L12 3.5Z"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/>',
  bookOpen:
    '<path d="M12 6.2c-2-1.5-5-2.1-8-1.6v13.6c3-.5 6 0 8 1.6 2-1.6 5-2.1 8-1.6V4.6c-3-.5-6 .1-8 1.6Z"/><path d="M12 6.2v13.6"/>',
  users:
    '<circle cx="9" cy="8" r="3.4"/><path d="M2.6 20a6.4 6.4 0 0 1 12.8 0"/><path d="M16 5a3.4 3.4 0 0 1 0 6.6"/><path d="M18 14.3a6 6 0 0 1 3.5 5.7"/>',
  school: '<path d="M3 10 12 5l9 5-9 5-9-5Z"/><path d="M7 12.2v4.4c3 2 7 2 10 0v-4.4"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
  heart:
    '<path d="M12 20s-7-4.3-7-9.5A4 4 0 0 1 12 7.6 4 4 0 0 1 19 10.5C19 15.7 12 20 12 20Z"/>',
  mosque:
    '<path d="M4 21h16"/><path d="M6 21V11h12v10"/><path d="M12 3c3 3 5 4.6 5 7.2H7C7 7.6 9 6 12 3Z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>',
  flower:
    '<circle cx="12" cy="9" r="2.4"/><path d="M12 11.4c-1-3-4-4-5-2s1 4 3 4M12 11.4c1-3 4-4 5-2s-1 4-3 4M12 13v8M12 17c2-2 4-2 5-1M12 17c-2-2-4-2-5-1"/>',
  building: '<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6"/><path d="M4 21h16"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  play: '<path d="M8 5.2v13.6L19 12 8 5.2Z"/>',
  chat: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12"/><path d="M12 8c0-2-1.5-4-3.5-4S6 6.5 8 7.5c1 .5 4 .5 4 .5ZM12 8c0-2 1.5-4 3.5-4S18 6.5 16 7.5c-1 .5-4 .5-4 .5Z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.4"/>',
  download: '<path d="M12 4v11M7.5 11l4.5 4.5L16.5 11M5 20h14"/>',
};

export function icon(name, { size = 20, className = '' } = {}) {
  const path = ICON_PATHS[name] || ICON_PATHS.star;
  return `<svg${className ? ` class="${className}"` : ''} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

/** The masjid mark: a dome inside an eight-point star. */
export function logoMark(size = 28) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="16" fill="var(--sl-primary)"/>
    <circle cx="32" cy="9" r="3" fill="var(--sl-on-primary)"/>
    <path d="M32 13c5.2 5.6 9.5 10.2 9.5 17.6V42h-19V30.6C22.5 23.2 26.8 18.6 32 13Z" fill="var(--sl-on-primary)"/>
    <path d="M28 42v-5a4 4 0 0 1 8 0v5Z" fill="var(--sl-primary)"/>
    <rect x="13" y="42" width="38" height="5" rx="2.5" fill="var(--sl-on-primary)"/>
    <rect x="45.5" y="20" width="3.6" height="22" rx="1.8" fill="var(--sl-on-primary)"/>
    <circle cx="47.3" cy="17.6" r="2.4" fill="var(--sl-on-primary)"/>
  </svg>`;
}

export function btn(label, href, { variant = 'primary', size = 'md', iconName = '', external = false, attrs = '' } = {}) {
  const cls = `sl-btn sl-btn--${variant} sl-btn--${size}`;
  const ic = iconName ? icon(iconName, { size: size === 'lg' ? 20 : 18 }) : '';
  const ext = external ? ' target="_blank" rel="noopener"' : '';
  return `<a class="${cls}" href="${href}"${ext}${attrs ? ` ${attrs}` : ''}>${label}${ic}</a>`;
}

export function sectionHead({ eyebrow = '', title, lead = '', id = '', center = true, level = 2 }) {
  const plain = !/[<>]/.test(title);
  return `<header class="sl-section__head mm-head${center ? '' : ' mm-head--left'} sl-rise">
      ${eyebrow ? `<p class="mm-eyebrow">${eyebrow}</p>` : ''}
      <h${level} class="${level === 2 ? 'sl-heading' : 'mm-heading-sm'}"${id ? ` id="${id}"` : ''}${plain ? ' data-motion-text="words"' : ''}>${title}</h${level}>
      ${lead ? `<p class="sl-muted mm-head__lead">${lead}</p>` : ''}
    </header>`;
}

export function pageHero({ eyebrow, title, lead = '', arabic = '', meta = '' }) {
  return `<section class="mm-page-hero">
    <div class="sl-container">
      <nav class="mm-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">${eyebrow}</span></nav>
      <p class="mm-eyebrow">${eyebrow}</p>
      <h1 class="mm-page-title" data-motion-text="words">${title}</h1>
      ${arabic ? `<p class="mm-ar mm-page-ar" lang="ar" dir="rtl">${arabic}</p>` : ''}
      ${lead ? `<p class="mm-page-lead">${lead}</p>` : ''}
      ${meta ? `<p class="mm-page-meta">${meta}</p>` : ''}
    </div>
  </section>`;
}

export function cardLink(href) {
  return `<a class="sl-card__icon" href="${href}" aria-label="Open" title="Open">${icon('arrowUpRight', { size: 19 })}</a>`;
}
