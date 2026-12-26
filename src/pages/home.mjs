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
  ['fajr', 'Fajr', 'fajr.iqamah', '6:30 AM'],
  ['sunrise', 'Sunrise', 'sunrise.begins', '—'],
  ['dhuhr', 'Zuhr', 'dhuhr.iqamah', '1:00 PM'],
  ['asr', 'Asr', 'asr.iqamah', '3:30 PM'],
  ['maghrib', 'Maghrib', 'maghrib.iqamah', '4:47 PM'],
  ['isha', 'Isha', 'isha.iqamah', '7:30 PM'],
];

const hero = () => `<section class="nx-hero" aria-labelledby="hero-title" data-hero>
    <canvas class="nx-hero__stars" data-stars aria-hidden="true"></canvas>
    <div class="nx-hero__bg" aria-hidden="true" data-hero-bg>
      <span class="nx-hero__glow nx-hero__glow--gold"></span>
      <span class="nx-hero__glow nx-hero__glow--blue"></span>
      <svg class="nx-hero__archline" viewBox="0 0 600 800" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
        <path d="M300 20 C 420 150, 560 260, 560 460 L 560 780 L 40 780 L 40 460 C 40 260, 180 150, 300 20 Z"/>
        <path d="M300 96 C 390 196, 500 296, 500 470 L 500 722 L 100 722 L 100 470 C 100 296, 210 196, 300 96 Z" opacity=".55"/>
      </svg>
    </div>
    <div class="sl-container nx-hero__inner">
      <div class="nx-hero__copy" data-hero-copy>
        <p class="nx-eyebrow" data-hero-chip><span class="nx-dot" aria-hidden="true"></span> Upper Darby, Pennsylvania · Est. 1998</p>
        <h1 class="nx-hero__title" id="hero-title">
          <span class="nx-line"><span class="mm-line-in" data-hero-line>Masjid</span></span>
          <span class="nx-line"><span class="mm-line-in" data-hero-line>Al Madinah</span></span>
        </h1>
        <p class="nx-hero__sub" data-hero-second><span class="sl-spectrum">Upper Darby Islamic Center</span></p>
        <p class="nx-hero__ar mm-ar" lang="ar" dir="rtl" data-hero-salam>السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ</p>
        <p class="nx-hero__lead" data-hero-lead>A cooperative effort of the Muslim community in Upper Darby — five daily prayers, Jumu’ah, classes and outreach at ${SITE.address.street}, just west of Philadelphia.</p>
        <div class="nx-hero__cta" data-hero-cta>
          <a class="sl-btn sl-btn--primary sl-btn--lg" href="/prayer-times/" data-magnetic>Prayer times${icon('arrow', { size: 18 })}</a>
          <a class="sl-btn sl-btn--ghost sl-btn--lg" href="/donate/" data-magnetic>Donate${icon('heart', { size: 18 })}</a>
        </div>
        <ul class="nx-hero__facts" data-hero-note>
          <li><strong>1998</strong><span>Established</span></li>
          <li><strong>15,000</strong><span>Square feet</span></li>
          <li><strong>5</strong><span>Daily prayers</span></li>
          <li><strong>Jumu’ah</strong><span>Every Friday</span></li>
        </ul>
      </div>

      <div class="nx-hero__stack" data-hero-media>
        <figure class="nx-hero__arch" data-hero-arch>
          <img src="/assets/img/dawah-6.jpg" alt="Men seated in rows inside the prayer hall at Masjid Al Madinah" width="820" height="421" fetchpriority="high">
        </figure>
        <div class="nx-now" role="group" data-hero-strip data-prayer-widget aria-label="Next iqamah countdown">
        <div class="nx-now__top">
          <p class="nx-now__k"><span class="nx-dot" aria-hidden="true"></span> Next iqamah</p>
          <p class="nx-now__mosque">${icon('mosque', { size: 15 })}<span>Jumu’ah · Bayan <strong><span data-live="jummah.bayan">${SITE.jummah.bayan}</span></strong> · Khutbah <strong><span data-live="jummah.khutbah">${SITE.jummah.khutbah}</span></strong></span></p>
        </div>
        <div class="nx-now__main">
          <p class="nx-now__name" data-prayer="next-name">—</p>
          <p class="nx-now__at" data-prayer="next-at">—</p>
        </div>
        <p class="nx-now__clock" aria-hidden="true"><span data-hms="h">00</span><i>:</i><span data-hms="m">00</span><i>:</i><span data-hms="s">00</span></p>
        <div class="nx-now__bar" aria-hidden="true"><span data-prayer-progress></span></div>
        <p class="nx-now__until">until iqamah · <span data-prayer="when">today</span></p>
        <p class="nx-now__sub">Daily prayer times</p>
        <ol class="nx-times" aria-label="Daily prayer times">
          ${TIMES_STRIP.map(([key, label, cell, fallback]) => `<li data-prayer-chip="${key}"><span>${label}</span><b data-prayer-cell="${cell}">${fallback}</b></li>`).join('\n          ')}
        </ol>
          <a class="nx-now__link" href="/prayer-times/">Full timetable ${icon('arrow', { size: 14 })}</a>
        </div>
      </div>
    </div>
    <div class="sl-container nx-hero__foot">
      <span class="nx-hero__addr">${icon('pin', { size: 15 })} ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}</span>
      <a class="nx-scroll" href="#welcome" data-scroll-cue><span>Scroll</span><i aria-hidden="true"></i></a>
    </div>
  </section>`;

const marquee = () => {
  const row = MARQUEE.map((m) => `<span class="mm-marquee__item">${m}<span class="mm-marquee__dot" aria-hidden="true">✦</span></span>`).join('');
  return `<div class="mm-marquee" aria-hidden="true"><div class="mm-marquee__track">${row}${row}</div></div>`;
};

const welcome = () => `<section class="sl-section nx-welcome" id="welcome" aria-labelledby="welcome-title">
    <div class="sl-container">
      <div class="nx-welcome__grid">
        <div class="sl-rise">
          <p class="mm-eyebrow">Assalamu Alaikum</p>
          <h2 class="nx-h2" id="welcome-title" data-motion-text="words">A masjid at the heart of Upper Darby — since 1998</h2>
        </div>
        <div class="sl-rise">
          <p class="nx-welcome__lead">Masjid Al Madinah is a cooperative effort of the Muslim community in Upper Darby, Pennsylvania. Incorporated in 1999, the masjid serves the community with five daily prayers, Jumu’ah, classes for children and adults, and outreach — just west of Philadelphia.</p>
          <p style="margin-top:14px"><a class="mm-link" href="/about/">Read our story ${icon('arrow', { size: 16 })}</a></p>
        </div>
      </div>
      <ul class="nx-photo3">
        <li class="sl-rise"><figure><img src="/assets/img/school-qari.jpg" alt="A Qari reciting the Qur’an with students" loading="lazy" width="900" height="620"></figure></li>
        <li class="sl-rise"><figure><img src="/assets/img/dawah-1.jpg" alt="Guests at a Masjid Al Madinah open house" loading="lazy" width="820" height="364"></figure></li>
        <li class="sl-rise"><figure><img src="/assets/img/gallery-08.jpg" alt="Row of ornate Quran volumes on a shelf" loading="lazy" width="768" height="514"></figure></li>
        <li class="sl-rise"><figure><img src="/assets/img/school-salat.jpg" alt="Men standing in prayer at the masjid" loading="lazy" width="900" height="596"></figure></li>
      </ul>
      <ul class="nx-stats">
        <li class="sl-rise"><strong data-count="1998" data-count-from="1900" data-count-format="plain">1998</strong><span>Founded in Delaware County</span></li>
        <li class="sl-rise"><strong data-count="15000" data-count-from="0">15,000</strong><span>Square feet on 69th Street</span></li>
        <li class="sl-rise"><strong data-count="5" data-count-from="0">5</strong><span>Daily prayers, every day</span></li>
        <li class="sl-rise"><strong data-count="9" data-count-from="0">9</strong><span>Programs &amp; services</span></li>
      </ul>
    </div>
  </section>`;

const jummah = () => `<section class="nx-jummah" aria-labelledby="jummah-title">
    <div class="sl-container">
      <div class="nx-jummah__grid">
        <div class="sl-rise">
          <p class="mm-eyebrow">Jumu’ah &amp; visiting</p>
          <h2 class="nx-h2" id="jummah-title" data-motion-text="words">Friday at the masjid</h2>
          <p class="sl-muted" style="margin-top:12px">Everyone is welcome — the bayan is in English before the Arabic khutbah.</p>
        </div>
        <dl class="nx-jummah__times sl-rise">
          <div><dt>Bayan</dt><dd><span data-live="jummah.bayan">${SITE.jummah.bayan}</span></dd></div>
          <div><dt>Arabic Khutbah</dt><dd><span data-live="jummah.khutbah">${SITE.jummah.khutbah}</span></dd></div>
          <div><dt>Address</dt><dd>${SITE.address.street},<br>${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}</dd></div>
        </dl>
      </div>
    </div>
  </section>`;

const SERVICE_IMG = {
  'daily-prayers': '/assets/img/gallery-11.jpg',
  classes: '/assets/img/school-qari.jpg',
  marriage: '/assets/img/event-eid.jpg',
  'youth-family': '/assets/img/school-salat.jpg',
  funeral: '/assets/img/mosque-putrajaya.jpg',
  improvement: '/assets/img/gallery-09.jpg',
};

const MOSAIC = [
  { src: '/assets/img/gallery-01.jpg', alt: 'Islamic reminder graphic from the Masjid Al Madinah community' },
  { src: '/assets/img/dawah-3.jpg', alt: 'Guests at a Masjid Al Madinah dawah event' },
  { src: '/assets/img/gallery-02.jpg', alt: 'Ramadan reminder graphic from the masjid' },
  { src: '/assets/img/gallery-03.jpg', alt: 'Community reminder graphic from Masjid Al Madinah' },
  { src: '/assets/img/school-qari.jpg', alt: 'A Qari reciting the Qur’an with students' },
  { src: '/assets/img/gallery-04.jpg', alt: 'Islamic reminder graphic shared by the masjid' },
  { src: '/assets/img/dawah-4.jpg', alt: 'Community members at a masjid gathering' },
  { src: '/assets/img/gallery-05.jpg', alt: 'Masjid Al Madinah reminder graphic' },
  { src: '/assets/img/school-salat.jpg', alt: 'Men standing in prayer at the masjid' },
  { src: '/assets/img/gallery-06.jpg', alt: 'Islamic reminder graphic from the masjid community' },
  { src: '/assets/img/event-eid.jpg', alt: 'Eid celebration at Masjid Al Madinah' },
  { src: '/assets/img/gallery-07.jpg', alt: 'Masjid Al Madinah reminder graphic' },
  { src: '/assets/img/mosque-putrajaya.jpg', alt: 'Mosque dome reflected in water' },
  { src: '/assets/img/gallery-10.jpg', alt: 'Office desk with a black chair and framed Arabic calligraphy at the masjid' },
];

const mosaic = () => `<section class="sl-section nx-mosaic" id="gallery" aria-labelledby="gallery-title">
    <div class="sl-container">
      ${sectionHead({
        eyebrow: 'From our community',
        title: 'Life at Masjid Al Madinah',
        lead: 'Reminders, classes, Eid gatherings and quiet moments from the masjid — tap any photo to open it.',
        id: 'gallery-title',
      })}
      <div class="nx-mosaic__grid">
        ${MOSAIC.map(
          (m) => `<button class="nx-tile sl-rise" type="button" data-lightbox-src="${m.src}" data-lightbox-alt="${m.alt}" aria-label="Open photo: ${m.alt}">
          <img src="${m.src}" alt="${m.alt}" loading="lazy" decoding="async">
        </button>`
        ).join('\n        ')}
      </div>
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
          (sv, i) => `<li class="mm-row mm-row--img sl-rise">
          <span class="mm-row__num">${String(i + 1).padStart(2, '0')}</span>
          <span class="mm-row__thumb"><img src="${SERVICE_IMG[sv.id] || '/assets/img/gallery-11.jpg'}" alt="" loading="lazy" width="200" height="140"></span>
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
        <figure class="nx-qr">
          <img src="/assets/img/whatsapp.jpg" alt="QR code for the Masjid Al Madinah WhatsApp community group" width="471" height="626" loading="lazy">
          <figcaption><a href="${SITE.whatsapp}" target="_blank" rel="noopener">Scan or tap to join the WhatsApp group ${icon('arrowUpRight', { size: 14 })}</a></figcaption>
        </figure>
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
    body: [hero(), marquee(), give(), welcome(), jummah(), activities(), services(), film(), mosaic(), events(), quran(), visit()].join('\n'),
  };
}
