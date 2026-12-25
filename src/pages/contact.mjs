import { SITE } from '../../data/content.mjs';
import { icon, pageHero, sectionHead } from '../ui.mjs';

export default function contact() {
  const body = `
    ${pageHero({
      eyebrow: 'Contact',
      title: 'Contact & directions',
      arabic: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
      lead: 'To contact UDIC | Masjid Al-Madinah you may call the center’s phone number or send an email — or simply come to 201 S 69th Street, just west of Philadelphia.',
    })}

    <section class="sl-section" aria-labelledby="contact-title">
      <div class="sl-container">
        <div class="mm-contact">
          <div class="mm-contact__info sl-rise">
            <h2 class="sl-heading" id="contact-title">Masjid Al Madinah<br><span class="sl-spectrum">Upper Darby Islamic Center</span></h2>
            <ul class="mm-infolist mm-infolist--lg">
              <li class="mm-inforow">${icon('pin', { size: 22 })}<div><span class="mm-inforow__label">Address</span><span class="mm-inforow__value">${SITE.address.street}<br>${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}</span></div></li>
              <li class="mm-inforow">${icon('phone', { size: 22 })}<div><span class="mm-inforow__label">Phone</span><span class="mm-inforow__value"><a href="${SITE.phoneHref}">${SITE.phone}</a></span></div></li>
              <li class="mm-inforow">${icon('mail', { size: 22 })}<div><span class="mm-inforow__label">Email</span><span class="mm-inforow__value"><a href="mailto:${SITE.email}">${SITE.email}</a></span></div></li>
              <li class="mm-inforow">${icon('chat', { size: 22 })}<div><span class="mm-inforow__label">WhatsApp community</span><span class="mm-inforow__value"><a href="${SITE.whatsapp}" target="_blank" rel="noopener">chat.whatsapp.com/JOpYePIvHEMI4QQmBLEyf6</a></span></div></li>
              <li class="mm-inforow">${icon('globe', { size: 22 })}<div><span class="mm-inforow__label">Facebook</span><span class="mm-inforow__value"><a href="${SITE.facebook}" target="_blank" rel="noopener">masjidalmadinahupperdarby</a></span></div></li>
              <li class="mm-inforow">${icon('globe', { size: 22 })}<div><span class="mm-inforow__label">Dawah &amp; outreach</span><span class="mm-inforow__value"><a href="mailto:${SITE.dawahEmail}">${SITE.dawahEmail}</a> · <a href="${SITE.dawahPhoneHref}">${SITE.dawahPhone}</a></span></div></li>
            </ul>
            <div class="mm-hero__cta">
              <a class="sl-btn sl-btn--primary sl-btn--md" href="${SITE.mapLink}" target="_blank" rel="noopener">Open in Google Maps${icon('arrowUpRight', { size: 17 })}</a>
              <a class="sl-btn sl-btn--ghost sl-btn--md" href="${SITE.phoneHref}">Call ${SITE.phone}</a>
            </div>
          </div>
          <div class="mm-contact__map sl-rise">
            <iframe title="Map showing Masjid Al Madinah at 201 S 69th Street, Upper Darby, PA 19082" src="${SITE.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          </div>
        </div>

        <div class="mm-two mm-more">
          <div class="mm-panel sl-rise">
            <h3 class="mm-heading-xs">${icon('clock', { size: 18 })} Visiting hours</h3>
            <p class="sl-muted">Open every day for the five daily prayers and Jumu’ah prayer. Jumu’ah Bayan begins at <span data-live="jummah.bayan">${SITE.jummah.bayan}</span>; the Arabic Khutbah starts at <span data-live="jummah.khutbah">${SITE.jummah.khutbah}</span>.</p>
          </div>
          <div class="mm-panel sl-rise">
            <h3 class="mm-heading-xs">${icon('pin', { size: 18 })} Old masjid location</h3>
            <p class="sl-muted">${SITE.oldAddress} — the original masjid building is still used for educational purposes.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="sl-section mm-band" aria-labelledby="contact-faq-title">
      <div class="sl-container">
        ${sectionHead({ eyebrow: 'Quick answers', title: 'Before you call', lead: 'The most common questions about visiting the masjid.', id: 'contact-faq-title' })}
        <div class="sl-faq mm-faq">
          <div class="sl-faq__inner">
            <details class="sl-details">
              <summary>What is the masjid’s address?${icon('plus', { size: 20 })}</summary>
              <p>${SITE.address.full}, just west of Philadelphia in Delaware County. The old masjid building is at ${SITE.oldAddress}.</p>
            </details>
            <details class="sl-details">
              <summary>How do I schedule a mosque tour or an interfaith visit?${icon('plus', { size: 20 })}</summary>
              <p>Email the Dawah team at <a class="mm-link" href="mailto:${SITE.dawahEmail}">${SITE.dawahEmail}</a> or call <a class="mm-link" href="${SITE.dawahPhoneHref}">${SITE.dawahPhone}</a> to schedule a tour of the mosque or to observe services for educational purposes.</p>
            </details>
            <details class="sl-details">
              <summary>How do I arrange a nikah or funeral service?${icon('plus', { size: 20 })}</summary>
              <p>Call the masjid at <a class="mm-link" href="${SITE.phoneHref}">${SITE.phone}</a>. Marriage services, including counseling and nikah, require a prior appointment with the Imam. The masjid also provides funeral services and guidance for proper Islamic burial.</p>
            </details>
            <details class="sl-details">
              <summary>Where can I find prayer times?${icon('plus', { size: 20 })}</summary>
              <p>The <a class="mm-link" href="/prayer-times/">prayer times page</a> shows today’s calculated begins and iqamah times and updates every day. Jumu’ah is Bayan <span data-live="jummah.bayan">${SITE.jummah.bayan}</span>, Arabic Khutbah <span data-live="jummah.khutbah">${SITE.jummah.khutbah}</span>.</p>
            </details>
          </div>
        </div>
      </div>
    </section>`;

  return {
    route: '/contact/',
    title: 'Contact & directions',
    description: 'Contact Masjid Al Madinah, Upper Darby Islamic Center — 201 S 69th Street, Upper Darby, PA 19082 · (610) 352-4313 · mam.udic@gmail.com. Directions, map and visiting hours.',
    body,
  };
}
