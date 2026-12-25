import { SITE, EDUCATION } from '../../data/content.mjs';
import { icon, pageHero, sectionHead, btn } from '../ui.mjs';
import { quoteBlock } from '../components.mjs';

export default function education() {
  const prog = (p, extra = '') => `<article class="mm-program sl-rise">
      <figure class="mm-program__media mm-program__media--flyer">
        <img src="${p.image}" alt="${p.imageAlt}" loading="lazy">
      </figure>
      <div class="mm-program__body">
        <h3 class="mm-heading-sm">${p.title}</h3>
        <ul class="mm-chips">
          ${p.meta.map((m) => `<li>${m}</li>`).join('')}
        </ul>
        <p>${p.text}</p>
        ${extra}
      </div>
    </article>`;

  const body = `
    ${pageHero({
      eyebrow: 'Education',
      title: 'Learning the Qur’an, from age six to adulthood',
      arabic: 'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ',
      lead: 'Sunday School and After School Maktab for children aged 6 to 16, a free online Qur’an class for adults, and weekly tafsir, fiqh, hadith and seerah programs at the masjid.',
    })}

    <section class="sl-section" aria-labelledby="programs-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Children & adults', title: 'Programs at the masjid', lead: 'Registration is open through the forms below.', id: 'programs-title' })}
        <div class="mm-programs">
          ${prog(
            EDUCATION.sundaySchool,
            `<dl class="mm-deflist mm-deflist--compact">
              <div><dt>Principal</dt><dd>${EDUCATION.sundaySchool.contact}</dd></div>
              <div><dt>Email</dt><dd><a class="mm-link" href="mailto:${EDUCATION.sundaySchool.contactEmail}">${EDUCATION.sundaySchool.contactEmail}</a></dd></div>
            </dl>
            ${btn(EDUCATION.sundaySchool.formLabel, EDUCATION.sundaySchool.form, { variant: 'primary', size: 'md', iconName: 'arrowUpRight', external: true })}`
          )}
          ${prog(
            EDUCATION.afterSchool,
            `<dl class="mm-deflist mm-deflist--compact">
              <div><dt>Principal</dt><dd>${EDUCATION.afterSchool.contact}</dd></div>
              <div><dt>Phone</dt><dd><a class="mm-link" href="tel:+16109050512">${EDUCATION.afterSchool.contactPhone}</a></dd></div>
            </dl>
            ${btn(EDUCATION.afterSchool.formLabel, EDUCATION.afterSchool.form, { variant: 'primary', size: 'md', iconName: 'arrowUpRight', external: true })}`
          )}
        </div>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="online-title">
      <div class="sl-container">
        <div class="mm-two">
          <div class="sl-rise">
            <p class="mm-eyebrow">Adults</p>
            <h2 class="sl-heading" id="online-title">${EDUCATION.online.title}</h2>
            <ul class="mm-chips">
              ${EDUCATION.online.meta.map((m) => `<li>${m}</li>`).join('')}
            </ul>
            <p class="sl-muted">${EDUCATION.online.text}</p>
            <div class="mm-hero__cta">
              ${btn(EDUCATION.online.formLabel, EDUCATION.online.form, { variant: 'primary', size: 'md', iconName: 'arrowUpRight', external: true })}
            </div>
          </div>
          <div class="sl-rise">
            ${quoteBlock({
              arabic: 'إِنَّ الَّذِينَ يَتْلُونَ كِتَابَ اللَّهِ وَأَقَامُوا الصَّلَاةَ وَأَنْفَقُوا مِمَّا رَزَقْنَاهُمْ سِرًّا وَعَلَانِيَةً يَرْجُونَ تِجَارَةً لَّن تَبُورَ',
              translation:
                'Indeed, those who recite the Book of Allah and establish prayer and spend out of what We have provided them, secretly and publicly, can expect a profit that will never perish.',
              cite: 'Surah Fatir 35:29',
              className: 'mm-quote--panel',
            })}
          </div>
        </div>
      </div>
    </section>

    <section class="sl-section" aria-labelledby="classes-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Weekly classes', title: 'Classes for the whole community', lead: 'Daily and weekly classes are held for both adults and children — learn to memorize the Quran, tajwid, seerah and more.', id: 'classes-title' })}
        <ul class="sl-grid mm-acts">
          ${EDUCATION.classes
            .map(
              (c) => `<li class="sl-rise"><div class="mm-act">
            <span class="mm-act__icon">${icon('bookOpen', { size: 22 })}</span>
            <h3 class="mm-act__title">${c.title}</h3>
            <p class="mm-act__text">${c.text}</p>
          </div></li>`
            )
            .join('\n          ')}
        </ul>
        <p class="mm-center mm-more"><span class="sl-muted">Questions about classes? Call <a class="mm-link" href="${SITE.phoneHref}">${SITE.phone}</a> or email <a class="mm-link" href="mailto:${SITE.email}">${SITE.email}</a>.</span></p>
      </div>
    </section>`;

  return {
    route: '/education/',
    title: 'Education',
    description: 'Sunday School for ages 6–16, After School Maktab, a free online Qur’an class for adults, and weekly tafsir, fiqh, hadith and seerah classes at Masjid Al Madinah.',
    body,
  };
}
