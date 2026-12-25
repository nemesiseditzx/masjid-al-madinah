import { getPrayerTimes, formatTime, calcWithSettings } from '../lib/prayer-times.mjs';
import { SITE, PAYPAL, LIVE_SETTINGS } from '../data/content.mjs';
import { icon } from './ui.mjs';

const PRAYER_KEYS = [
  { key: 'fajr', name: 'Fajr' },
  { key: 'sunrise', name: 'Sunrise' },
  { key: 'dhuhr', name: 'Zuhr' },
  { key: 'asr', name: 'Asr' },
  { key: 'maghrib', name: 'Maghrib' },
  { key: 'isha', name: 'Isha' },
];

/**
 * Live prayer widget. Server-renders today's calculated table, then
 * /assets/js/site.js keeps it current (date, hijri, countdown).
 */
export function prayerWidget({ variant = 'home', now = new Date() } = {}) {
  const s = getPrayerTimes(now, undefined, calcWithSettings(LIVE_SETTINGS.prayer || {}));
  const rows = PRAYER_KEYS.map(({ key, name }) => {
    const t = s.times[key];
    return `<tr>
          <th scope="row">${name}</th>
          <td data-prayer-cell="${key}.begins">${t.begins}</td>
          <td data-prayer-cell="${key}.iqamah">${t.iqamah || '—'}</td>
        </tr>`;
  }).join('\n        ');

  return `<section class="mm-prayer mm-prayer--${variant}" data-prayer-widget aria-labelledby="prayer-${variant}-title">
      <div class="mm-prayer__top">
        <div class="mm-prayer__date">
          <p class="mm-eyebrow">${variant === 'home' ? 'Today at the masjid' : 'Today’s timetable'}</p>
          <p class="mm-prayer__day" id="prayer-${variant}-title"><span data-prayer="weekday">${s.weekday}</span>, <span data-prayer="gregorian">${s.gregorian}</span></p>
          <p class="mm-prayer__hijri"><span data-prayer="hijri">${s.hijri}</span></p>
        </div>
        <div class="mm-next">
          <span class="mm-next__label">Next iqamah</span>
          <span class="mm-next__name"><span data-prayer="next-name">${s.next.name}</span> · <span data-prayer="next-at">${s.next.at}</span></span>
          <span class="mm-next__count">in <span data-prayer="countdown">${Math.max(1, Math.round(s.next.inMin))} min</span></span>
        </div>
      </div>
      <div class="mm-prayer__tablewrap">
        <table class="mm-table">
          <caption class="sl-sr-only">Prayer and iqamah times for ${s.gregorian} in Upper Darby, PA</caption>
          <thead>
            <tr><th scope="col">Prayer</th><th scope="col">Begins</th><th scope="col">Iqamah</th></tr>
          </thead>
          <tbody>
        ${rows}
          </tbody>
        </table>
      </div>
      <p class="mm-prayer__foot">${icon('mosque', { size: 18 })}<span>Jumu’ah — Bayan <strong><span data-live="jummah.bayan">${SITE.jummah.bayan}</span></strong> · Arabic Khutbah <strong><span data-live="jummah.khutbah">${SITE.jummah.khutbah}</span></strong></span></p>
    </section>`;
}

export function donateAmounts({ heading = false } = {}) {
  const amounts = [50, 100, 500, 1000, 5000];
  const esc = (u) => u.replaceAll('&', '&amp;');
  return `<div class="mm-amounts" role="group" aria-label="Donate with PayPal">
    ${heading ? '<p class="mm-amounts__title">Give with PayPal or any card</p>' : ''}
    <div class="mm-amounts__grid">
      <a class="mm-amount mm-amount--any" href="${esc(PAYPAL())}" target="_blank" rel="noopener"><span class="mm-amount__num">Donate via PayPal</span><span class="mm-amount__lbl">Any amount ${icon('arrowUpRight', { size: 15 })}</span></a>
      ${amounts
        .map(
          (a) =>
            `<a class="mm-amount" href="${esc(PAYPAL(a))}" target="_blank" rel="noopener"><span class="mm-amount__num">$${a}</span><span class="mm-amount__lbl">Donate ${icon('arrowUpRight', { size: 15 })}</span></a>`
        )
        .join('\n      ')}
      <a class="mm-amount mm-amount--other" href="${esc(PAYPAL())}" target="_blank" rel="noopener"><span class="mm-amount__num">Other</span><span class="mm-amount__lbl">Choose your amount ${icon('arrowUpRight', { size: 15 })}</span></a>
    </div>
    <p class="mm-amounts__note">PayPal, Visa, MasterCard, Discover and Amex accepted. You do not need a PayPal account to donate.</p>
  </div>`;
}

export function quoteBlock({ arabic = '', translation = '', cite = '', className = '' }) {
  return `<figure class="mm-quote ${className}">
    ${arabic ? `<p class="mm-ar mm-quote__ar" lang="ar" dir="rtl">${arabic}</p>` : ''}
    <blockquote><p>${translation}</p></blockquote>
    ${cite ? `<figcaption>${cite}</figcaption>` : ''}
  </figure>`;
}

export function faqList(items, { id = 'faq' } = {}) {
  return `<div class="sl-faq mm-faq" id="${id}">
    <div class="sl-faq__inner">
      ${items
        .map(
          (it) => `<details class="sl-details">
        <summary>${it.q}${icon('plus', { size: 20 })}</summary>
        <p>${it.a}</p>
      </details>`
        )
        .join('\n      ')}
    </div>
  </div>`;
}

export function infoRow(iconName, label, value) {
  return `<li class="mm-inforow">${icon(iconName, { size: 20 })}<div><span class="mm-inforow__label">${label}</span><span class="mm-inforow__value">${value}</span></div></li>`;
}

export function timeLabel(mins) {
  return formatTime(mins);
}
