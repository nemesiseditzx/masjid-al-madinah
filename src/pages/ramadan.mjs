import { SITE, RAMADAN } from '../../data/content.mjs';
import { icon, pageHero, sectionHead, btn } from '../ui.mjs';

export default function ramadan() {
  const rows = RAMADAN.archived.rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`)
    .join('\n            ');

  const body = `
    ${pageHero({
      eyebrow: 'Ramadan',
      title: 'Ramadan at Masjid Al Madinah',
      arabic: 'شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ',
      lead: 'The Ramadan calendar, guidance on fidya and kaffara, charities the masjid recommends, and the archive of past Ramadan programs.',
    })}

    <section class="sl-section" aria-labelledby="calendar-title">
      <div class="sl-container">
        <div class="mm-two">
          <div class="sl-rise">
            <p class="mm-eyebrow">Ramadan calendar</p>
            <h2 class="sl-heading" id="calendar-title">Ramadan calendar</h2>
            <p class="sl-muted">Right-click, “Save Image As”, download and print the calendar for your home.</p>
            <div class="mm-hero__cta">
              ${btn('Open the Ramadan calendar', RAMADAN.calendar2023, { variant: 'primary', size: 'md', iconName: 'arrowUpRight', external: true })}
              ${btn('Online Qur’an class for adults', '/education/', { variant: 'ghost', size: 'md', iconName: 'arrow' })}
            </div>
            <div class="mm-panel mm-panel--note">
              <h3 class="mm-heading-xs">${icon('calendar', { size: 18 })} Prior Ramadan calendars</h3>
              <ul class="mm-checks mm-checks--tight">
                <li>${icon('arrowUpRight', { size: 16 })}<a class="mm-link" href="${RAMADAN.calendar2019}" target="_blank" rel="noopener">Ramadan 2019 calendar (image)</a></li>
                <li>${icon('arrowUpRight', { size: 16 })}<a class="mm-link" href="${RAMADAN.calendar2018}" target="_blank" rel="noopener">Ramadan 2018 calendar (image)</a></li>
              </ul>
            </div>
          </div>
          <figure class="mm-figure sl-rise">
            <img src="/assets/img/school-quran.jpg" alt="An open Qur’an illuminated by a glowing lantern" loading="lazy">
            <figcaption>The Qur’an, lit by a lantern — a reminder for the nights of Ramadan.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="fidya-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Fidya / Kaffara', title: 'Fidya and kaffara', lead: 'Guidance derived through consultation of a council of imams who follow the Fiqh Council of North America.', id: 'fidya-title' })}
        <p class="mm-prose-narrow sl-rise">${RAMADAN.intro} ${RAMADAN.introNote}</p>
        <div class="mm-two">
          <article class="mm-panel sl-rise">
            <span class="mm-service__icon">${icon('heart', { size: 22 })}</span>
            <h3 class="mm-heading-sm">Fidya</h3>
            ${RAMADAN.fidya.map((p) => `<p>${p}</p>`).join('\n            ')}
          </article>
          <article class="mm-panel sl-rise">
            <span class="mm-service__icon">${icon('gift', { size: 22 })}</span>
            <h3 class="mm-heading-sm">Kaffara</h3>
            ${RAMADAN.kaffara.map((p) => `<p>${p}</p>`).join('\n            ')}
          </article>
        </div>
      </div>
    </section>

    <section class="sl-section" aria-labelledby="charity-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Charities', title: 'Donate to charities', lead: 'The masjid’s Ramadan page links to these charities for your sadaqah and zakat.', id: 'charity-title' })}
        <ul class="sl-grid mm-threeup">
          ${RAMADAN.charities
            .map(
              (c) => `<li class="sl-rise"><a class="mm-linkcard" href="${c.href}" target="_blank" rel="noopener">${icon('gift', { size: 22 })}<span><strong>${c.title}</strong><span>${c.href.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span></span>${icon('arrowUpRight', { size: 18 })}</a></li>`
            )
            .join('\n          ')}
        </ul>
        <p class="mm-center mm-more"><span class="sl-muted">Or give directly to the masjid — <a class="mm-link" href="/donate/">donate to Masjid Al Madinah</a>.</span></p>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="archived-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Prior Ramadan', title: 'Archived Ramadan', lead: 'Past Ramadan programs, including the 2018 iftar, dinner and sahoor providers.', id: 'archived-title' })}
        <div class="mm-panel mm-panel--table sl-rise">
          <h3 class="mm-heading-sm">${RAMADAN.archived.title}</h3>
          <p class="sl-muted">${RAMADAN.archived.note}</p>
          <div class="mm-tablewrap">
            <table class="mm-table mm-table--dense">
              <caption class="sl-sr-only">${RAMADAN.archived.title} — Ramadan 2018</caption>
              <thead>
                <tr><th scope="col">#</th><th scope="col">Day</th><th scope="col">Date</th><th scope="col">Iftar</th><th scope="col">Dinner</th><th scope="col">Sahoor</th></tr>
              </thead>
              <tbody>
            ${rows}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <section class="mm-cta-band" aria-label="Masjid contact">
      <div class="sl-container mm-cta-band__inner">
        <div>
          <p class="mm-eyebrow">Ramadan questions</p>
          <h2 class="sl-heading">Ask the masjid</h2>
          <p class="sl-muted">Consult your local imam or scholar for more detailed inquiries — call ${SITE.phone}.</p>
        </div>
        <div class="mm-cta-band__actions">
          ${btn('Contact the masjid', '/contact/', { variant: 'primary', size: 'md', iconName: 'arrow' })}
          ${btn('Donate', '/donate/', { variant: 'ghost', size: 'md', iconName: 'arrow' })}
        </div>
      </div>
    </section>`;

  return {
    route: '/ramadan/',
    title: 'Ramadan',
    description: 'Ramadan at Masjid Al Madinah — the Ramadan calendar, fidya and kaffara guidance, recommended charities, and the archived Ramadan iftar and sahoor provider table.',
    body,
  };
}
