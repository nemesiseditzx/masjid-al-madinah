import { SITE, ABOUT } from '../../data/content.mjs';
import { icon, pageHero, sectionHead, btn } from '../ui.mjs';

export default function about() {
  const stats = [
    { value: '1998', label: 'Founded in Delaware County' },
    { value: '1999', label: 'Incorporated · Ludlow Street' },
    { value: '15,000', label: 'Square feet on 69th Street' },
    { value: '3', label: 'Floors of classrooms and prayer space' },
  ];

  const body = `
    ${pageHero({
      eyebrow: 'About us',
      title: 'A masjid built by the community',
      arabic: 'إِنَّمَا يَعْمُرُ مَسَاجِدَ اللَّهِ مَنْ آمَنَ بِاللَّهِ وَالْيَوْمِ الْآخِرِ',
      lead: 'Masjid Al Madinah is a cooperative effort of the Muslim community in Upper Darby. The masjid was incorporated in 1999 to provide a place of Islamic activities for the growing Muslim community in Delaware County.',
      meta: '201 S 69th Street, Upper Darby, PA 19082 · just west of Philadelphia',
    })}

    <section class="sl-section" aria-labelledby="history-title">
      <div class="sl-container">
        <div class="mm-story">
          <div class="mm-prose sl-rise">
            <p class="mm-eyebrow">Brief history</p>
            <h2 class="sl-heading" id="history-title">From a living room to 69th Street</h2>
            <p>${ABOUT.founded}</p>
            <p>${ABOUT.earlyDays}</p>
            <p>${ABOUT.ludlow}</p>
            <p>${ABOUT.bank}</p>
            <blockquote class="mm-pullquote">
              <p>“${ABOUT.presidentQuote}”</p>
              <cite>${ABOUT.president}</cite>
            </blockquote>
          </div>
          <div class="mm-story__side sl-rise">
            <ul class="mm-stats">
              ${stats.map((s) => `<li class="mm-stat"><strong>${s.value}</strong><span>${s.label}</span></li>`).join('\n              ')}
            </ul>
            <figure class="mm-figure">
              <img src="/assets/img/gallery-11.jpg" alt="Community room at Masjid Al Madinah with chairs, carpet and a wall-mounted screen" loading="lazy">
              <figcaption>The community room at 201 S 69th Street.</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="timeline-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Timeline', title: 'Milestones', lead: 'Twenty-five years of a community building its home.', id: 'timeline-title' })}
        <ol class="mm-timeline">
          ${ABOUT.timeline
            .map(
              (t) => `<li class="mm-timeline__item sl-rise">
            <span class="mm-timeline__year">${t.year}</span>
            <div class="mm-timeline__body">
              <h3 class="mm-timeline__title">${t.title}</h3>
              <p>${t.text}</p>
            </div>
          </li>`
            )
            .join('\n          ')}
        </ol>
      </div>
    </section>

    <section class="sl-section" aria-labelledby="objectives-title">
      <div class="sl-container">
        <div class="mm-two mm-two--wide">
          <div class="sl-rise">
            <p class="mm-eyebrow">Objectives</p>
            <h2 class="sl-heading" id="objectives-title">What the new building is for</h2>
            <p class="sl-muted">Insha-Allah, the new building serves as a focal point for the Muslim community in Upper Darby and other areas and fulfills, among other things:</p>
            <ul class="mm-checks">
              ${ABOUT.objectives.map((o) => `<li>${icon('check', { size: 18 })}<span>${o}</span></li>`).join('\n              ')}
            </ul>
            <div class="mm-panel mm-panel--note">
              <h3 class="mm-heading-xs">${icon('pin', { size: 18 })} The old masjid</h3>
              <p>${SITE.oldAddress} — images of our old masjid location, which is still being used for educational purposes.</p>
            </div>
          </div>
          <div class="sl-rise">
            <div class="mm-panel">
              <h3 class="mm-heading-xs">${icon('users', { size: 18 })} Founding brothers</h3>
              <ul class="mm-tags">
                ${ABOUT.founders.map((f) => `<li>${f}</li>`).join('\n                ')}
              </ul>
            </div>
            <div class="mm-panel">
              <h3 class="mm-heading-xs">${icon('star', { size: 18 })} Executive committee &amp; paid members · 2018</h3>
              <ul class="mm-tags">
                ${ABOUT.committee.map((c) => `<li>${c}</li>`).join('\n                ')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="mm-cta-band" aria-label="Contact the masjid">
      <div class="sl-container mm-cta-band__inner">
        <div>
          <p class="mm-eyebrow">Contact the masjid</p>
          <h2 class="sl-heading">Questions about visiting or joining the community?</h2>
          <p class="sl-muted">Call the center at ${SITE.phone} or send an email to ${SITE.email}.</p>
        </div>
        <div class="mm-cta-band__actions">
          ${btn('Contact & directions', '/contact/', { variant: 'primary', size: 'md', iconName: 'arrow' })}
          ${btn('Call ' + SITE.phone, SITE.phoneHref, { variant: 'ghost', size: 'md', iconName: 'phone' })}
        </div>
      </div>
    </section>`;

  return {
    route: '/about/',
    title: 'About the masjid',
    description: 'The history of Masjid Al Madinah — Upper Darby Islamic Center, founded in 1998, incorporated in 1999 at 6800 Ludlow Street and moved to 201 S 69th Street in 2014.',
    body,
  };
}
