/**
 * Night-sky canvas for the hero: drifting stars, soft twinkle, rare shooting star.
 * Pauses when the hero is off-screen or the tab is hidden. No-op with reduced motion.
 */
(() => {
  const canvas = document.querySelector('[data-stars]');
  if (!canvas || !canvas.getContext) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let stars = [];
  let shooting = null;
  let raf = 0;
  let onScreen = true;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(200, Math.max(46, Math.round((w * h) / 11000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.2 + 0.25,
      a: Math.random() * 0.55 + 0.28,
      ph: Math.random() * Math.PI * 2,
      sp: Math.random() * 0.9 + 0.35,
      drift: Math.random() * 0.05 + 0.012,
    }));
  }

  function frame(now) {
    if (!onScreen || document.hidden) {
      raf = 0;
      return;
    }
    const t = now * 0.001;
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      s.y -= s.drift;
      if (s.y < -3) {
        s.y = h + 3;
        s.x = Math.random() * w;
      }
      const alpha = s.a * (0.62 + 0.38 * Math.sin(t * s.sp + s.ph));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(236, 220, 184, ${alpha.toFixed(3)})`;
      ctx.fill();
      if (s.r > 1.05) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230, 194, 122, ${(alpha * 0.1).toFixed(3)})`;
        ctx.fill();
      }
    }

    if (!shooting && Math.random() < 0.002) {
      shooting = {
        x: w * (0.25 + Math.random() * 0.55),
        y: h * (0.05 + Math.random() * 0.4),
        len: 110 + Math.random() * 80,
        dx: 1,
        dy: 0.5,
        life: 0,
      };
    }
    if (shooting) {
      shooting.life += 1;
      const k = shooting.life / 42;
      const x = shooting.x + shooting.dx * shooting.len * k;
      const y = shooting.y + shooting.dy * shooting.len * k;
      const x0 = x - shooting.dx * shooting.len * 0.45;
      const y0 = y - shooting.dy * shooting.len * 0.45;
      const grad = ctx.createLinearGradient(x0, y0, x, y);
      grad.addColorStop(0, 'rgba(230, 194, 122, 0)');
      grad.addColorStop(1, `rgba(246, 232, 200, ${(0.85 * (1 - k)).toFixed(3)})`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x, y);
      ctx.stroke();
      if (k >= 1) shooting = null;
    }

    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
  }

  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        onScreen = entries[0].isIntersecting;
        if (onScreen) start();
      },
      { threshold: 0 }
    ).observe(canvas);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });
  start();
})();
