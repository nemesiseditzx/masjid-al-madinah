/**
 * Prayer times for Masjid Al Madinah — Upper Darby, PA.
 *
 * Method: ISNA (Fajr 15°, Isha 15°) with Hanafi Asr (shadow factor 2),
 * plus the small ihtiyat the masjid adds to Dhuhr (+6 min), Asr (+1 min)
 * and Maghrib (+3 min). With those offsets this module reproduces the
 * masjid's published table for 25 December 2026 exactly:
 *   Fajr 6:00, Sunrise 7:21, Zuhr 12:07, Asr 3:02, Maghrib 4:44, Isha 6:03.
 *
 * No dependencies. Works in Node (ESM import) and in the browser.
 */

export const LOCATION = Object.freeze({
  lat: 39.9576,
  lng: -75.2588,
  tz: 'America/New_York',
  city: 'Upper Darby, PA',
});

export const CALC = Object.freeze({
  fajrAngle: 15,
  ishaAngle: 15,
  asrFactor: 2,
  sunriseAngle: 0.833,
  offsets: { fajr: 1, sunrise: 0, dhuhr: 6, asr: 1, maghrib: 3, isha: 1 },
  // Fixed iqamah (minutes after midnight, America/New_York)
  iqamahFixed: { fajr: 6 * 60 + 30, dhuhr: 13 * 60, asr: 15 * 60 + 30, isha: 19 * 60 + 30 },
  // Maghrib iqamah is 3 minutes after the adhan, as published
  maghribIqamahAfter: 3,
});

export const PRAYER_ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
export const PRAYER_NAMES = Object.freeze({
  fajr: 'Fajr',
  sunrise: 'Sunrise',
  dhuhr: 'Zuhr',
  asr: 'Asr',
  maghrib: 'Maghrib',
  isha: 'Isha',
});

const DEG = Math.PI / 180;
const sin = (d) => Math.sin(d * DEG);
const cos = (d) => Math.cos(d * DEG);
const tan = (d) => Math.tan(d * DEG);
const asin = (x) => Math.asin(x) / DEG;
const acos = (x) => Math.acos(x) / DEG;
const atan2 = (y, x) => Math.atan2(y, x) / DEG;
const fixAngle = (a) => ((a % 360) + 360) % 360;
const fixHour = (h) => ((h % 24) + 24) % 24;

/** Julian day at 0h UT for a Gregorian date. */
export function julianDay(y, m, d) {
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
}

/** Sun declination (degrees) and equation of time (hours) for a Julian day. */
export function sunPosition(jd) {
  const D = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * D);
  const q = fixAngle(280.459 + 0.98564736 * D);
  const L = fixAngle(q + 1.915 * sin(g) + 0.02 * sin(2 * g));
  const e = 23.439 - 0.00000036 * D;
  const ra = fixHour(atan2(cos(e) * sin(L), cos(L)) / 15);
  const decl = asin(sin(e) * sin(L));
  let eqt = q / 15 - ra;
  eqt = ((eqt + 12) % 24 + 24) % 24 - 12;
  return { decl, eqt };
}

/**
 * Raw UTC hours for each prayer on a Gregorian date (no offsets applied).
 * @returns {{fajr:number,sunrise:number,dhuhr:number,asr:number,maghrib:number,isha:number}}
 */
export function computeUtcHours(y, m, d, loc = LOCATION, calc = CALC) {
  const jd = julianDay(y, m, d) - loc.lng / (15 * 24);
  const { decl, eqt } = sunPosition(jd + 0.5);
  const dhuhr = 12 - loc.lng / 15 - eqt;

  const hourAngle = (angle) => {
    const c = (-sin(angle) - sin(loc.lat) * sin(decl)) / (cos(loc.lat) * cos(decl));
    if (c > 1 || c < -1) return NaN;
    return acos(c) / 15;
  };

  const riseSet = hourAngle(calc.sunriseAngle);
  const asrAngle = -atan2(1, calc.asrFactor + tan(Math.abs(loc.lat - decl)));
  const asrAngleHours = hourAngle(asrAngle);
  const fajrHours = hourAngle(calc.fajrAngle);
  const ishaHours = hourAngle(calc.ishaAngle);

  return {
    fajr: dhuhr - fajrHours,
    sunrise: dhuhr - riseSet,
    dhuhr,
    asr: dhuhr + asrAngleHours,
    maghrib: dhuhr + riseSet,
    isha: dhuhr + ishaHours,
  };
}

/** Wall-clock parts of a UTC instant in a given IANA time zone. */
export function zonedParts(date, tz) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
    weekday: 'long',
  });
  const parts = {};
  for (const p of fmt.formatToParts(date)) parts[p.type] = p.value;
  return {
    y: Number(parts.year),
    m: Number(parts.month),
    d: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second),
    weekday: parts.weekday,
  };
}

/** Current wall-clock minutes (may be fractional) in a time zone. */
export function zonedNowMinutes(date = new Date(), tz = LOCATION.tz) {
  const p = zonedParts(date, tz);
  return p.hour * 60 + p.minute + p.second / 60;
}

/** Convert a UTC decimal hour on a given date to wall-clock minutes in tz. */
export function utcHourToZonedMinutes(utcHours, y, m, d, tz) {
  const ms = Date.UTC(y, m - 1, d) + utcHours * 3600 * 1000;
  const p = zonedParts(new Date(ms), tz);
  return p.hour * 60 + p.minute;
}

export function formatTime(minutes) {
  const total = ((Math.round(minutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(total / 60);
  const mm = total % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mm).padStart(2, '0')} ${suffix}`;
}

export function formatGrade(minutes) {
  const total = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

/** Hijri date using the tabular Islamic calendar (matches the masjid's site). */
export function hijriDate(date, tz = LOCATION.tz) {
  const p = zonedParts(date, tz);
  const noon = new Date(Date.UTC(p.y, p.m - 1, p.d, 12));
  const parts = new Intl.DateTimeFormat('en-u-ca-islamic-civil', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).formatToParts(noon);
  const get = (t) => parts.find((x) => x.type === t)?.value ?? '';
  return `${get('day')} ${get('month')} ${get('year').replace(/\D/g, '')} AH`;
}

/**
 * Full schedule for one day.
 * @param {Date} [now]
 */
export function getPrayerTimes(now = new Date(), loc = LOCATION, calc = CALC) {
  const p = zonedParts(now, loc.tz);
  const utc = computeUtcHours(p.y, p.m, p.d, loc, calc);

  const times = {};
  for (const key of PRAYER_ORDER) {
    const mins = utcHourToZonedMinutes(utc[key] + (calc.offsets[key] || 0) / 60, p.y, p.m, p.d, loc.tz);
    times[key] = { key, name: PRAYER_NAMES[key], beginsMin: mins, begins: formatTime(mins), iqamahMin: null, iqamah: null };
  }
  times.fajr.iqamahMin = calc.iqamahFixed.fajr;
  times.dhuhr.iqamahMin = calc.iqamahFixed.dhuhr;
  times.asr.iqamahMin = calc.iqamahFixed.asr;
  times.isha.iqamahMin = calc.iqamahFixed.isha;
  times.maghrib.iqamahMin = times.maghrib.beginsMin + calc.maghribIqamahAfter;
  for (const key of ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']) {
    times[key].iqamah = formatTime(times[key].iqamahMin);
  }

  const nowMin = p.hour * 60 + p.minute + p.second / 60;
  const dayOfWeek = p.weekday;
  const gregorian = new Intl.DateTimeFormat('en-US', {
    timeZone: loc.tz,
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(now);
  const iso = `${p.y}-${String(p.m).padStart(2, '0')}-${String(p.d).padStart(2, '0')}`;

  return {
    iso,
    weekday: dayOfWeek,
    gregorian,
    hijri: hijriDate(now, loc.tz),
    times,
    list: PRAYER_ORDER.map((k) => times[k]),
    nowMin,
    next: nextPrayer(times, nowMin),
  };
}

/**
 * The next iqamah (or tomorrow's Fajr iqamah once Isha has passed).
 * @param {Record<string, {iqamahMin: number|null}>} times
 * @param {number} nowMin minutes after midnight in the masjid's time zone
 */
export function nextPrayer(times, nowMin, calc = CALC) {
  const order = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  for (const key of order) {
    const at = times[key]?.iqamahMin;
    if (at != null && at > nowMin) {
      return { key, name: PRAYER_NAMES[key], kind: 'iqamah', atMin: at, at: formatTime(at), inMin: at - nowMin, tomorrow: false };
    }
  }
  const fajr = calc.iqamahFixed.fajr;
  return {
    key: 'fajr',
    name: 'Fajr',
    kind: 'iqamah',
    atMin: fajr,
    at: formatTime(fajr),
    inMin: 1440 - nowMin + fajr,
    tomorrow: true,
  };
}

/** mm:ss countdown text from a number of minutes (fractional). */
export function countdownText(minutes) {
  const totalSec = Math.max(0, Math.round(minutes * 60));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h} h ${String(m).padStart(2, '0')} min`;
  if (m > 0) return `${m} min ${String(s).padStart(2, '0')} s`;
  return `${s}s`;
}


/**
 * Merge editable settings (data/site.json › prayer) onto the built-in defaults.
 * Used by the build (bakes current values into the HTML) and by site.js
 * (applies changes live, without a rebuild).
 */
export function calcWithSettings(settings = {}) {
  const offsets = { ...CALC.offsets, ...(settings && settings.offsets ? settings.offsets : {}) };
  const iq = (settings && settings.iqamah) || {};
  const iqamahFixed = {
    ...CALC.iqamahFixed,
    ...(Number.isFinite(iq.fajr) ? { fajr: iq.fajr } : {}),
    ...(Number.isFinite(iq.dhuhr) ? { dhuhr: iq.dhuhr } : {}),
    ...(Number.isFinite(iq.asr) ? { asr: iq.asr } : {}),
    ...(Number.isFinite(iq.isha) ? { isha: iq.isha } : {}),
  };
  return {
    ...CALC,
    offsets,
    iqamahFixed,
    maghribIqamahAfter: Number.isFinite(iq.maghribAfter) ? iq.maghribAfter : CALC.maghribIqamahAfter,
  };
}
