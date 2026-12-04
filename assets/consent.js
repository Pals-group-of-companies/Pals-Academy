/* Pals Academy cookie choice. Google Analytics (Google tag GTM-5KR89FJZ) loads only after "Accept analytics". */
(function () {
  var KEY = 'pa-cookie-consent', d = document;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load() {
    if (window.__paGtm) return; window.__paGtm = 1;
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); }; window.gtag('js', new Date());
    var s = d.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-5KR89FJZ'; d.head.appendChild(s);
  }
  function clear() {
    d.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) { d.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'; d.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.' + location.hostname.replace(/^www\./, ''); }
    });
  }
  var box;
  function hide() { if (box) { box.remove(); box = null; } }
  function show() {
    if (box) return;
    box = d.createElement('div');
    box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Cookie notice');
    box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:680px;margin:0 auto;background:#fff;color:#13234A;border:1px solid #E9E4D9;border-radius:18px;padding:16px 18px;box-shadow:0 18px 40px -18px rgba(19,35,74,.45);font:15px/1.5 inherit;display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center';
    var p = d.createElement('p'); p.style.cssText = 'margin:0;flex:1 1 280px';
    p.innerHTML = 'We would like to use Google Analytics to understand our visitors and how they use the site, so we can serve you better. It sets cookies and is off unless you accept. See our <a href="/cookies" style="color:#B81F2D">cookie policy</a>.';
    var row = d.createElement('div'); row.style.cssText = 'display:flex;gap:10px';
    function btn(label, v, primary) {
      var b = d.createElement('button'); b.type = 'button'; b.textContent = label;
      b.style.cssText = 'font:inherit;font-weight:600;border-radius:999px;padding:10px 18px;cursor:pointer;border:1.5px solid #13234A;' + (primary ? 'background:#13234A;color:#fff' : 'background:#fff;color:#13234A');
      b.addEventListener('click', function () { set(v); hide(); if (v === 'analytics') load(); else clear(); });
      return b;
    }
    row.appendChild(btn('No thanks', 'essential', false)); row.appendChild(btn('Accept analytics', 'analytics', true));
    box.appendChild(p); box.appendChild(row); d.body.appendChild(box);
    var f = box.querySelector('button'); if (f) f.focus();
  }
  function init() {
    if (get() === 'analytics') load(); else if (!get()) show();
    d.querySelectorAll('[data-cookie-settings]').forEach(function (b) { b.addEventListener('click', show); });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
