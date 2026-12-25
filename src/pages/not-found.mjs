import { icon } from '../ui.mjs';

export default function notFound() {
  const body = `
    <section class="mm-page-hero mm-page-hero--center">
      <div class="sl-container">
        <p class="mm-eyebrow">404</p>
        <h1 class="sl-display mm-hero__title">Page not found</h1>
        <p class="mm-page-lead">The page you were looking for is not here. Try one of these instead:</p>
        <div class="mm-hero__cta mm-hero__cta--center">
          <a class="sl-btn sl-btn--primary sl-btn--md" href="/">Home${icon('arrow', { size: 18 })}</a>
          <a class="sl-btn sl-btn--ghost sl-btn--md" href="/prayer-times/">Prayer times</a>
          <a class="sl-btn sl-btn--ghost sl-btn--md" href="/contact/">Contact</a>
        </div>
      </div>
    </section>`;

  return {
    route: '/404.html',
    title: 'Page not found',
    description: 'Page not found — Masjid Al Madinah, Upper Darby Islamic Center.',
    body,
    noindex: true,
  };
}
