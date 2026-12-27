// Mesure de fréquentation commune aux quatre pages publiques de John Frizon Immo.
(function () {
  'use strict';
  if (window.jfiConsent) return;

  const measurementId = 'G-VGW1467GE7';
  const key = 'jfi-consent-v2';
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  let loaded = false;
  let returnTo = null;

  document.body.insertAdjacentHTML('beforeend', `
  <style>
    .jfi-consent{box-sizing:border-box;position:fixed;max-height:85vh;overflow:auto;left:16px;right:16px;bottom:16px;z-index:1000;max-width:560px;margin:0 auto;background:#fff;color:#011d41;border-radius:20px;box-shadow:0 12px 40px rgba(1,29,65,.25);padding:22px 22px 18px;font-family:'Inter',Arial,sans-serif;font-size:13px;line-height:1.6}
    .jfi-consent[hidden]{display:none}
    .jfi-consent h2{font-family:'Instrument Sans',Arial,sans-serif;font-size:17px;line-height:1.3;letter-spacing:normal;font-weight:600;margin:0 0 6px}
    .jfi-consent p{font:inherit;margin:0 0 14px;color:#4b5868}
    .jfi-consent a{color:#011d41;text-decoration:underline}
    .jfi-consent-actions{display:flex;gap:10px}
    .jfi-consent-actions button{flex:1;min-height:44px;border-radius:999px;border:1.5px solid #011d41;font:600 13px 'Inter',Arial,sans-serif;cursor:pointer;background:#011d41;color:#fff}
    .jfi-consent-actions button:focus-visible{outline:3px solid #8fb3ff;outline-offset:2px}
  </style>
  <div class="jfi-consent" id="jfi-consent" role="dialog" aria-modal="false" aria-labelledby="jfi-consent-title" hidden>
    <h2 id="jfi-consent-title">Vos choix en matière de cookies</h2>
    <p>Avec votre accord, John Frizon utilise Google Analytics pour mesurer la fréquentation du site et savoir quelles pages sont consultées. Refuser n’empêche pas d’utiliser le site. Vous pouvez changer d’avis à tout moment via « Gérer les cookies » en bas de page. <a href="politique-confidentialite.html#cookies">En savoir plus</a></p>
    <div class="jfi-consent-actions">
      <button type="button" data-consent="denied">Refuser</button>
      <button type="button" data-consent="granted">Accepter</button>
    </div>
  </div>
  `);
  const box = document.getElementById('jfi-consent');

  function validChoice(raw) {
    const record = JSON.parse(raw);
    if (!record || !Number.isFinite(record.t)) return null;
    const age = Date.now() - record.t;
    if (age < 0 || age >= lifetime) return null;
    return ['granted', 'denied'].includes(record.c) ? record.c : null;
  }

  function read() {
    try {
      const current = localStorage.getItem(key);
      if (current !== null) return validChoice(current);
      // Conserver les refus. Demander un nouvel accord pour la nouvelle destination.
      return validChoice(localStorage.getItem('jfi-consent-v1')) === 'denied' ? 'denied' : null;
    } catch { return null; }
  }

  function start() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
    gtag('config', measurementId, { cookie_expires: lifetime / 1000, cookie_update: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(script);
  }

  function stop() {
    window['ga-disable-' + measurementId] = true;
    location.reload();
  }

  function sync() {
    const choice = read();
    box.hidden = choice !== null;
    if (choice === 'granted') start();
    else if (loaded) stop();
  }

  function open() {
    returnTo = document.activeElement;
    box.hidden = false;
    box.querySelector('button').focus();
  }

  box.addEventListener('click', function (event) {
    const button = event.target.closest('[data-consent]');
    if (!button) return;
    const choice = button.getAttribute('data-consent');
    if (choice !== 'granted' && choice !== 'denied') return;
    try { localStorage.setItem(key, JSON.stringify({ c: choice, t: Date.now() })); } catch {}
    box.hidden = true;
    if (returnTo) returnTo.focus();
    if (choice === 'granted') start();
    else if (loaded) stop();
  });

  window.jfiConsent = { open, get: read };
  document.querySelectorAll('[data-jfi-settings]').forEach(button => button.addEventListener('click', open));
  window.addEventListener('storage', event => { if (!event.key || event.key === key) sync(); });
  window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
  sync();
})();
