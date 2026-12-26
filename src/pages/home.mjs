import { SITE, ACTIVITIES, SERVICES, EVENTS, PLAYLISTS, QURAN_PLAYLIST_URL } from '../../data/content.mjs';
import { icon, btn, sectionHead } from '../ui.mjs';
import { donateAmounts } from '../components.mjs';

const MARQUEE = [
  '<span class="mm-ar" lang="ar" dir="rtl">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ</span>',
  'Come to prayer · Come to success',
  'Five daily prayers, every day',
  'Adult Qur’an class — Tuesdays & Thursdays after Isha',
  'Sunday School · After School Maktab · Adult Qur’an class',
  '201 S 69th Street, Upper Darby, PA 19082',
  'Est. 1998 · Incorporated 1999',
  'Dawah · Outreach · New Muslims',
];

const FILM = [
  { src: '/assets/img/gallery-12.jpg', alt: 'An open Quran resting on a wooden book stand over blue cloth', time: 'Before Fajr', cap: 'The Qur’an on the rehal' },
  { src: '/assets/img/gallery-09.jpg', alt: 'White tiled ablution room with a row of faucets and benches', time: 'Fajr', cap: 'Wudu in the ablution room' },
  { src: '/assets/img/dawah-6.jpg', alt: 'Men seated in a row inside the carpeted prayer hall', time: 'Zuhr', cap: 'Jama’ah in the prayer hall' },
  { src: '/assets/img/gallery-11.jpg', alt: 'Community room with chairs along the wall, carpet and a wall-mounted TV', time: 'Asr', cap: 'Classes and gatherings' },
  { src: '/assets/img/dawah-5.jpg', alt: 'A crowded community hall with people seated at tables', time: 'Maghrib', cap: 'Iftar with the community' },
  { src: '/assets/img/gallery-08.jpg', alt: 'Row of ornate Quran volumes on a shelf', time: 'Isha', cap: 'The masjid library' },
  { src: '/assets/img/dawah-2.jpg', alt: 'Buffet table with fruit platters and pastries at a community gathering', time: 'Community', cap: 'Hospitality at the masjid' },
  { src: '/assets/img/school-quran.jpg', alt: 'An open Quran illuminated by a glowing lantern', time: 'Ramadan', cap: 'Nights of the Qur’an' },
];

const TIMES_STRIP = [
  ['fajr', 'Fajr', 'fajr.iqamah', SITE.prayerIqamah?.fajr || '6:30 AM'],
  ['sunrise', 'Sunrise', 'sunrise.begins', '—'],
  ['dhuhr', 'Zuhr', 'dhuhr.iqamah', SITE.prayerIqamah?.dhuhr || '1:00 PM'],
  ['asr', 'Asr', 'asr.iqamah', SITE.prayerIqamah?.asr || '3:30 PM'],
  ['maghrib', 'Maghrib', 'maghrib.iqamah', SITE.prayerIqamah?.maghrib || '4:47 PM'],
  ['isha', 'Isha', 'isha.iqamah', SITE.prayerIqamah?.isha || '7:30 PM'],
];

const hero = () => `<section class="mm-hero mm-hero--v4" aria-labelledby="hero-title" data-hero>
    <div class="mm-hero__bg" aria-hidden="true" data-hero-bg>
      <span class="mm-blob mm-blob--1"></span>
      <span class="mm-blob mm-blob--2"></span>
      <span class="mm-hero__pattern"></span>
      <svg class="mm-hero__star" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1">
        <path d="M100 4 124 48 172 28 152 76 196 100 152 124 172 172 124 152 100 196 76 152 28 172 48 124 4 100 48 76 28 28 76 48Z"/>
        <rect x="52" y="52" width="96" height="96" transform="rotate(45 100 100)"/>
        <circle cx="100" cy="100" r="46"/>
      </svg>
    </div>
    <div class="sl-container">
      <div class="mm-hero__grid">
        <div class="mm-hero__copy" data-hero-copy>
          <p class="mm-hero__chip" data-hero-chip><span class="mm-pulse" aria-hidden="true"></span> Upper Darby, Pennsylvania</p>
          <h1 class="sl-display mm-hero__title" id="hero-title">
            <span class="sl-line mm-hero__line" data-hero-line><span class="mm-line-in">Masjid Al Madinah</span></span>
            <span class="sl-spectrum mm-hero__second" data-hero-second>Upper Darby Islamic Center</span>
          </h1>
          <p class="mm-hero__salam" data-hero-salam><span class="mm-ar" lang="ar" dir="rtl">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ</span></p>
          <p class="sl-lead mm-hero__lead" data-hero-lead>A cooperative effort of the Muslim community in Upper Darby — five daily prayers, Jumu’ah, classes and outreach at ${SITE.address.street}, just west of Philadelphia.</p>
          <div class="mm-hero__cta" data-hero-cta>
            <a class="sl-btn sl-btn--primary sl-btn--lg" href="/prayer-times/" data-magnetic>Prayer times${icon('arrow', { size: 18 })}</a>
            <a class="sl-btn sl-btn--ghost sl-btn--lg" href="/contact/" data-magnetic>Plan your visit</a>
          </div>
          <ul class="mm-hero__facts" data-hero-note>
            <li>Est. 1998</li>
            <li>15,000 sq ft</li>
            <li>Five daily prayers</li>
            <li>Jumu’ah every Friday</li>
          </ul>
        </div>
        <div class="mm-hero__media" data-hero-media>
          <span class="mm-hero__glow" aria-hidden="true"></span>
          <span class="mm-hero__ring" aria-hidden="true" data-hero-ring></span>
          <figure class="mm-arch mm-arch--frame" data-hero-arch>
            <img src="/assets/img/gallery-12.jpg" alt="An open Quran resting on a wooden book stand over blue cloth inside the masjid" width="820" height="548" fetchpriority="high">
          </figure>
          <div class="mm-stamp" data-hero-float aria-hidden="true"><span>Est.</span><strong>1998</strong><span>Upper Darby</span></div>
        </div>
      </div>

      <div class="hr-strip" data-prayer-widget data-hero-strip aria-label="Next iqamah countdown">
        <div class="hr-strip__live">
          <span class="hr-strip__pulse" aria-hidden="true"></span>
          <div class="hr-strip__next">
            <span class="hr-strip__k">Next iqamah</span>
            <span class="hr-strip__v"><span data-prayer="next-name">—</span><em data-prayer="next-at">—</em></span>
          </div>
          <div class="hr-strip__clock">
            <span class="hr-strip__digits" aria-hidden="true"><span data-hms="h">00</span><i>:</i><span data-hms="m">00</span><i>:</i><span data-hms="s">00</span></span>
            <span class="hr-strip__until">until iqamah</span>
          </div>
        </div>
        <ol class="hr-strip__times" aria-label="Today’s iqamah times">
          ${TIMES_STRIP.map(
            ([key, label, cell, fallback]) => `<li data-prayer-chip="${key}"><span>${label}</span><b data-prayer-cell="${cell}">${fallback}</b></li>`
          ).join('\n          ')}
        </ol>
        <a class="hr-strip__all" href="/prayer-times/">Full timetable ${icon('arrow', { size: 14 })}</a>
      </div>
      <p class="hr-strip__foot">${icon('mosque', { size: 16 })}<span>Jumu’ah — Bayan <strong><span data-live="jummah.bayan">${SITE.jummah.bayan}</span></strong> · Arabic Khutbah <strong><span data-live="jummah.khutbah">${SITE.jummah.khutbah}</span></strong> · ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}</span></p>
    </div>
    <a class="mm-scroll-cue" href="#activities" data-scroll-cue><span class="mm-scroll-cue__line" aria-hidden="true"></span><span>Scroll</span></a>
  </section>`;

const marquee = () => {
  const row = MARQUEE.map((m) => `<span class="mm-marquee__item">${m}<span class="mm-marquee__dot" aria-hidden="true">✦</span></span>`).join('');
  return `<div class="mm-marquee" aria-hidden="true"><div class="mm-marquee__track">${row}${row}</div></div>`;
};

const stats = () => `<section class="mm-stats-band" aria-label="The masjid in numbers">
    <div class="sl-container mm-stats-band__grid">
      <div class="mm-statv" data-reveal><strong data-count="1998" data-count-from="1900" data-count-format="plain">1998</strong><span>Founded in Delaware County</span></div>
      <div class="mm-statv" data-reveal data-reveal-delay="0.06"><strong data-count="15000" data-count-from="0">15,000</strong><span>Square feet at 201 S 69th Street</span></div>
      <div class="mm-statv" data-reveal data-reveal-delay="0.12"><strong data-count="5" data-count-from="0">5</strong><span>Daily prayers, every day</span></div>
      <div class="mm-statv" data-reveal data-reveal-delay="0.18"><strong data-count="9" data-count-from="0">9</strong><span>Programs &amp; services</span></div>
    </div>
  </section>`;

const activities = () => `<section class="sl-section" id="activities" aria-labelledby="activities-title">
    <div class="sl-container">
      ${sectionHead({
        eyebrow: 'Masjid activities',
        title: 'The masjid, every day of the week',
        lead: 'Nine regular programs and services, from the five daily prayers to interfaith events and dawah.',
        id: 'activities-title',
      })}
      <ul class="mm-acts mm-acts--plain">
        ${ACTIVITIES.map(
          (a) => `<li class="sl-rise"><div class="mm-act">
            <span class="mm-act__icon">${icon(a.icon, { size: 20 })}</span>
            <h3 class="mm-act__title">${a.title}</h3>
            <p class="mm-act__text">${a.text}</p>
          </div></li>`
        ).join('\n        ')}
      </ul>
    </div>
  </section>`;

const services = () => `<section class="sl-section mm-band" id="services" aria-labelledby="services-title">
    <div class="sl-container">
      ${sectionHead({
        eyebrow: 'Our services',
        title: 'More than a prayer hall',
        lead: 'Marriage and funeral services, classes for children and adults, family support and the ongoing building improvement project.',
        id: 'services-title',
      })}
      <ol class="mm-rows">
        ${SERVICES.map(
          (sv, i) => `<li class="mm-row sl-rise">
          <span class="mm-row__num">${String(i + 1).padStart(2, '0')}</span>
          <h3 class="mm-row__title"><a href="/services/#${sv.id}">${sv.title}</a></h3>
          <p class="mm-row__text">${sv.text}</p>
          <span class="mm-row__arrow" aria-hidden="true">${icon('arrowUpRight', { size: 22 })}</span>
        </li>`
        ).join('\n        ')}
      </ol>
      <p class="mm-center mm-more">${btn('All services', '/services/', { variant: 'ghost', size: 'md', iconName: 'arrow' })}</p>
    </div>
  </section>`;

const film = () => `<section class="mm-film" data-hscroll aria-labelledby="film-title">
    <div class="mm-film__pin">
      <div class="sl-container mm-film__head">
        <p class="mm-eyebrow">Photo film</p>
        <h2 class="sl-heading" id="film-title" data-motion-text="words">A day at the masjid</h2>
        <p class="sl-muted">From Fajr to Isha — scroll sideways through the day. Tap any frame to open it larger.</p>
      </div>
      <div class="mm-film__track" data-hscroll-track>
        ${FILM.map(
          (f, i) => `<figure class="mm-film__frame">
          <button class="mm-shot" type="button" data-lightbox-src="${f.src}" data-lightbox-alt="${f.alt}" aria-label="View larger: ${f.alt}">
            <img src="${f.src}" alt="${f.alt}" loading="lazy" decoding="async">
            <span class="mm-shot__zoom">${icon('plus', { size: 18 })}</span>
          </button>
          <figcaption><span>${String(i + 1).padStart(2, '0')} · ${f.time}</span><span>${f.cap}</span></figcaption>
        </figure>`
        ).join('\n        ')}
      </div>
    </div>
  </section>`;

const give = () => `<section class="mm-give" aria-labelledby="give-title">
    <div class="sl-container mm-give__inner">
      <div class="mm-give__copy sl-rise">
        <p class="mm-eyebrow">Sadaqah &amp; zakat</p>
        <h2 class="sl-heading" id="give-title" data-motion-text="words">Put your wealth to good use</h2>
        <blockquote class="mm-give__quote">
          <p>“The example of those who spend their wealth in the way of Allah is like a seed of grain which grows seven spikes; in each spike is a hundred grains. And Allah multiplies His reward for whom He wills.”</p>
          <cite>Quran 2:261</cite>
        </blockquote>
        <a class="sl-btn sl-btn--ghost sl-btn--md" href="/donate/">How to donate</a>
      </div>
      <div class="mm-give__panel sl-rise">
        ${donateAmounts()}
        <p class="mm-give__alt"><strong>Check or money order:</strong> Masjid Al-Madinah, ${SITE.address.full} · <span class="mm-nowrap">${SITE.phone}</span></p>
      </div>
    </div>
  </section>`;

const events = () => `<section class="sl-section" id="events" aria-labelledby="events-title">
    <div class="sl-container">
      <div class="mm-split-head">
        <div>
          <p class="mm-eyebrow">Events</p>
          <h2 class="sl-heading" id="events-title" data-motion-text="words">Gatherings at the masjid</h2>
          <p class="sl-muted">Recent gatherings — lectures, qirat nights, iftars and community evenings at the masjid.</p>
        </div>
        ${btn('All events', '/events/', { variant: 'ghost', size: 'sm', iconName: 'arrow' })}
      </div>
      <ol class="mm-eventlist">
        ${EVENTS.slice(0, 4)
          .map(
            (e) => `<li class="mm-event sl-rise">
          <span class="mm-event__date">${e.date}</span>
          <span class="mm-event__title">${e.title}</span>
          <span class="mm-badge-tag">${e.tag}</span>
        </li>`
          )
          .join('\n        ')}
      </ol>
    </div>
  </section>`;

const quran = () => `<section class="sl-section mm-band" id="quran" aria-labelledby="quran-title">
    <div class="sl-container">
      ${sectionHead({
        eyebrow: 'Qur’an',
        title: 'Listen in your language',
        lead: 'Five playlists of Qur’an recitation and translation, from the masjid’s YouTube channel.',
        id: 'quran-title',
      })}
      <ul class="mm-playlists">
        ${PLAYLISTS.map(
          (p) => `<li class="sl-rise"><a class="mm-playlist" href="${QURAN_PLAYLIST_URL(p.id)}" target="_blank" rel="noopener" data-magnetic="0.08">
          <span class="mm-playlist__icon">${icon('play', { size: 18 })}</span>
          <span class="mm-playlist__text"><span class="mm-playlist__lang">${p.lang}</span><span class="mm-playlist__label">${p.label}</span></span>
          ${icon('arrowUpRight', { size: 18 })}
        </a></li>`
        ).join('\n        ')}
      </ul>
    </div>
  </section>`;

const visit = () => `<section class="sl-section mm-visit" id="visit" aria-labelledby="visit-title">
    <div class="sl-container mm-visit__grid">
      <div class="mm-visit__copy sl-rise">
        <p class="mm-eyebrow">Visit the masjid</p>
        <h2 class="sl-heading" id="visit-title" data-motion-text="words">201 S 69th Street, Upper Darby</h2>
        <p class="sl-muted">Just west of Philadelphia, in Delaware County. The masjid is open every day for the five daily prayers and Jumu’ah.</p>
        <ul class="mm-infolist">
          <li class="mm-inforow">${icon('pin', { size: 20 })}<div><span class="mm-inforow__label">Address</span><span class="mm-inforow__value">${SITE.address.full}</span></div></li>
          <li class="mm-inforow">${icon('phone', { size: 20 })}<div><span class="mm-inforow__label">Phone</span><span class="mm-inforow__value"><a href="${SITE.phoneHref}">${SITE.phone}</a></span></div></li>
          <li class="mm-inforow">${icon('mail', { size: 20 })}<div><span class="mm-inforow__label">Email</span><span class="mm-inforow__value"><a href="mailto:${SITE.email}">${SITE.email}</a></span></div></li>
          <li class="mm-inforow">${icon('chat', { size: 20 })}<div><span class="mm-inforow__label">WhatsApp</span><span class="mm-inforow__value"><a href="${SITE.whatsapp}" target="_blank" rel="noopener">Join the community group</a></span></div></li>
        </ul>
        <div class="mm-hero__cta">
          <a class="sl-btn sl-btn--primary sl-btn--md" href="${SITE.mapLink}" target="_blank" rel="noopener" data-magnetic>Get directions${icon('arrowUpRight', { size: 17 })}</a>
          <a class="sl-btn sl-btn--ghost sl-btn--md" href="/contact/" data-magnetic>Contact page</a>
        </div>
      </div>
      <div class="mm-visit__map sl-rise">
        <iframe title="Map showing Masjid Al Madinah at 201 S 69th Street, Upper Darby, PA" src="${SITE.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
    </div>
  </section>`;

export default function home() {
  return {
    route: '/',
    title: `${SITE.name} — ${SITE.sub} in Upper Darby, PA`,
    description: SITE.description,
    isHome: true,
    ogImage: '/assets/img/gallery-08.jpg',
    body: [hero(), marquee(), stats(), activities(), services(), film(), give(), events(), quran(), visit()].join('\n'),
  };
}
