export default function admin() {
  const offset = (key, label) => `<label class="mm-field mm-field--num"><span>${label}</span>
            <input type="number" id="off-${key}" name="off-${key}" min="0" max="30" step="1" inputmode="numeric"></label>`;
  const iq = (key, label) => `<label class="mm-field"><span>${label}</span>
            <input type="time" id="iq-${key}" name="iq-${key}"></label>`;

  const body = `
    <section class="mm-admin">
      <div class="sl-container mm-admin__inner">
        <p class="mm-eyebrow">Masjid Al Madinah · Admin</p>
        <h1 class="mm-page-title">Control room</h1>
        <p class="mm-admin__lead">Change the prayer calculation, iqamah times, Jumu’ah times and the alert banner — no developer needed. Saved changes go live on the site within a minute.</p>

        <div class="mm-admin__card" id="admin-login">
          <h2 class="mm-heading-sm">Sign in</h2>
          <form id="login-form" novalidate>
            <label class="mm-field" for="login-password"><span>Admin password</span>
              <input type="password" id="login-password" name="password" autocomplete="current-password" required minlength="6">
            </label>
            <div class="mm-admin__actions">
              <button class="sl-btn sl-btn--primary sl-btn--md" type="submit" id="login-btn">Sign in</button>
              <span class="mm-admin__status" id="login-status" role="status" aria-live="polite"></span>
            </div>
          </form>
          <p class="mm-admin__note">Sessions last 8 hours in a secure http-only cookie. After 6 wrong tries the form locks for 10 minutes.</p>
        </div>

        <div class="mm-admin__panel" id="admin-panel" hidden>
          <div class="mm-admin__bar">
            <span class="mm-admin__meta" id="admin-updated"></span>
            <button class="sl-btn sl-btn--ghost sl-btn--sm" type="button" id="logout-btn">Sign out</button>
          </div>

          <form id="content-form" novalidate>
            <fieldset class="mm-admin__set">
              <legend>Alerts &amp; announcements</legend>
              <p class="mm-admin__hint">Shown as a banner under the header on every page. Tick <strong>Show</strong> to publish. An empty “Until” means no end date.</p>
              <div id="alerts-list" class="mm-admin__alerts"></div>
              <button class="sl-btn sl-btn--ghost sl-btn--sm" type="button" id="add-alert">+ Add alert</button>
            </fieldset>

            <fieldset class="mm-admin__set">
              <legend>Prayer time calculation — minutes added (ihtiyat)</legend>
              <p class="mm-admin__hint">Added to the calculated adhan time. The defaults (+1 / +6 / +1 / +3 / +1) reproduce the masjid’s published table.</p>
              <div class="mm-admin__grid6">
                ${offset('fajr', 'Fajr')}
                ${offset('sunrise', 'Sunrise')}
                ${offset('dhuhr', 'Zuhr')}
                ${offset('asr', 'Asr')}
                ${offset('maghrib', 'Maghrib')}
                ${offset('isha', 'Isha')}
              </div>
            </fieldset>

            <fieldset class="mm-admin__set">
              <legend>Iqamah times</legend>
              <div class="mm-admin__grid">
                ${iq('fajr', 'Fajr iqamah')}
                ${iq('dhuhr', 'Zuhr iqamah')}
                ${iq('asr', 'Asr iqamah')}
                ${iq('isha', 'Isha iqamah')}
                <label class="mm-field mm-field--num"><span>Maghrib iqamah — minutes after adhan</span>
                  <input type="number" id="iq-maghribAfter" name="iq-maghribAfter" min="0" max="60" step="1" inputmode="numeric"></label>
              </div>
            </fieldset>

            <fieldset class="mm-admin__set">
              <legend>Jumu’ah (Friday prayer)</legend>
              <div class="mm-admin__grid">
                <label class="mm-field"><span>Bayan time</span>
                  <input type="text" id="ju-bayan" name="ju-bayan" maxlength="12" placeholder="12:30 PM"></label>
                <label class="mm-field"><span>Arabic Khutbah time</span>
                  <input type="text" id="ju-khutbah" name="ju-khutbah" maxlength="12" placeholder="1:10 PM"></label>
              </div>
            </fieldset>

            <div class="mm-admin__actions">
              <button class="sl-btn sl-btn--primary sl-btn--md" type="submit" id="save-btn">Save &amp; publish</button>
              <span class="mm-admin__status" id="save-status" role="status" aria-live="polite"></span>
            </div>
          </form>

          <form id="password-form" class="mm-admin__set" novalidate>
            <legend>Change the admin password</legend>
            <div class="mm-admin__grid">
              <label class="mm-field"><span>Current password</span>
                <input type="password" id="pw-current" autocomplete="current-password" required></label>
              <label class="mm-field"><span>New password (10+ characters, no spaces)</span>
                <input type="password" id="pw-next" autocomplete="new-password" required minlength="10"></label>
              <label class="mm-field"><span>Repeat new password</span>
                <input type="password" id="pw-confirm" autocomplete="new-password" required minlength="10"></label>
            </div>
            <div class="mm-admin__actions">
              <button class="sl-btn sl-btn--ghost sl-btn--md" type="submit" id="pw-btn">Change password</button>
              <span class="mm-admin__status" id="pw-status" role="status" aria-live="polite"></span>
            </div>
          </form>
        </div>
      </div>
    </section>`;

  return {
    route: '/admin/',
    title: 'Admin',
    description: 'Admin panel for Masjid Al Madinah — prayer times, iqamah, Jumu’ah and alerts.',
    noindex: true,
    scripts: ['/assets/js/admin.js'],
    live: false,
    body,
  };
}
