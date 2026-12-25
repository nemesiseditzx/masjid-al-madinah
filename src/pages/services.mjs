import { SITE, SERVICES, IMPROVEMENTS } from '../../data/content.mjs';
import { icon, pageHero, sectionHead, btn } from '../ui.mjs';

export default function services() {
  const notes = {
    'marriage': `${icon('phone', { size: 16 })} Appointments: <a class="mm-link" href="${SITE.phoneHref}">${SITE.phone}</a>`,
    'classes': `${icon('arrow', { size: 16 })} <a class="mm-link" href="/education/">See classes &amp; programs</a>`,
    'funeral': `${icon('phone', { size: 16 })} Please call the masjid: <a class="mm-link" href="${SITE.phoneHref}">${SITE.phone}</a>`,
  };

  const body = `
    ${pageHero({
      eyebrow: 'Services',
      title: 'Services at Masjid Al Madinah',
      arabic: 'وَالَّذِينَ يُمَسِّكُونَ بِالْكِتَابِ وَأَقَامُوا الصَّلَاةَ',
      lead: 'Prayer, education, marriage, family support, funeral services and the ongoing building improvement project — all under one roof at 201 S 69th Street.',
    })}

    <section class="sl-section" aria-label="Service list">
      <div class="sl-container">
        <ol class="mm-rows mm-rows--page">
          ${SERVICES.map(
            (s, i) => `<li class="mm-row sl-rise" id="${s.id}">
            <span class="mm-row__num">${String(i + 1).padStart(2, '0')}</span>
            <h2 class="mm-row__title">${s.title}</h2>
            <div class="mm-row__body">
              <p class="mm-row__text">${s.text}</p>
              ${notes[s.id] ? `<p class="mm-row__note">${notes[s.id]}</p>` : ''}
            </div>
            <span class="mm-row__arrow" aria-hidden="true">${icon(s.icon, { size: 24 })}</span>
          </li>`
          ).join('\n          ')}
        </ol>
      </div>
    </section>

    <section class="sl-section mm-band" id="improvement" aria-labelledby="improvement-title">
      <div class="sl-container">
        <div class="mm-two mm-two--wide">
          <div class="sl-rise">
            <p class="mm-eyebrow">Improvement project</p>
            <h2 class="sl-heading" id="improvement-title" data-motion-text="words">Building work at the masjid</h2>
            <p class="sl-muted">Masjid Al Madinah continues with improvement projects. Completed work so far:</p>
            <ul class="mm-checks">
              ${IMPROVEMENTS.map((i) => `<li>${icon('check', { size: 18 })}<span>${i}</span></li>`).join('\n              ')}
            </ul>
            <p class="sl-muted">Please continue to donate for improvement projects.</p>
            <div class="mm-hero__cta">
              ${btn('Donate to the improvement project', '/donate/', { variant: 'primary', size: 'md', iconName: 'arrow' })}
            </div>
          </div>
          <figure class="mm-figure mm-figure--tall sl-rise">
            <img src="/assets/img/gallery-09.jpg" alt="White tiled ablution area at the masjid with a row of faucets and benches" loading="lazy">
            <figcaption>The renovated wudu area at 201 S 69th Street.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="sl-section" aria-labelledby="more-title">
      <div class="sl-container">
        ${sectionHead({
          eyebrow: 'Also at the masjid',
          title: 'More ways the masjid serves the community',
          lead: 'Classes and programs for children and adults, dawah and outreach, and help for new Muslims.',
          id: 'more-title',
        })}
        <ul class="mm-inlinelinks">
          <li class="sl-rise"><a href="/education/" data-magnetic="0.06">${icon('school', { size: 20 })}<span>Education — Sunday School, After School Maktab, adult Qur’an class</span>${icon('arrow', { size: 18 })}</a></li>
          <li class="sl-rise"><a href="/dawah/" data-magnetic="0.06">${icon('globe', { size: 20 })}<span>Dawah &amp; outreach — open houses, interfaith events, tours</span>${icon('arrow', { size: 18 })}</a></li>
          <li class="sl-rise"><a href="/new-muslims/" data-magnetic="0.06">${icon('heart', { size: 20 })}<span>New Muslims — certificates, local support and free resources</span>${icon('arrow', { size: 18 })}</a></li>
        </ul>
      </div>
    </section>`;

  return {
    route: '/services/',
    title: 'Services',
    description: 'Masjid Al Madinah services: daily prayers, classes, marriage and Nikah services, youth and family support, funeral services and the building improvement project.',
    body,
  };
}
