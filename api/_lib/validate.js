/**
 * Validation + sanitising for everything the admin panel can change.
 * Nothing from the request reaches the site without passing through here.
 */
export function cleanText(value, max = 240) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

export function cleanHref(value) {
  const s = cleanText(value, 200);
  if (!s) return '';
  if (s.startsWith('/') && !s.startsWith('//')) return s;
  if (/^https:\/\/[^\s]+$/i.test(s)) return s;
  return '';
}

export function toInt(value, min, max, fallback) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function sanitizeSite(input, previous) {
  const src = input && typeof input === 'object' ? input : {};
  const off = src.prayer?.offsets && typeof src.prayer.offsets === 'object' ? src.prayer.offsets : {};
  const iq = src.prayer?.iqamah && typeof src.prayer.iqamah === 'object' ? src.prayer.iqamah : {};
  const jum = src.jummah && typeof src.jummah === 'object' ? src.jummah : {};

  const offsets = {
    fajr: toInt(off.fajr, 0, 30, 1),
    sunrise: toInt(off.sunrise, 0, 30, 0),
    dhuhr: toInt(off.dhuhr, 0, 30, 6),
    asr: toInt(off.asr, 0, 30, 1),
    maghrib: toInt(off.maghrib, 0, 30, 3),
    isha: toInt(off.isha, 0, 30, 1),
  };
  const iqamah = {
    fajr: toInt(iq.fajr, 0, 1439, 390),
    dhuhr: toInt(iq.dhuhr, 0, 1439, 780),
    asr: toInt(iq.asr, 0, 1439, 930),
    isha: toInt(iq.isha, 0, 1439, 1170),
    maghribAfter: toInt(iq.maghribAfter, 0, 60, 3),
  };
  const jummah = {
    bayan: cleanText(jum.bayan, 12) || '12:30 PM',
    khutbah: cleanText(jum.khutbah, 12) || '1:10 PM',
  };

  const alertsIn = Array.isArray(src.alerts) ? src.alerts.slice(0, 6) : [];
  const seen = new Set();
  const alerts = [];
  alertsIn.forEach((a, i) => {
    const text = cleanText(a?.text, 240);
    if (!text) return;
    let id = cleanText(a?.id, 40).toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') || `alert-${i + 1}`;
    while (seen.has(id)) id = `${id}-${i + 1}`;
    seen.add(id);
    const until = /^\d{4}-\d{2}-\d{2}$/.test(String(a?.until || '')) ? String(a.until) : '';
    alerts.push({
      id,
      text,
      level: ['info', 'warning', 'urgent'].includes(a?.level) ? a.level : 'info',
      href: cleanHref(a?.href),
      active: !!a?.active,
      until,
    });
  });

  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    prayer: { offsets, iqamah },
    jummah,
    alerts,
    _admin: previous?._admin || {},
  };
}
