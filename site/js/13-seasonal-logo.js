/* CubelySource 1.1.7 — brand logo follows the active Appearance accent; Christmas keeps its seasonal mark. */
(() => {
  'use strict';
  const DATA_KEY = 'cubecoach_v1_data';
  const CHRISTMAS_LOGO = './christmas-logo.png';
  let lastAccent = '';
  let normalLogoDataUrl = '';

  function savedSettings() {
    try {
      const value = JSON.parse(localStorage.getItem(DATA_KEY) || 'null');
      return value?.settings && typeof value.settings === 'object' ? value.settings : {};
    } catch (_) { return {}; }
  }
  function savedTheme() { return savedSettings().christmasTheme === true; }
  function accentColour() {
    const value = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    return value || 'hsl(325 49% 71%)';
  }
  function accentedLogoDataUrl(colour) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="46" fill="#282626"/><g fill="${colour}"><path d="M176 60C111 60 58 113 58 178Q58 192 72 192H176Q190 192 190 178V74Q190 60 176 60Z"/><rect x="194" y="60" width="132" height="132" rx="16"/><rect x="58" y="196" width="132" height="132" rx="16"/><path d="M72 332H176Q190 332 190 346V450Q190 464 176 464C111 464 58 411 58 346Q58 332 72 332Z"/><rect x="194" y="332" width="132" height="132" rx="16"/></g><g fill="none" stroke="${colour}" stroke-width="2.5"><rect x="330" y="60" width="132" height="132" rx="16"/><rect x="194" y="196" width="132" height="132" rx="16"/><rect x="330" y="196" width="132" height="132" rx="16"/><rect x="330" y="332" width="132" height="132" rx="16"/></g></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  function switchLink(selector, href, type) {
    const link = document.querySelector(selector);
    if (!link) return;
    if (!link.dataset.originalHref) link.dataset.originalHref = link.getAttribute('href') || '';
    if (!link.dataset.originalType) link.dataset.originalType = link.getAttribute('type') || '';
    const nextHref = href || link.dataset.originalHref;
    if (nextHref && link.getAttribute('href') !== nextHref) link.setAttribute('href', nextHref);
    const nextType = type || link.dataset.originalType;
    if (nextType) link.setAttribute('type', nextType);
    else link.removeAttribute('type');
  }
  function apply(enabled = savedTheme()) {
    const seasonal = enabled === true;
    const colour = accentColour();
    if (colour !== lastAccent || !normalLogoDataUrl) {
      normalLogoDataUrl = accentedLogoDataUrl(colour);
      lastAccent = colour;
    }
    document.querySelectorAll('.brand-logo, .welcome-brand-logo, .welcome-mark, #brandMark').forEach(image => {
      const next = seasonal ? CHRISTMAS_LOGO : normalLogoDataUrl;
      if (image.getAttribute('src') !== next) image.setAttribute('src', next);
      image.classList.toggle('is-theme-coloured', !seasonal);
      image.classList.toggle('is-seasonal-logo', seasonal);
    });
    const favicon = seasonal ? './christmas-icon-192.png' : normalLogoDataUrl;
    switchLink('link[rel~="icon"]', favicon, seasonal ? 'image/png' : 'image/svg+xml');
    switchLink('link[rel="apple-touch-icon"]', seasonal ? './christmas-icon-180.png' : '', '');
    switchLink('link[rel="manifest"]', seasonal ? './manifest-christmas.webmanifest' : './manifest.webmanifest', '');
    document.documentElement.classList.toggle('christmas-logo-active', seasonal);
  }

  window.CubelySourceSeasonalLogo = { apply, refresh: () => apply(savedTheme()) };
  apply();
  window.addEventListener('storage', event => {
    if (event.key === DATA_KEY) apply();
  });
  if ('MutationObserver' in window && document.body) {
    let queued = false;
    const LOGO = '.brand-logo, .welcome-brand-logo, .welcome-mark, #brandMark';
    const addsLogo = node => node.nodeType === 1 && (node.matches?.(LOGO) || node.querySelector?.(LOGO));
    const observer = new MutationObserver(records => {
      if (queued || !records.some(record => [...record.addedNodes].some(addsLogo))) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; apply(); });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
