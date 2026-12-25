import { SITE } from '../../data/content.mjs';
import { icon, pageHero, sectionHead, btn } from '../ui.mjs';
import { donateAmounts, quoteBlock } from '../components.mjs';

export default function donate() {
  const body = `
    ${pageHero({
      eyebrow: 'Donate',
      title: 'Support Masjid Al Madinah',
      arabic: 'مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ',
      lead: 'Your donation keeps the masjid open for the five daily prayers, supports classes for children and adults, and continues the building improvement project at 201 S 69th Street.',
      meta: 'Donate with PayPal, Visa, MasterCard, Discover or Amex · no PayPal account needed',
    })}

    <section class="sl-section" aria-labelledby="give-title">
      <div class="sl-container">
        <div class="mm-two mm-two--wide">
          <div class="mm-panel mm-panel--give sl-rise">
            <p class="mm-eyebrow">How to donate</p>
            <h2 class="mm-heading-sm" id="give-title">Give online in a few seconds</h2>
            <p class="sl-muted">You can make a donation through PayPal using Visa, MasterCard, Discover, Amex or your PayPal balance. You will be taken to the secure PayPal page, where you can choose to use your own card or a PayPal account — you do not need to be a PayPal member to donate.</p>
            ${donateAmounts()}
          </div>
          <div class="mm-panel sl-rise">
            <p class="mm-eyebrow">Check or money order</p>
            <h2 class="mm-heading-sm">Give by mail</h2>
            <p class="sl-muted">Please make your check or money order payable to:</p>
            <address class="mm-address">
              <strong>Masjid Al-Madinah</strong><br>
              ${SITE.address.street}<br>
              ${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}
            </address>
            <ul class="mm-infolist">
              <li class="mm-inforow">${icon('phone', { size: 20 })}<div><span class="mm-inforow__label">Phone</span><span class="mm-inforow__value"><a href="${SITE.phoneHref}">${SITE.phone}</a></span></div></li>
              <li class="mm-inforow">${icon('mail', { size: 20 })}<div><span class="mm-inforow__label">Email</span><span class="mm-inforow__value"><a href="mailto:${SITE.email}">${SITE.email}</a></span></div></li>
              <li class="mm-inforow">${icon('globe', { size: 20 })}<div><span class="mm-inforow__label">Dawah &amp; outreach</span><span class="mm-inforow__value"><a href="mailto:${SITE.dawahEmail}">${SITE.dawahEmail}</a></span></div></li>
            </ul>
            <p class="mm-more">${btn('See the improvement project', '/services/#improvement', { variant: 'ghost', size: 'sm', iconName: 'arrow' })}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="why-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'From the Qur’an and Sunnah', title: 'Put your wealth to good use', id: 'why-title' })}
        <div class="mm-quotegrid">
          ${quoteBlock({
            arabic: 'إِنَّمَا الْمُؤْمِنُونَ الَّذِينَ إِذَا ذُكِرَ اللَّهُ وَجِلَتْ قُلُوبُهُمْ وَإِذَا تُلِيَتْ عَلَيْهِمْ آيَاتُهُ زَادَتْهُمْ إِيمَانًا وَعَلَىٰ رَبِّهِمْ يَتَوَكَّلُونَ ۝ الَّذِينَ يُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ ۝ أُولَٰئِكَ هُمُ الْمُؤْمِنُونَ حَقًّا ۚ لَّهُمْ دَرَجَاتٌ عِندَ رَبِّهِمْ وَمَغْفِرَةٌ وَرِزْقٌ كَرِيمٌ',
            translation:
              'The believers are only those who, when Allah is mentioned, their hearts become fearful, and when His verses are recited to them, it increases them in faith; and upon their Lord they rely. The ones who establish prayer, and from what We have provided them, they spend. Those are the believers, truly. For them are degrees of high position with their Lord and forgiveness and noble provision.',
            cite: 'Quran 8:2–4',
            className: 'mm-quote--panel',
          })}
          <figure class="mm-quote mm-quote--panel">
            <blockquote><p>“Spend, and do not count, lest Allah counts against you. Do not withhold your money, lest Allah withholds from you. Spend what you can.”</p></blockquote>
            <figcaption>Asmah related that the Prophet said — Bukhari, Muslim</figcaption>
          </figure>
          <figure class="mm-quote mm-quote--panel">
            <blockquote><p>“The Lord’s commandment for every one of His slaves is, ‘Spend on others, and I will spend on you.’”</p></blockquote>
            <figcaption>Abu Huraira related that the Prophet said — Bukhari, Muslim</figcaption>
          </figure>
          <figure class="mm-quote mm-quote--panel">
            <blockquote><p>“Verily charity appeases the wrath of Allah and eases the sufferings of death.”</p></blockquote>
            <figcaption>Anas bin Malik — Tirmidhi</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="sl-section" aria-labelledby="hoarding-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Hoarding', title: 'A warning against holding back', id: 'hoarding-title' })}
        <div class="mm-two">
          ${quoteBlock({
            arabic: 'وَأَنفِقُوا فِي سَبِيلِ اللَّهِ وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ وَأَحْسِنُوا إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ',
            translation:
              'And spend in the way of Allah and do not throw yourselves with your own hands into destruction by refraining. And do good; indeed, Allah loves the doers of good.',
            cite: 'Quran 2:195',
            className: 'mm-quote--panel',
          })}
          ${quoteBlock({
            arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّ كَثِيرًا مِّنَ الْأَحْبَارِ وَالرُّهْبَانِ لَيَأْكُلُونَ أَمْوَالَ النَّاسِ بِالْبَاطِلِ وَيَصُدُّونَ عَن سَبِيلِ اللَّهِ وَالَّذِينَ يَكْنِزُونَ الذَّهَبَ وَالْفِضَّةَ وَلَا يُنفِقُونَهَا فِي سَبِيلِ اللَّهِ فَبَشِّرْهُم بِعَذَابٍ أَلِيمٍ',
            translation:
              'O you who have believed, indeed many of the scholars and the monks devour the wealth of people unjustly and avert them from the way of Allah. And those who hoard gold and silver and spend it not in the way of Allah — give them tidings of a painful punishment.',
            cite: 'Quran 9:34',
            className: 'mm-quote--panel',
          })}
        </div>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="reward-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'The reward', title: 'A seed that grows seven spikes', id: 'reward-title' })}
        <div class="mm-two">
          ${quoteBlock({
            arabic: 'مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ وَاللَّهُ يُضَاعِفُ لِمَن يَشَاءُ وَاللَّهُ وَاسِعٌ عَلِيمٌ',
            translation:
              'The example of those who spend their wealth in the way of Allah is like a seed of grain which grows seven spikes; in each spike is a hundred grains. And Allah multiplies His reward for whom He wills. And Allah is all-Encompassing and Knowing.',
            cite: 'Quran 2:261',
            className: 'mm-quote--panel',
          })}
          ${quoteBlock({
            arabic: 'مَّن ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً وَاللَّهُ يَقْبِضُ وَيَبْسُطُ وَإِلَيْهِ تُرْجَعُونَ',
            translation:
              'Who is he that will lend to Allah a goodly loan so that He may multiply it to him many times? And it is Allah that decreases or increases your provisions, and unto Him you shall return.',
            cite: 'Surah al-Baqarah 245',
            className: 'mm-quote--panel',
          })}
        </div>
      </div>
    </section>

    <section class="mm-cta-band" aria-label="Donate now">
      <div class="sl-container mm-cta-band__inner">
        <div>
          <p class="mm-eyebrow">Give today</p>
          <h2 class="sl-heading">Every donation keeps the masjid open</h2>
          <p class="sl-muted">PayPal, Visa, MasterCard, Discover and Amex accepted.</p>
        </div>
        <div class="mm-cta-band__actions">
          <a class="sl-btn sl-btn--primary sl-btn--md" href="https://www.paypal.com/donate?business=mam.udic%40gmail.com&amp;currency_code=USD" target="_blank" rel="noopener">Donate via PayPal${icon('arrowUpRight', { size: 17 })}</a>
          ${btn('Contact the masjid', '/contact/', { variant: 'ghost', size: 'md', iconName: 'arrow' })}
        </div>
      </div>
    </section>`;

  return {
    route: '/donate/',
    title: 'Donate',
    description: 'Donate to Masjid Al Madinah, Upper Darby — PayPal or any card, with preset amounts from $50 to $5000, or by check or money order to 201 S 69th Street, Upper Darby, PA 19082.',
    body,
  };
}
