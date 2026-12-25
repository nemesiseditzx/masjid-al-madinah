import { SITE, ACTIVITIES, SERVICES, EVENTS, PLAYLISTS, QURAN_PLAYLIST_URL, GALLERY } from '../../data/content.mjs';
import { icon, btn, sectionHead } from '../ui.mjs';
import { prayerWidget, donateAmounts } from '../components.mjs';

const hero = () => `<section class="mm-hero" aria-labelledby="hero-title">
    <div class="sl-aura" aria-hidden="true"></div>
    <div class="sl-container mm-hero__grid">
      <div class="mm-hero__copy">
        <p class="mm-hero__salam"><span class="mm-ar" lang="ar" dir="rtl">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ</span><span class="mm-hero__salam-en">Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh</span></p>
        <p class="mm-eyebrow">Upper Darby, PA · Since 1998</p>
        <h1 class="sl-display mm-hero__title" id="hero-title">
          <span class="sl-line">Masjid Al Madinah</span>
          <span class="sl-spectrum mm-hero__second">Upper Darby Islamic Center</span>
        </h1>
        <p class="sl-lead mm-hero__lead">A cooperative effort of the Muslim community in Upper Darby — five daily prayers, Jumu’ah, classes and outreach at ${SITE.address.street}, just west of Philadelphia.</p>
        <div class="mm-hero__cta">
          <a class="sl-btn sl-btn--primary sl-btn--lg" href="/prayer-times/">Prayer times${icon('arrow', { size: 18 })}</a>
          <a class="sl-btn sl-btn--ghost sl-btn--lg" href="/contact/">Plan your visit</a>
        </div>
        <p class="mm-hero__note">${icon('clock', { size: 16 })}<span>Jumu’ah — Bayan ${SITE.jummah.bayan} · Arabic Khutbah ${SITE.jummah.khutbah}</span></p>
      </div>
      <div class="mm-hero__media">
        <figure class="mm-arch">
          <img src="/assets/img/gallery-12.jpg" alt="An open Quran resting on a wooden book stand over blue cloth inside the masjid" width="820" height="548" fetchpriority="high">
        </figure>
        <figure class="mm-arch mm-arch--small">
          <img src="/assets/img/gallery-08.jpg" alt="A row of ornate Quran volumes on a shelf" width="820" height="548" loading="lazy">
        </figure>
        <div class="mm-stamp" aria-hidden="true"><span>Est.</span><strong>1998</strong><span>inc. 1999</span></div>
      </div>
    </div>
  </section>`;

const prayerSection = () => `<section class="mm-prayer-section" aria-label="Prayer times">
    <div class="sl-container">
      ${prayerWidget({ variant: 'home' })}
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
      <ul class="sl-grid mm-acts">
        ${ACTIVITIES.map(
          (a) => `<li class="sl-rise"><div class="mm-act">
            <span class="mm-act__icon">${icon(a.icon, { size: 22 })}</span>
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
      <ul class="sl-grid mm-services">
        ${SERVICES.map(
          (s) => `<li class="sl-rise">
          <article class="sl-card mm-service">
            <div class="sl-card__body">
              <span class="mm-service__icon">${icon(s.icon, { size: 22 })}</span>
              <h3 class="sl-card__title"><a href="/services/#${s.id}">${s.title}</a></h3>
              <p class="sl-card__desc">${s.text}</p>
              <span class="sl-card__cta" aria-hidden="true">Learn more${icon('arrow', { size: 16 })}</span>
            </div>
          </article>
        </li>`
        ).join('\n        ')}
      </ul>
      <p class="mm-center mm-more">${btn('All services', '/services/', { variant: 'ghost', size: 'md', iconName: 'arrow' })}</p>
    </div>
  </section>`;

const give = () => `<section class="mm-give" aria-labelledby="give-title">
    <div class="sl-container mm-give__inner">
      <div class="mm-give__copy sl-rise">
        <p class="mm-eyebrow">Sadaqah &amp; zakat</p>
        <h2 class="sl-heading" id="give-title">Put your wealth to good use</h2>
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
          <h2 class="sl-heading" id="events-title">Gatherings at the masjid</h2>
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
          (p) => `<li class="sl-rise"><a class="mm-playlist" href="${QURAN_PLAYLIST_URL(p.id)}" target="_blank" rel="noopener">
          <span class="mm-playlist__icon">${icon('play', { size: 18 })}</span>
          <span class="mm-playlist__text"><span class="mm-playlist__lang">${p.lang}</span><span class="mm-playlist__label">${p.label}</span></span>
          ${icon('arrowUpRight', { size: 18 })}
        </a></li>`
        ).join('\n        ')}
      </ul>
    </div>
  </section>`;

const gallery = () => `<section class="sl-section" id="gallery" aria-labelledby="gallery-title">
    <div class="sl-container">
      <div class="mm-split-head">
        <div>
          <p class="mm-eyebrow">Photo gallery</p>
          <h2 class="sl-heading" id="gallery-title">Inside the masjid</h2>
          <p class="sl-muted">The prayer hall, the library, the wudu area and community rooms.</p>
        </div>
      </div>
      <ul class="mm-gallery">
        ${GALLERY.map(
          (g, i) => `<li class="sl-rise"><button class="mm-shot" type="button" data-lightbox-src="${g.src}" data-lightbox-alt="${g.alt}" aria-label="View larger: ${g.alt}">
          <img src="${g.src}" alt="${g.alt}" loading="lazy" decoding="async">
          <span class="mm-shot__zoom">${icon('plus', { size: 18 })}</span>
        </button></li>`
        ).join('\n        ')}
      </ul>
    </div>
  </section>`;

const visit = () => `<section class="sl-section mm-visit" id="visit" aria-labelledby="visit-title">
    <div class="sl-container mm-visit__grid">
      <div class="mm-visit__copy sl-rise">
        <p class="mm-eyebrow">Visit the masjid</p>
        <h2 class="sl-heading" id="visit-title">201 S 69th Street, Upper Darby</h2>
        <p class="sl-muted">Just west of Philadelphia, in Delaware County. The masjid is open every day for the five daily prayers and Jumu’ah.</p>
        <ul class="mm-infolist">
          <li class="mm-inforow">${icon('pin', { size: 20 })}<div><span class="mm-inforow__label">Address</span><span class="mm-inforow__value">${SITE.address.full}</span></div></li>
          <li class="mm-inforow">${icon('phone', { size: 20 })}<div><span class="mm-inforow__label">Phone</span><span class="mm-inforow__value"><a href="${SITE.phoneHref}">${SITE.phone}</a></span></div></li>
          <li class="mm-inforow">${icon('mail', { size: 20 })}<div><span class="mm-inforow__label">Email</span><span class="mm-inforow__value"><a href="mailto:${SITE.email}">${SITE.email}</a></span></div></li>
          <li class="mm-inforow">${icon('chat', { size: 20 })}<div><span class="mm-inforow__label">WhatsApp</span><span class="mm-inforow__value"><a href="${SITE.whatsapp}" target="_blank" rel="noopener">Join the community group</a></span></div></li>
        </ul>
        <div class="mm-hero__cta">
          <a class="sl-btn sl-btn--primary sl-btn--md" href="${SITE.mapLink}" target="_blank" rel="noopener">Get directions${icon('arrowUpRight', { size: 17 })}</a>
          <a class="sl-btn sl-btn--ghost sl-btn--md" href="/contact/">Contact page</a>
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
    body: [hero(), prayerSection(), activities(), services(), give(), events(), quran(), gallery(), visit()].join('\n'),
  };
}
