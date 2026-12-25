import { SITE, EVENTS } from '../../data/content.mjs';
import { icon, pageHero, btn } from '../ui.mjs';

export default function events() {
  const body = `
    ${pageHero({
      eyebrow: 'Events',
      title: 'Masjid events',
      arabic: 'وَاذْكُرُوا اللَّهَ فِي أَيَّامٍ مَّعْدُودَاتٍ',
      lead: 'Over the years the masjid has hosted lectures, qirat nights, iftars, picnics and community gatherings. Upcoming sessions will be posted here as soon as they are scheduled.',
    })}

    <section class="sl-section" aria-labelledby="events-list-title">
      <div class="sl-container">
        <div class="mm-callout sl-rise">
          <span class="mm-callout__icon">${icon('calendar', { size: 22 })}</span>
          <div>
            <h2 class="mm-heading-xs" id="events-list-title">Upcoming sessions</h2>
            <p>We will update our sessions as soon as they are scheduled. For daily programs see <a class="mm-link" href="/prayer-times/">prayer times</a> and <a class="mm-link" href="/education/">education</a>.</p>
          </div>
        </div>

        <ol class="mm-eventcards">
          ${EVENTS.map(
            (e) => `<li class="mm-eventcard sl-rise">
            <div class="mm-eventcard__date">
              <time datetime="${e.iso}">${e.date}</time>
            </div>
            <div class="mm-eventcard__body">
              <h3 class="mm-eventcard__title">${e.title}</h3>
              <span class="mm-badge-tag">${e.tag}</span>
            </div>
          </li>`
          ).join('\n          ')}
        </ol>

        <div class="mm-two mm-more">
          <a class="mm-linkcard" href="/articles/">${icon('bookOpen', { size: 22 })}<span><strong>Article of the month</strong><span>Read the Last Sermon and past articles.</span></span>${icon('arrow', { size: 18 })}</a>
          <a class="mm-linkcard" href="${SITE.facebook}" target="_blank" rel="noopener">${icon('users', { size: 22 })}<span><strong>Facebook page</strong><span>Photos and announcements from recent events.</span></span>${icon('arrowUpRight', { size: 18 })}</a>
        </div>
      </div>
    </section>`;

  return {
    route: '/events/',
    title: 'Events',
    description: 'Masjid Al Madinah events — lectures, qirat nights, family nights, Eid festivals, iftars and community gatherings in Upper Darby, PA.',
    body,
  };
}
