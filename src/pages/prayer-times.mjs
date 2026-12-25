import { SITE } from '../../data/content.mjs';
import { icon, pageHero, sectionHead } from '../ui.mjs';
import { prayerWidget, faqList } from '../components.mjs';

export default function prayerTimes() {
  const body = `
    ${pageHero({
      eyebrow: 'Prayer times',
      title: 'Five daily prayers, every day of the year',
      arabic: 'حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ',
      lead: 'Live prayer and iqamah times for Masjid Al Madinah in Upper Darby, Pennsylvania. The timetable below updates each day in your browser.',
      meta: 'Calculated for 39.9576° N, 75.2588° W · America/New_York',
    })}

    <section class="mm-prayer-section mm-prayer-section--page" aria-label="Today’s prayer times">
      <div class="sl-container">
        ${prayerWidget({ variant: 'page' })}
      </div>
    </section>

    <section class="sl-section" aria-labelledby="jummah-title">
      <div class="sl-container">
        <div class="mm-two">
          <div class="mm-panel sl-rise">
            <p class="mm-eyebrow">Jumu’ah</p>
            <h2 class="mm-heading-sm" id="jummah-title">Friday prayer at the masjid</h2>
            <dl class="mm-deflist">
              <div><dt>Bayan</dt><dd><span data-live="jummah.bayan">${SITE.jummah.bayan}</span></dd></div>
              <div><dt>Arabic Khutbah</dt><dd><span data-live="jummah.khutbah">${SITE.jummah.khutbah}</span></dd></div>
            </dl>
            <p class="sl-muted">Jumu’ah prayer is held every Friday. The masjid is open every day for the five daily prayers and Jumu’ah prayer.</p>
          </div>
          <div class="mm-panel sl-rise">
            <p class="mm-eyebrow">Iqamah</p>
            <h2 class="mm-heading-sm">Daily iqamah schedule</h2>
            <dl class="mm-deflist">
              <div><dt>Fajr</dt><dd>6:30 AM</dd></div>
              <div><dt>Zuhr</dt><dd>1:00 PM</dd></div>
              <div><dt>Asr</dt><dd>3:30 PM</dd></div>
              <div><dt>Maghrib</dt><dd>3 minutes after the adhan</dd></div>
              <div><dt>Isha</dt><dd>7:30 PM</dd></div>
            </dl>
            <p class="sl-muted">Iqamah times as published by the masjid. Maghrib iqamah follows the adhan by three minutes.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="method-title">
      <div class="sl-container">
        ${sectionHead({
          eyebrow: 'How it is calculated',
          title: 'The method behind the timetable',
          lead: 'So you can check the numbers against your own local calculation.',
          id: 'method-title',
        })}
        <div class="mm-method sl-rise">
          <div class="mm-method__col">
            <h3 class="mm-heading-xs">${icon('sun', { size: 18 })} Solar calculation</h3>
            <p>The times are computed from the sun’s position for Upper Darby, PA. Fajr and Isha use 15° twilight (ISNA); Asr uses the Hanafi shadow factor of 2; sunrise and sunset use the standard 0.833° refraction angle.</p>
          </div>
          <div class="mm-method__col">
            <h3 class="mm-heading-xs">${icon('clock', { size: 18 })} Masjid precaution</h3>
            <p>A small ihtiyat is added to match the masjid’s published table: Fajr +1 min, Zuhr +6 min, Asr +1 min, Maghrib +3 min, Isha +1 min. Sunrise is not adjusted.</p>
          </div>
          <div class="mm-method__col">
            <h3 class="mm-heading-xs">${icon('check', { size: 18 })} Checked against the masjid</h3>
            <p>For 25 December 2026 the calculation reproduces the masjid’s published table exactly: Fajr 6:00, Sunrise 7:21, Zuhr 12:07, Asr 3:02, Maghrib 4:44, Isha 6:03.</p>
          </div>
        </div>
        <p class="mm-center mm-more"><span class="sl-muted">Times can vary by a minute or two between calculation methods. For the masjid’s own announcement, call <a class="mm-link" href="${SITE.phoneHref}">${SITE.phone}</a>.</span></p>
      </div>
    </section>

    <section class="sl-section" aria-labelledby="faq-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Questions', title: 'Prayer time questions', id: 'faq-title' })}
      </div>
      ${faqList([
        { q: 'When is Jumu’ah prayer?', a: `Jumu’ah Bayan begins at <span data-live="jummah.bayan">${SITE.jummah.bayan}</span> and the Arabic Khutbah starts at <span data-live="jummah.khutbah">${SITE.jummah.khutbah}</span>, every Friday at the masjid.` },
        { q: 'Is the masjid open every day?', a: 'Yes. Masjid Al Madinah is open every day for the five daily prayers and Jumu’ah prayer.' },
        { q: 'What are the iqamah times?', a: 'Fajr 6:30 AM · Zuhr 1:00 PM · Asr 3:30 PM · Maghrib three minutes after the adhan · Isha 7:30 PM.' },
        { q: 'How are the prayer times calculated?', a: 'Times are calculated for Upper Darby, PA using ISNA (Fajr 15°, Isha 15°) with the Hanafi Asr, plus the masjid’s precaution of +1 min Fajr, +6 min Zuhr, +1 min Asr, +3 min Maghrib and +1 min Isha.' },
        { q: 'Where is Masjid Al Madinah?', a: `The masjid is at ${SITE.address.full}, just west of Philadelphia. The old masjid building at ${SITE.oldAddress} is still used for educational purposes.` },
      ])}
    </section>`;

  return {
    route: '/prayer-times/',
    title: 'Prayer times',
    description: 'Daily prayer and iqamah times for Masjid Al Madinah, 201 S 69th Street, Upper Darby, PA 19082. Jumu’ah Bayan 12:30 PM, Arabic Khutbah 1:10 PM.',
    body,
  };
}
