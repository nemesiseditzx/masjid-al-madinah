import { SITE, SERVICES, IMPROVEMENTS } from '../../data/content.mjs';
import { icon, pageHero, sectionHead, btn } from '../ui.mjs';

export default function services() {
  const body = `
    ${pageHero({
      eyebrow: 'Services',
      title: 'Services at Masjid Al Madinah',
      arabic: 'وَالَّذِينَ يُمَسِّكُونَ بِالْكِتَابِ وَأَقَامُوا الصَّلَاةَ',
      lead: 'Prayer, education, marriage, family support, funeral services and the ongoing building improvement project — all under one roof at 201 S 69th Street.',
    })}

    <section class="sl-section" aria-label="Service list">
      <div class="sl-container">
        <ul class="sl-grid mm-services mm-services--full">
          ${SERVICES.map(
            (s) => `<li class="sl-rise" id="${s.id}">
            <article class="sl-card mm-service mm-service--anchor">
              <div class="sl-card__body">
                <span class="mm-service__icon">${icon(s.icon, { size: 22 })}</span>
                <h2 class="sl-card__title">${s.title}</h2>
                <p class="sl-card__desc">${s.text}</p>
                ${s.id === 'marriage' ? `<p class="mm-service__note">${icon('phone', { size: 16 })} Appointments: <a class="mm-link" href="${SITE.phoneHref}">${SITE.phone}</a></p>` : ''}
                ${s.id === 'classes' ? `<p class="mm-service__note">${icon('arrow', { size: 16 })} <a class="mm-link" href="/education/">See classes &amp; programs</a></p>` : ''}
                ${s.id === 'funeral' ? `<p class="mm-service__note">${icon('phone', { size: 16 })} Please call the masjid: <a class="mm-link" href="${SITE.phoneHref}">${SITE.phone}</a></p>` : ''}
              </div>
            </article>
          </li>`
          ).join('\n          ')}
        </ul>
      </div>
    </section>

    <section class="sl-section mm-band" id="improvement" aria-labelledby="improvement-title">
      <div class="sl-container">
        <div class="mm-two mm-two--wide">
          <div class="sl-rise">
            <p class="mm-eyebrow">Improvement project</p>
            <h2 class="sl-heading" id="improvement-title">Building work at the masjid</h2>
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
        <ul class="sl-grid mm-threeup">
          <li class="sl-rise"><a class="mm-linkcard" href="/education/">${icon('school', { size: 22 })}<span><strong>Education</strong><span>Sunday School, After School Maktab, online Qur’an class for adults.</span></span>${icon('arrow', { size: 18 })}</a></li>
          <li class="sl-rise"><a class="mm-linkcard" href="/dawah/">${icon('globe', { size: 22 })}<span><strong>Dawah &amp; outreach</strong><span>Mosque open houses, interfaith events, school and college outreach.</span></span>${icon('arrow', { size: 18 })}</a></li>
          <li class="sl-rise"><a class="mm-linkcard" href="/new-muslims/">${icon('heart', { size: 22 })}<span><strong>New Muslims</strong><span>Certificates, local support and free resources.</span></span>${icon('arrow', { size: 18 })}</a></li>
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
