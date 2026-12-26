/**
 * Masjid Al Madinah — motion layer
 * GSAP 3 + ScrollTrigger + Lenis (all self-hosted in /assets/vendor)
 *
 * Everything is progressive: if GSAP fails to load, or the visitor prefers
 * reduced motion, the page stays fully readable and static.
 */
(() => {
  const doc = document.documentElement;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const LenisCtor = window.Lenis;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'power3.out', duration: 0.85 });

  const q = (s, r = document) => r.querySelector(s);
  const qa = (s, r = document) => Array.from(r.querySelectorAll(s));

  if (reduce) {
    doc.classList.add('mm-reduced');
    qa('[data-loader]').forEach((l) => l.remove());
    return;
  }

  doc.classList.add('mm-motion');
  window.mmMotion = { gsap, ScrollTrigger, lenis: null };

  /* ------------------------------------------------------------------ */
  /* Lenis smooth scroll (desktop pointers only — touch stays native)   */
  /* ------------------------------------------------------------------ */
  if (LenisCtor && finePointer) {
    try {
      const lenis = new LenisCtor({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.95, anchors: true });
      window.mmMotion.lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } catch (err) {
      /* native scroll is a perfectly fine fallback */
    }
  }

  /* ------------------------------------------------------------------ */
  /* Word splitting                                                      */
  /* ------------------------------------------------------------------ */
  function splitWords(el) {
    if (!el || el.dataset.mmSplit === '1') return [];
    const text = (el.textContent || '').trim();
    if (!text) return [];
    el.setAttribute('aria-label', text);
    el.textContent = '';
    el.classList.add('mm-split');
    const words = text.split(/\s+/);
    words.forEach((word, i) => {
      const mask = document.createElement('span');
      mask.className = 'mm-w';
      mask.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('span');
      inner.className = 'mm-wi';
      inner.textContent = word;
      mask.appendChild(inner);
      el.appendChild(mask);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    el.dataset.mmSplit = '1';
    return qa('.mm-wi', el);
  }

  /* ------------------------------------------------------------------ */
  /* Hero intro                                                          */
  /* ------------------------------------------------------------------ */
  const hero = q('[data-hero]');

  function heroIntro() {
    if (!hero) return null;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('[data-hero-chip]', { y: 18, autoAlpha: 0, duration: 0.7 }, 0.05)
      .from('[data-hero-salam]', { y: 18, autoAlpha: 0, duration: 0.9 }, 0.12)
      .from('[data-hero-line] .mm-line-in', { yPercent: 118, duration: 1.15, stagger: 0.09 }, 0.2)
      .from('[data-hero-second]', { y: 36, autoAlpha: 0, duration: 1.1 }, 0.42)
      .from('[data-hero-lead]', { y: 24, autoAlpha: 0, duration: 0.95 }, 0.56)
      .from('[data-hero-cta] > *', { y: 20, autoAlpha: 0, stagger: 0.09, duration: 0.8 }, 0.68)
      .from('[data-hero-note]', { autoAlpha: 0, duration: 0.7 }, 0.84)
      .fromTo('[data-hero-arch]', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3 }, 0.24)
      .from('[data-hero-arch] img', { scale: 1.22, duration: 1.7 }, 0.24)
      .from('[data-hero-ring]', { scale: 0.82, rotate: -50, autoAlpha: 0, duration: 1.45 }, 0.3)
      .from('[data-hero-float]', { y: 28, autoAlpha: 0, stagger: 0.12, duration: 0.9 }, 0.86)
      .from('[data-hero-strip]', { y: 30, autoAlpha: 0, duration: 1.05 }, 0.92)
      .fromTo('.hr-strip__times li', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.5 }, 1.15)
      .from('[data-scroll-cue]', { autoAlpha: 0, y: -8, duration: 0.6 }, 1.2);
    gsap.to('[data-hero-ring]', { rotate: 360, duration: 90, repeat: -1, ease: 'none', delay: 1.6 });
    return tl;
  }

  /* ------------------------------------------------------------------ */
  /* Preloader (once per session)                                        */
  /* ------------------------------------------------------------------ */
  const loader = q('[data-loader]');
  let seen = false;
  try { seen = sessionStorage.getItem('mm-intro') === '1'; } catch (err) { /* private mode */ }

  if (loader && !seen) {
    doc.classList.add('mm-loading');
    const bar = q('[data-loader-bar]', loader);
    const done = () => {
      try { sessionStorage.setItem('mm-intro', '1'); } catch (err) { /* ignore */ }
      doc.classList.remove('mm-loading');
      loader.remove();
      ScrollTrigger.refresh();
    };
    const safety = window.setTimeout(() => { if (document.body.contains(loader)) { done(); heroIntro(); } }, 3500);
    const tl = gsap.timeline({
      onComplete: () => { window.clearTimeout(safety); done(); },
    });
    tl.to(bar, { scaleX: 1, duration: 0.7, ease: 'power2.inOut' })
      .add(() => heroIntro(), '>-0.05')
      .to('.mm-loader__inner', { y: -18, autoAlpha: 0, duration: 0.45, ease: 'power2.in' })
      .to(loader, { yPercent: -100, duration: 0.85, ease: 'expo.inOut' }, '-=0.15');
  } else {
    if (loader) loader.remove();
    heroIntro();
  }

  /* ------------------------------------------------------------------ */
  /* Scroll progress bar + header behaviour                              */
  /* ------------------------------------------------------------------ */
  const progress = q('[data-progress]');
  if (progress) {
    gsap.to(progress, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  }

  const header = q('[data-header]');
  if (header) {
    let hidden = false;
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll();
        header.classList.toggle('is-scrolled', y > 24);
        const shouldHide = self.direction === 1 && y > 420;
        if (shouldHide !== hidden) {
          hidden = shouldHide;
          gsap.to(header, { yPercent: hidden ? -115 : 0, duration: 0.45, ease: 'power3.out', overwrite: true });
        }
      },
    });
  }

  /* ------------------------------------------------------------------ */
  /* Hero exit scrub                                                     */
  /* ------------------------------------------------------------------ */
  if (hero) {
    gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1 } })
      .to('[data-hero-copy]', { y: -70, autoAlpha: 0.12, ease: 'none' }, 0)
      .to('[data-hero-media]', { y: -34, ease: 'none' }, 0)
      .to('[data-hero-bg]', { y: 60, ease: 'none' }, 0);
  }

  /* ------------------------------------------------------------------ */
  /* Word-by-word headings                                               */
  /* ------------------------------------------------------------------ */
  qa('[data-motion-text="words"]').forEach((el) => {
    const words = splitWords(el);
    if (!words.length) return;
    gsap.set(words, { yPercent: 112, autoAlpha: 0 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(words, { yPercent: 0, autoAlpha: 1, duration: 0.95, ease: 'power4.out', stagger: 0.04 }),
    });
  });

  /* ------------------------------------------------------------------ */
  /* Scroll reveals                                                      */
  /* ------------------------------------------------------------------ */
  qa('[data-reveal]').forEach((el) => {
    gsap.set(el, { autoAlpha: 0, y: 26 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.95, ease: 'power4.out', delay: Number(el.dataset.revealDelay || 0), overwrite: true }),
    });
  });

  const rises = qa('.sl-rise:not([data-reveal])');
  if (rises.length) {
    gsap.set(rises, { autoAlpha: 0, y: 30 });
    ScrollTrigger.batch(rises, {
      start: 'top 89%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power4.out', stagger: 0.07, overwrite: true }),
    });
  }

  /* ------------------------------------------------------------------ */
  /* Counters                                                            */
  /* ------------------------------------------------------------------ */
  const numberFormat = new Intl.NumberFormat('en-US');
  qa('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    if (!Number.isFinite(end)) return;
    const start = Number(el.dataset.countFrom || 0);
    const state = { v: start };
    const plain = el.dataset.countFormat === 'plain';
    const render = () => { el.textContent = plain ? String(Math.round(state.v)) : numberFormat.format(Math.round(state.v)); };
    render();
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => gsap.to(state, { v: end, duration: 1.7, ease: 'power3.out', onUpdate: render }),
    });
  });

  /* ------------------------------------------------------------------ */
  /* Horizontal film (pinned on desktop, native scroll on touch)        */
  /* ------------------------------------------------------------------ */
  const film = q('[data-hscroll]');
  const filmTrack = q('[data-hscroll-track]');
  if (film && filmTrack) {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const distance = () => Math.max(0, filmTrack.scrollWidth - window.innerWidth + 56);
      const tween = gsap.to(filmTrack, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: film,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.75}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        if (tween.scrollTrigger) tween.scrollTrigger.kill();
        tween.kill();
        gsap.set(filmTrack, { clearProps: 'transform' });
      };
    });
  }

  /* ------------------------------------------------------------------ */
  /* Hover: spotlight + tilt + magnetic                                  */
  /* ------------------------------------------------------------------ */
  if (finePointer) {
    qa('[data-tilt]').forEach((el) => {
      const strength = Number(el.dataset.tilt || 5);
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.55, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.55, ease: 'power3.out' });
      gsap.set(el, { transformPerspective: 900 });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry(px * strength * 2);
        rx(-py * strength * 2);
        el.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
        el.style.setProperty('--my', `${(py + 0.5) * 100}%`);
      });
      el.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });

    qa('[data-magnetic]').forEach((el) => {
      const strength = Number(el.dataset.magnetic || 0.16);
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * strength);
        yTo((e.clientY - r.top - r.height / 2) * strength);
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Hero background follows the pointer, barely                         */
  /* ------------------------------------------------------------------ */
  const heroBg = q('[data-hero-bg]');
  if (hero && heroBg && finePointer) {
    const layers = qa('.mm-blob', heroBg).map((el, i) => ({
      x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3.out' }),
      depth: 0.022 + i * 0.012,
    }));
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      layers.forEach((l) => { l.x(x * l.depth); l.y(y * l.depth); });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Keep trigger positions honest                                       */
  /* ------------------------------------------------------------------ */
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 220);
  });
})();
