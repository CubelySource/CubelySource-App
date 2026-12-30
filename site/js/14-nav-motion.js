/* CubelySource 1.1.4 — animated navigation with no full-page refresh between app sections. */
(() => {
  'use strict';
  const nav = document.getElementById('nav');
  const links = nav ? [...nav.querySelectorAll('[data-tab]')] : [];

  // Mobile header tools are tucked into one accessible popover instead of
  // wrapping the desktop toolbar into several rows on narrow screens.
  const mobileToolsToggle = document.getElementById('mobileToolsToggle');
  const mobileToolsBar = mobileToolsToggle?.closest('.topbar');
  const closeMobileTools = () => {
    mobileToolsBar?.classList.remove('mobile-tools-open');
    mobileToolsToggle?.setAttribute('aria-expanded', 'false');
  };
  if (mobileToolsToggle && mobileToolsBar) {
    mobileToolsToggle.addEventListener('click', () => {
      const open = mobileToolsBar.classList.toggle('mobile-tools-open');
      mobileToolsToggle.setAttribute('aria-expanded', String(open));
    });
    mobileToolsBar.querySelector('.top-actions')?.addEventListener('click', event => {
      if (event.target.closest('button, a')) closeMobileTools();
    });
    document.addEventListener('click', event => {
      if (!mobileToolsBar.contains(event.target)) closeMobileTools();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMobileTools();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMobileTools();
    }, { passive: true });
  }
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const routeByFile = {
    'index.html': 'Timer', 'stats.html': 'Stats', 'challenges.html': 'Challenges', 'social.html': 'Social', 'practice.html': 'Practice',
    'learn.html': 'Learn', 'algorithms.html': 'Algorithms', 'history.html': 'History'
  };
  let active = null;
  const navForPath = () => {
    const file = location.pathname.split('/').pop() || 'index.html';
    const mapped = routeByFile[file];
    return links.find(link => link.dataset.tab === (mapped === 'Learn' || mapped === 'Algorithms' ? 'Practice' : mapped)) || null;
  };
  function moveTo(link, animate = true) {
    if (!nav || !link) { nav?.classList.remove('nav-indicator-visible'); return; }
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    nav.style.setProperty('--nav-indicator-x', `${Math.round(linkRect.left - navRect.left)}px`);
    nav.style.setProperty('--nav-indicator-width', `${Math.round(linkRect.width)}px`);
    nav.classList.toggle('nav-indicator-animate', animate && !reducedMotion);
    nav.classList.add('nav-indicator-visible');
  }
  function syncNav(animate = false) {
    if (!nav) return;
    active = navForPath();
    links.forEach(link => {
      const selected = link === active;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    moveTo(active, animate);
    nav.classList.remove('nav-page-changing');
  }
  syncNav(false);
  requestAnimationFrame(() => requestAnimationFrame(() => nav?.classList.add('nav-indicator-ready')));

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank' || link.hasAttribute('download')) return;
    let url;
    try { url = new URL(link.href, location.href); } catch (_) { return; }
    if (url.origin !== location.origin) return;
    const file = url.pathname.split('/').pop() || 'index.html';
    const pageName = routeByFile[file];
    if (!pageName || typeof window.CubelySourceNavigate !== 'function') return;
    event.preventDefault();
    const navLink = link.closest('#nav [data-tab]');
    if (navLink && navLink.dataset.tab === 'Social' && document.body.dataset.page === 'Social') {
      const behavior = reducedMotion ? 'instant' : 'smooth';
      window.scrollTo({ top: 0, behavior });
      document.getElementById('app')?.scrollTo({ top: 0, behavior });
      return;
    }
    if (navLink && navLink === active) {
      navLink.animate?.([{transform:'scale(1)'},{transform:'scale(.96)'},{transform:'scale(1)'}], {duration: reducedMotion ? 1 : 190, easing:'ease-out'});
      return;
    }
    if (navLink) {
      // The icon itself transitions from its current transform; do not restart a keyframe
      // animation from a smaller offset, which made the active icon appear to jump.
      moveTo(navLink, true);
      nav?.classList.add('nav-page-changing');
    }
    const href = url.pathname + url.search + url.hash;
    const delay = navLink && !reducedMotion ? 115 : 0;
    window.setTimeout(() => window.CubelySourceNavigate(pageName, href), delay);
  });

  window.addEventListener('cubely:pagechange', () => { closeMobileTools(); syncNav(true); });
  window.addEventListener('resize', () => moveTo(navForPath(), false), {passive:true});
  window.addEventListener('pageshow', () => syncNav(false));
})();
