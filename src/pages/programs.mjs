import { SITE, DAWAH, NEW_MUSLIMS, SHARE, EMBASSY, VOTE, ARCHIVES, PLAYLISTS, QURAN_PLAYLIST_URL } from '../../data/content.mjs';
import { icon, pageHero, sectionHead, btn } from '../ui.mjs';
import { faqList } from '../components.mjs';

/* ------------------------------------------------------------------ */
/* Programs hub                                                        */
/* ------------------------------------------------------------------ */

export function programsHub() {
  const cards = [
    { href: '/dawah/', icon: 'globe', title: 'Dawah & outreach', text: 'Mosque open houses, interfaith events, college and high-school outreach, mosque tours, and videos on Islam.', meta: 'Program' },
    { href: '/new-muslims/', icon: 'heart', title: 'New Muslims', text: 'Free resources from WhyIslam and Embrace Reverts, a local organizer, and conversion and marriage certificate downloads.', meta: 'Support' },
    { href: '/share-with-ummah/', icon: 'gift', title: 'Share with Ummah', text: 'Certificates, dawah pamphlets, prayer guides and a Google Drive of documents freely available for the ummah.', meta: 'Documents' },
    { href: '/education/', icon: 'school', title: 'Education', text: 'Sunday School, After School Maktab, online Qur’an classes for adults, and weekly tafsir, fiqh and seerah classes.', meta: 'Classes' },
    { href: '/ramadan/', icon: 'moon', title: 'Ramadan', text: 'Ramadan calendar, fidya and kaffara guidance, charities, and the archived iftar and sahoor provider table.', meta: 'Season' },
    { href: '/community/', icon: 'users', title: 'Community', text: 'Youth program, Bangladesh embassy visit forms, voter registration and community archives.', meta: 'Local' },
  ];

  const body = `
    ${pageHero({
      eyebrow: 'Programs',
      title: 'Programs and community life',
      arabic: 'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ',
      lead: 'The masjid runs year-round programs for the whole community — dawah and outreach, new Muslim support, documents shared with the ummah, education and Ramadan.',
    })}
    <section class="sl-section" aria-labelledby="programs-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Explore', title: 'Six programs', lead: 'Pick a program to see what the masjid offers and how to take part.', id: 'programs-title' })}
        <ul class="sl-grid mm-programgrid">
          ${cards
            .map(
              (c) => `<li class="sl-rise"><article class="sl-card mm-service">
            <div class="sl-card__body">
              <span class="mm-service__icon">${icon(c.icon, { size: 22 })}</span>
              <div class="sl-card__meta"><span class="sl-badge">${c.meta}</span></div>
              <h3 class="sl-card__title"><a href="${c.href}">${c.title}</a></h3>
              <p class="sl-card__desc">${c.text}</p>
              <span class="sl-card__cta" aria-hidden="true">Open${icon('arrow', { size: 16 })}</span>
            </div>
          </article></li>`
            )
            .join('\n          ')}
        </ul>
      </div>
    </section>`;

  return {
    route: '/programs/',
    title: 'Programs',
    description: 'Programs at Masjid Al Madinah — dawah and outreach, new Muslim support, documents shared with the ummah, education, Ramadan and community programs.',
    body,
  };
}

/* ------------------------------------------------------------------ */
/* Dawah & outreach                                                    */
/* ------------------------------------------------------------------ */

export function dawah() {
  const photos = [1, 2, 3, 4, 5, 6].map((n) => ({
    src: `/assets/img/dawah-${n}.jpg`,
    alt: [
      'Group of men and boys posing in front of a banner at a masjid event',
      'Buffet table with fruit platters and pastries at a community gathering',
      'Two men speaking to a seated audience in the community room',
      'Three smiling young men standing together outdoors',
      'Crowded community hall with people seated at tables',
      'Men seated in a row inside the carpeted prayer hall',
    ][n - 1],
  }));

  const body = `
    ${pageHero({
      eyebrow: 'Dawah & outreach',
      title: 'Dawah and Outreach Program',
      arabic: 'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ',
      lead: 'The Dawah team promotes a better understanding of the Islamic faith across Upper Darby and Delaware County — through open houses, interfaith events, school and college outreach, and mosque tours.',
      meta: 'Contact the Dawah team: info@udicpa.org · 484-557-1456',
    })}

    <section class="sl-section" aria-labelledby="purpose-title">
      <div class="sl-container">
        <div class="mm-two mm-two--wide">
          <div class="sl-rise">
            <p class="mm-eyebrow">Purposes of UDIC’s Dawah team</p>
            <h2 class="sl-heading" id="purpose-title">Five commitments</h2>
            <ul class="mm-checks">
              ${DAWAH.purposes.map((p) => `<li>${icon('check', { size: 18 })}<span>${p}</span></li>`).join('\n              ')}
            </ul>
          </div>
          <div class="sl-rise">
            <div class="mm-panel">
              <h3 class="mm-heading-xs">${icon('star', { size: 18 })} Current and active projects</h3>
              <ul class="mm-checks mm-checks--tight">
                ${DAWAH.projects.map((p) => `<li>${icon('arrow', { size: 16 })}<span>${p}</span></li>`).join('\n                ')}
              </ul>
              <p class="sl-muted">${DAWAH.tourText}</p>
              <div class="mm-cta-row">
                ${btn('Email the Dawah team', 'mailto:' + SITE.dawahEmail, { variant: 'primary', size: 'sm', iconName: 'mail' })}
                ${btn(SITE.dawahPhone, SITE.dawahPhoneHref, { variant: 'ghost', size: 'sm', iconName: 'phone' })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="dawah-videos-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Videos on Islam and Muslims', title: 'Watch, listen and share', lead: 'Playlists from the masjid’s YouTube channel, plus a list of recommended talks for anyone new to Islam.', id: 'dawah-videos-title' })}
        <ul class="mm-playlists mm-playlists--3">
          ${DAWAH.playlists
            .map(
              (p) => `<li class="sl-rise"><a class="mm-playlist" href="${QURAN_PLAYLIST_URL(p.id)}" target="_blank" rel="noopener">
            <span class="mm-playlist__icon">${icon('play', { size: 18 })}</span>
            <span class="mm-playlist__text"><span class="mm-playlist__label">${p.label}</span><span class="mm-playlist__lang">YouTube playlist</span></span>
            ${icon('arrowUpRight', { size: 18 })}
          </a></li>`
            )
            .join('\n          ')}
        </ul>
        <div class="mm-videolist sl-rise">
          <h3 class="mm-heading-xs">${icon('bookOpen', { size: 18 })} Recommended videos</h3>
          <ol class="mm-numbers">
            ${DAWAH.videos.map((v) => `<li>${v}</li>`).join('\n            ')}
          </ol>
          <p class="sl-muted">${DAWAH.smsNote}</p>
        </div>
      </div>
    </section>

    <section class="sl-section" aria-labelledby="dawah-photos-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Outreach in pictures', title: 'Open houses, iftars and tours', id: 'dawah-photos-title' })}
        <ul class="mm-photorow">
          ${photos.map((p) => `<li class="sl-rise"><img src="${p.src}" alt="${p.alt}" loading="lazy"></li>`).join('\n          ')}
        </ul>
        <div class="mm-two mm-more">
          <a class="mm-linkcard" href="/new-muslims/">${icon('heart', { size: 22 })}<span><strong>New Muslim resources</strong><span>Free resources, local support and certificates.</span></span>${icon('arrow', { size: 18 })}</a>
          <a class="mm-linkcard" href="/share-with-ummah/">${icon('gift', { size: 22 })}<span><strong>Documents shared with the ummah</strong><span>Pamphlets, prayer guides and the Google Drive folder.</span></span>${icon('arrow', { size: 18 })}</a>
        </div>
      </div>
    </section>`;

  return {
    route: '/dawah/',
    title: 'Dawah & outreach',
    description: 'The Dawah and Outreach Program at Masjid Al Madinah — mosque open houses, interfaith events, school and college outreach, mosque tours, and videos on Islam.',
    body,
  };
}

/* ------------------------------------------------------------------ */
/* New Muslims                                                         */
/* ------------------------------------------------------------------ */

export function newMuslims() {
  const cert = (c) => `<article class="mm-cert sl-rise">
      <figure class="mm-cert__preview">
        <img src="${c.preview}" alt="${c.previewAlt}" loading="lazy">
      </figure>
      <div class="mm-cert__body">
        <h3 class="mm-heading-sm">${c.title}</h3>
        <p class="sl-muted">${c.text}</p>
        ${btn('Download the PDF', c.pdf, { variant: 'primary', size: 'md', iconName: 'download', external: true })}
      </div>
    </article>`;

  const body = `
    ${pageHero({
      eyebrow: 'New Muslims',
      title: 'New Muslim’s guide and support page',
      arabic: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ',
      lead: 'If you have recently accepted Islam — or are just learning about it — these free resources, local organizers and certificate downloads are for you.',
    })}

    <section class="sl-section" aria-labelledby="support-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Support', title: 'Connect with people who can help', id: 'support-title' })}
        <ul class="sl-grid mm-threeup">
          <li class="sl-rise"><article class="mm-panel mm-panel--link">
            <span class="mm-service__icon">${icon('book', { size: 22 })}</span>
            <h3 class="mm-heading-sm">WhyIslam.org</h3>
            <p class="sl-muted">Register with WhyIslam.org and get free material.</p>
            <a class="sl-btn sl-btn--ghost sl-btn--sm" href="${NEW_MUSLIMS.whyIslam}" target="_blank" rel="noopener">Visit whyislam.org${icon('arrowUpRight', { size: 16 })}</a>
          </article></li>
          <li class="sl-rise"><article class="mm-panel mm-panel--link">
            <span class="mm-service__icon">${icon('users', { size: 22 })}</span>
            <h3 class="mm-heading-sm">Embrace Reverts</h3>
            <p class="sl-muted">Join embracereverts.org and get connected with local revert / new Muslim support.</p>
            <a class="sl-btn sl-btn--ghost sl-btn--sm" href="${NEW_MUSLIMS.embrace}" target="_blank" rel="noopener">Visit embracereverts.org${icon('arrowUpRight', { size: 16 })}</a>
          </article></li>
          <li class="sl-rise"><article class="mm-panel mm-panel--link">
            <span class="mm-service__icon">${icon('phone', { size: 22 })}</span>
            <h3 class="mm-heading-sm">Local organizer</h3>
            <p class="sl-muted">${NEW_MUSLIMS.organizer.name} — ${NEW_MUSLIMS.organizer.role}. Connect with Brother Daniel Rebholz or Sister Jacquelyn Crutchley.</p>
            <p class="mm-contactline"><a class="mm-link" href="tel:+16108232721">${NEW_MUSLIMS.organizer.phone}</a> · <a class="mm-link" href="mailto:${NEW_MUSLIMS.organizer.email}">${NEW_MUSLIMS.organizer.email}</a></p>
            <a class="sl-btn sl-btn--ghost sl-btn--sm" href="${NEW_MUSLIMS.embraceFacebook}" target="_blank" rel="noopener">Embrace on Facebook${icon('arrowUpRight', { size: 16 })}</a>
          </article></li>
        </ul>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="cert-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Certificates', title: 'Certificates for the local Imam', lead: 'Download, print and bring the certificate to the masjid to be filled out and signed.', id: 'cert-title' })}
        <div class="mm-certs">
          ${NEW_MUSLIMS.certificates.map(cert).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="sl-section" aria-labelledby="more-nm-title">
      <div class="sl-container">
        <div class="mm-two mm-more">
          <a class="mm-linkcard" href="/dawah/">${icon('play', { size: 22 })}<span><strong>Videos on Islam</strong><span>Playlists and talks recommended by the Dawah team.</span></span>${icon('arrow', { size: 18 })}</a>
          <a class="mm-linkcard" href="/share-with-ummah/">${icon('gift', { size: 22 })}<span><strong>Documents shared with the ummah</strong><span>More pamphlets, guides and the Google Drive folder.</span></span>${icon('arrow', { size: 18 })}</a>
        </div>
      </div>
    </section>`;

  return {
    route: '/new-muslims/',
    title: 'New Muslims',
    description: 'New Muslim guide and support — free resources from WhyIslam and Embrace Reverts, a local organizer, and download-and-print conversion and marriage certificates.',
    body,
  };
}

/* ------------------------------------------------------------------ */
/* Share with Ummah                                                    */
/* ------------------------------------------------------------------ */

export function shareWithUmmah() {
  const previews = {
    'Convert / Revert Certificate': '/assets/img/cert-conversion.jpg',
    'Islamic Marriage Certificate': '/assets/img/cert-marriage.jpg',
    'Intro to Islam Pamphlet (Dawah)': '/assets/img/doc-pamphlet.jpg',
    'Salat in English (Dawah)': '/assets/img/doc-salat.jpg',
  };
  const body = `
    ${pageHero({
      eyebrow: 'Share with Ummah',
      title: 'Documents and images shared with the ummah',
      arabic: 'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ',
      lead: 'Certificates, dawah pamphlets, prayer guides and a Google Drive folder of documents — freely available to download and print.',
    })}

    <section class="sl-section" aria-labelledby="docs-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Downloads', title: 'Documents & templates', id: 'docs-title' })}
        <ul class="sl-grid mm-docgrid">
          ${SHARE.docs
            .map((d) => {
              const img = previews[d.title];
              const ext = d.external ? ' target="_blank" rel="noopener"' : '';
              return `<li class="sl-rise"><a class="mm-doc" href="${d.href}"${ext}>
              ${img ? `<span class="mm-doc__thumb"><img src="${img}" alt="" loading="lazy"></span>` : `<span class="mm-doc__thumb mm-doc__thumb--icon">${icon('gift', { size: 28 })}</span>`}
              <span class="mm-doc__body"><strong>${d.title}</strong><span>${d.meta}</span></span>
              <span class="mm-doc__arrow">${icon('arrowUpRight', { size: 18 })}</span>
            </a></li>`;
            })
            .join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="drive-title">
      <div class="sl-container">
        <div class="mm-panel mm-panel--drive sl-rise">
          <div>
            <p class="mm-eyebrow">Google Drive</p>
            <h2 class="mm-heading-sm" id="drive-title">Documents freely available for the ummah</h2>
            <p class="sl-muted">A shared Google Drive folder with dawah materials, forms and templates. The masjid also keeps a secured-documents area on its main site.</p>
          </div>
          <div class="mm-cta-row">
            ${btn('Open the Google Drive folder', SHARE.drive, { variant: 'primary', size: 'md', iconName: 'arrowUpRight', external: true })}
            ${btn('Secured documents', SHARE.secured, { variant: 'ghost', size: 'md', iconName: 'arrowUpRight', external: true })}
          </div>
        </div>
      </div>
    </section>

    <section class="sl-section" aria-label="Related pages">
      <div class="sl-container">
        <div class="mm-two mm-more">
          <a class="mm-linkcard" href="/new-muslims/">${icon('heart', { size: 22 })}<span><strong>New Muslims</strong><span>Support, resources and certificates.</span></span>${icon('arrow', { size: 18 })}</a>
          <a class="mm-linkcard" href="/dawah/">${icon('globe', { size: 22 })}<span><strong>Dawah &amp; outreach</strong><span>Open houses, tours and videos on Islam.</span></span>${icon('arrow', { size: 18 })}</a>
        </div>
      </div>
    </section>`;

  return {
    route: '/share-with-ummah/',
    title: 'Share with Ummah',
    description: 'Documents and images shared with the ummah — revert and marriage certificates, Ramadan calendar template, Intro to Islam pamphlet, Salat in English and dawah materials.',
    body,
  };
}

/* ------------------------------------------------------------------ */
/* Community: youth, embassy, vote, archives                           */
/* ------------------------------------------------------------------ */

export function community() {
  const body = `
    ${pageHero({
      eyebrow: 'Community',
      title: 'Youth, embassy visits and voter registration',
      lead: 'Local information for families in Upper Darby — the youth program, Bangladesh embassy forms before you travel, voter registration links and the community archive.',
    })}

    <section class="sl-section" aria-labelledby="youth-title">
      <div class="sl-container">
        <div class="mm-two mm-two--wide">
          <div class="sl-rise">
            <p class="mm-eyebrow">Youth program</p>
            <h2 class="sl-heading" id="youth-title">A program for the next generation</h2>
            <p class="sl-muted">The masjid’s youth program is marked <span class="sl-badge">New</span> and is built around five areas:</p>
            <ul class="mm-chips mm-chips--lg">
              <li>School</li><li>Career</li><li>Family</li><li>Society</li><li>Faith</li>
            </ul>
            <p class="sl-muted">Look for announcements at the masjid and on the <a class="mm-link" href="${SITE.facebook}" target="_blank" rel="noopener">masjid’s Facebook page</a>.</p>
          </div>
          <figure class="mm-figure mm-figure--flyer sl-rise">
            <img src="/assets/img/hero-seerah.jpg" alt="Seerah classes flyer — the life of Prophet Muhammad, peace be upon him, every Saturday after Maghrib with Mufti Raihan" loading="lazy">
            <figcaption>Seerah classes — every Saturday after Maghrib.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="embassy-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Bangladesh embassy visit', title: 'Download and print popular forms before you visit', lead: 'Forms linked from the masjid’s embassy-visit page, ready to print before travelling to the embassy.', id: 'embassy-title' })}
        <div class="mm-two">
          <figure class="mm-figure sl-rise">
            <img src="${EMBASSY.slide}" alt="${EMBASSY.slideAlt}" loading="lazy">
          </figure>
          <div class="sl-rise">
            <ul class="mm-doclist">
              ${EMBASSY.forms
                .map(
                  (f, i) => `<li><a href="${f.href}" target="_blank" rel="noopener"><span class="mm-doclist__num">${String(i + 1).padStart(2, '0')}</span><span class="mm-doclist__title">${f.title}</span>${icon('download', { size: 18 })}</a></li>`
                )
                .join('\n              ')}
            </ul>
            <p class="mm-more">${btn('Bangladesh Embassy forms page', EMBASSY.website, { variant: 'ghost', size: 'sm', iconName: 'arrowUpRight', external: true })}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="sl-section" aria-labelledby="vote-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Voter registration', title: 'Register, verify and get reminders', lead: 'Disclaimer: the links below go directly to the official vote.org website.', id: 'vote-title' })}
        <ul class="sl-grid mm-vote">
          ${VOTE.map(
            (v) => `<li class="sl-rise"><a class="mm-votecard" href="${v.href}" target="_blank" rel="noopener">
            <span class="mm-service__icon">${icon('check', { size: 20 })}</span>
            <strong>${v.title}</strong>
            <span>${v.text}</span>
            <span class="sl-card__cta" aria-hidden="true">vote.org${icon('arrowUpRight', { size: 15 })}</span>
          </a></li>`
          ).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="archives-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Archives', title: 'From the community archive', id: 'archives-title' })}
        <ul class="mm-archivelist">
          ${ARCHIVES.map(
            (a) => `<li class="sl-rise"><a href="${a.href}" target="_blank" rel="noopener">
            <span class="mm-archivelist__title">${a.title}</span>
            <span class="mm-archivelist__meta">${a.meta}</span>
            ${icon('arrowUpRight', { size: 18 })}
          </a></li>`
          ).join('\n          ')}
        </ul>
      </div>
    </section>`;

  return {
    route: '/community/',
    title: 'Community',
    description: 'Community information from Masjid Al Madinah — the youth program, Bangladesh embassy forms, voter registration links and community archives.',
    body,
  };
}
