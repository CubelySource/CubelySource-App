/* CubelySource 1.1.4 prototype — consistent page arrival transition. */
(() => {
  'use strict';
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const apply = () => document.body?.classList.add('cubely-page-arrive');
  if (document.body) apply();
  else document.addEventListener('DOMContentLoaded', apply, { once: true });
})();
