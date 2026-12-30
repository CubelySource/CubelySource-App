'use strict';
;
window.CubelySourceConfig = Object.freeze({ configured: false });
window.CubelySourceSupabase = null;
window.CubelySourceAccess = { ready: true, plus: true, temporary: false, permanent: true, source: 'app' };
window.CubelySourceRefreshAccess = async () => window.CubelySourceAccess;
;
/* 00-jperm-algorithms */
/* J Perm 3x3 OLL + PLL reference algorithms. See ALGORITHM_SOURCES.txt. */
window.CUBECOACH_JPERM_ALGS = [{"id":"jperm-oll-01","title":"OLL 1","group":"Dot","goal":"oll","algs":["R U2 R2 F R F' U2 R' F R F'"]},{"id":"jperm-oll-02","title":"OLL 2","group":"Dot","goal":"oll","algs":["r U r' U2 r U2 R' U2 R U' r'"]},{"id":"jperm-oll-03","title":"OLL 3","group":"Dot","goal":"oll","algs":["r' R2 U R' U r U2 r' U M'"]},{"id":"jperm-oll-04","title":"OLL 4","group":"Dot","goal":"oll","algs":["M U' r U2 r' U' R U' R' M'"]},{"id":"jperm-oll-05","title":"OLL 5","group":"Square Shape","goal":"oll","algs":["l' U2 L U L' U l"]},{"id":"jperm-oll-06","title":"OLL 6","group":"Square Shape","goal":"oll","algs":["r U2 R' U' R U' r'"]},{"id":"jperm-oll-07","title":"OLL 7","group":"Small Lightning Bolt","goal":"oll","algs":["r U R' U R U2 r'"]},{"id":"jperm-oll-08","title":"OLL 8","group":"Small Lightning Bolt","goal":"oll","algs":["l' U' L U' L' U2 l"]},{"id":"jperm-oll-09","title":"OLL 9","group":"Fish Shape","goal":"oll","algs":["R U R' U' R' F R2 U R' U' F'"]},{"id":"jperm-oll-10","title":"OLL 10","group":"Fish Shape","goal":"oll","algs":["R U R' U R' F R F' R U2 R'"]},{"id":"jperm-oll-11","title":"OLL 11","group":"Small Lightning Bolt","goal":"oll","algs":["r U R' U R' F R F' R U2 r'"]},{"id":"jperm-oll-12","title":"OLL 12","group":"Small Lightning Bolt","goal":"oll","algs":["M' R' U' R U' R' U2 R U' R r'"]},{"id":"jperm-oll-13","title":"OLL 13","group":"Knight Move Shape","goal":"oll","algs":["F U R U' R2 F' R U R U' R'"]},{"id":"jperm-oll-14","title":"OLL 14","group":"Knight Move Shape","goal":"oll","algs":["R' F R U R' F' R F U' F'"]},{"id":"jperm-oll-15","title":"OLL 15","group":"Knight Move Shape","goal":"oll","algs":["l' U' l L' U' L U l' U l"]},{"id":"jperm-oll-16","title":"OLL 16","group":"Knight Move Shape","goal":"oll","algs":["r U r' R U R' U' r U' r'"]},{"id":"jperm-oll-17","title":"OLL 17","group":"Dot","goal":"oll","algs":["F R' F' R2 r' U R U' R' U' M'"]},{"id":"jperm-oll-18","title":"OLL 18","group":"Dot","goal":"oll","algs":["r U R' U R U2 r2 U' R U' R' U2 r"]},{"id":"jperm-oll-19","title":"OLL 19","group":"Dot","goal":"oll","algs":["r' R U R U R' U' M' R' F R F'"]},{"id":"jperm-oll-20","title":"OLL 20","group":"Dot","goal":"oll","algs":["r U R' U' M2 U R U' R' U' M'"]},{"id":"jperm-oll-21","title":"OLL 21","group":"Cross","goal":"oll","algs":["R U2 R' U' R U R' U' R U' R'"]},{"id":"jperm-oll-22","title":"OLL 22","group":"Cross","goal":"oll","algs":["R U2 R2 U' R2 U' R2 U2 R"]},{"id":"jperm-oll-23","title":"OLL 23","group":"Cross","goal":"oll","algs":["R2 D' R U2 R' D R U2 R"]},{"id":"jperm-oll-24","title":"OLL 24","group":"Cross","goal":"oll","algs":["r U R' U' r' F R F'"]},{"id":"jperm-oll-25","title":"OLL 25","group":"Cross","goal":"oll","algs":["F' r U R' U' r' F R"]},{"id":"jperm-oll-26","title":"OLL 26","group":"Cross","goal":"oll","algs":["R U2 R' U' R U' R'"]},{"id":"jperm-oll-27","title":"OLL 27","group":"Cross","goal":"oll","algs":["R U R' U R U2 R'"]},{"id":"jperm-oll-28","title":"OLL 28","group":"Corners Oriented","goal":"oll","algs":["r U R' U' r' R U R U' R'"]},{"id":"jperm-oll-29","title":"OLL 29","group":"Awkward Shape","goal":"oll","algs":["R U R' U' R U' R' F' U' F R U R'"]},{"id":"jperm-oll-30","title":"OLL 30","group":"Awkward Shape","goal":"oll","algs":["F R' F R2 U' R' U' R U R' F2"]},{"id":"jperm-oll-31","title":"OLL 31","group":"P Shape","goal":"oll","algs":["R' U' F U R U' R' F' R"]},{"id":"jperm-oll-32","title":"OLL 32","group":"P Shape","goal":"oll","algs":["L U F' U' L' U L F L'"]},{"id":"jperm-oll-33","title":"OLL 33","group":"T Shape","goal":"oll","algs":["R U R' U' R' F R F'"]},{"id":"jperm-oll-34","title":"OLL 34","group":"C Shape","goal":"oll","algs":["R U R2 U' R' F R U R U' F'"]},{"id":"jperm-oll-35","title":"OLL 35","group":"Fish Shape","goal":"oll","algs":["R U2 R2 F R F' R U2 R'"]},{"id":"jperm-oll-36","title":"OLL 36","group":"W Shape","goal":"oll","algs":["L' U' L U' L' U L U L F' L' F"]},{"id":"jperm-oll-37","title":"OLL 37","group":"Fish Shape","goal":"oll","algs":["F R' F' R U R U' R'"]},{"id":"jperm-oll-38","title":"OLL 38","group":"W Shape","goal":"oll","algs":["R U R' U R U' R' U' R' F R F'"]},{"id":"jperm-oll-39","title":"OLL 39","group":"Big Lightning Bolt","goal":"oll","algs":["L F' L' U' L U F U' L'"]},{"id":"jperm-oll-40","title":"OLL 40","group":"Big Lightning Bolt","goal":"oll","algs":["R' F R U R' U' F' U R"]},{"id":"jperm-oll-41","title":"OLL 41","group":"Awkward Shape","goal":"oll","algs":["R U R' U R U2 R' F R U R' U' F'"]},{"id":"jperm-oll-42","title":"OLL 42","group":"Awkward Shape","goal":"oll","algs":["R' U' R U' R' U2 R F R U R' U' F'"]},{"id":"jperm-oll-43","title":"OLL 43","group":"P Shape","goal":"oll","algs":["F' U' L' U L F"]},{"id":"jperm-oll-44","title":"OLL 44","group":"P Shape","goal":"oll","algs":["F U R U' R' F'"]},{"id":"jperm-oll-45","title":"OLL 45","group":"T Shape","goal":"oll","algs":["F R U R' U' F'"]},{"id":"jperm-oll-46","title":"OLL 46","group":"C Shape","goal":"oll","algs":["R' U' R' F R F' U R"]},{"id":"jperm-oll-47","title":"OLL 47","group":"Small L Shape","goal":"oll","algs":["R' U' R' F R F' R' F R F' U R"]},{"id":"jperm-oll-48","title":"OLL 48","group":"Small L Shape","goal":"oll","algs":["F R U R' U' R U R' U' F'"]},{"id":"jperm-oll-49","title":"OLL 49","group":"Small L Shape","goal":"oll","algs":["r U' r2 U r2 U r2 U' r"]},{"id":"jperm-oll-50","title":"OLL 50","group":"Small L Shape","goal":"oll","algs":["r' U r2 U' r2 U' r2 U r'"]},{"id":"jperm-oll-51","title":"OLL 51","group":"I Shape","goal":"oll","algs":["F U R U' R' U R U' R' F'"]},{"id":"jperm-oll-52","title":"OLL 52","group":"I Shape","goal":"oll","algs":["R U R' U R U' B U' B' R'"]},{"id":"jperm-oll-53","title":"OLL 53","group":"Small L Shape","goal":"oll","algs":["l' U2 L U L' U' L U L' U l"]},{"id":"jperm-oll-54","title":"OLL 54","group":"Small L Shape","goal":"oll","algs":["r U2 R' U' R U R' U' R U' r'"]},{"id":"jperm-oll-55","title":"OLL 55","group":"I Shape","goal":"oll","algs":["R' F R U R U' R2 F' R2 U' R' U R U R'"]},{"id":"jperm-oll-56","title":"OLL 56","group":"I Shape","goal":"oll","algs":["r' U' r U' R' U R U' R' U R r' U r"]},{"id":"jperm-oll-57","title":"OLL 57","group":"Corners Oriented","goal":"oll","algs":["R U R' U' M' U R U' r'"]},{"id":"jperm-pll-aa","title":"Aa","group":"Adjacent Corner Swap","goal":"pll","algs":["x L2 D2 L' U' L D2 L' U L'"]},{"id":"jperm-pll-ab","title":"Ab","group":"Adjacent Corner Swap","goal":"pll","algs":["x' L2 D2 L U L' D2 L U' L"]},{"id":"jperm-pll-e","title":"E","group":"Diagonal Corner Swap","goal":"pll","algs":["x' L' U L D' L' U' L D L' U' L D' L' U L D"]},{"id":"jperm-pll-f","title":"F","group":"Adjacent Corner Swap","goal":"pll","algs":["R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R"]},{"id":"jperm-pll-ga","title":"Ga","group":"Adjacent Corner Swap","goal":"pll","algs":["R2 U R' U R' U' R U' R2 U' D R' U R D'"]},{"id":"jperm-pll-gb","title":"Gb","group":"Adjacent Corner Swap","goal":"pll","algs":["R' U' R U D' R2 U R' U R U' R U' R2 D"]},{"id":"jperm-pll-gc","title":"Gc","group":"Adjacent Corner Swap","goal":"pll","algs":["R2 U' R U' R U R' U R2 U D' R U' R' D"]},{"id":"jperm-pll-gd","title":"Gd","group":"Adjacent Corner Swap","goal":"pll","algs":["R U R' U' D R2 U' R U' R' U R' U R2 D'"]},{"id":"jperm-pll-h","title":"H","group":"Edges Only","goal":"pll","algs":["M2 U M2 U2 M2 U M2"]},{"id":"jperm-pll-ja","title":"Ja","group":"Adjacent Corner Swap","goal":"pll","algs":["x R2 F R F' R U2 r' U r U2"]},{"id":"jperm-pll-jb","title":"Jb","group":"Adjacent Corner Swap","goal":"pll","algs":["R U R' F' R U R' U' R' F R2 U' R'"]},{"id":"jperm-pll-na","title":"Na","group":"Diagonal Corner Swap","goal":"pll","algs":["R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'"]},{"id":"jperm-pll-nb","title":"Nb","group":"Diagonal Corner Swap","goal":"pll","algs":["R' U R U' R' F' U' F R U R' F R' F' R U' R"]},{"id":"jperm-pll-ra","title":"Ra","group":"Adjacent Corner Swap","goal":"pll","algs":["R U' R' U' R U R D R' U' R D' R' U2 R'"]},{"id":"jperm-pll-rb","title":"Rb","group":"Adjacent Corner Swap","goal":"pll","algs":["R2 F R U R U' R' F' R U2 R' U2 R"]},{"id":"jperm-pll-t","title":"T","group":"Adjacent Corner Swap","goal":"pll","algs":["R U R' U' R' F R2 U' R' U' R U R' F'"]},{"id":"jperm-pll-ua","title":"Ua","group":"Edges Only","goal":"pll","algs":["M2 U M U2 M' U M2"]},{"id":"jperm-pll-ub","title":"Ub","group":"Edges Only","goal":"pll","algs":["M2 U' M U2 M' U' M2"]},{"id":"jperm-pll-v","title":"V","group":"Diagonal Corner Swap","goal":"pll","algs":["R' U R' U' y R' F' R2 U' R' U R' F R F"]},{"id":"jperm-pll-y","title":"Y","group":"Diagonal Corner Swap","goal":"pll","algs":["F R U' R' U' R U R' F' R U R' U' R' F R F'"]},{"id":"jperm-pll-z","title":"Z","group":"Edges Only","goal":"pll","algs":["M' U M2 U M2 U M' U2 M2"]}];

;
/* 00-scramble-engine */
/* CUBELYSOURCE 1.1.4 — WCA-event practice scrambles and manual scramble-list import.
 * cubing.js runs generation in a worker; its background prefetch is enabled by default.
 * These are practice scrambles, not official WCA competition scramble sets.
 */
'use strict';

(() => {
  const ENGINE_KEY = 'cubelysource-scramble-engine';
  const QUEUE_PREFIX = 'cubelysource-manual-scrambles-v1:';
  const CUBING_MODULE_URL = 'https://cdn.cubing.net/v0/js/cubing/scramble';
  const EVENT_CODES = Object.freeze({
    '2x2': '222', '3x3': '333', '4x4': '444', '5x5': '555', '6x6': '666', '7x7': '777',
    '333oh': '333oh', '333bf': '333bf', '333fm': '333fm',
    '333mbf': '333mbf', '444bf': '444bf', '555bf': '555bf',
    clock: 'clock', minx: 'minx', pyram: 'pyram', skewb: 'skewb', sq1: 'sq1'
  });
  const SUPPORTED = new Set(Object.keys(EVENT_CODES));
  const EVENT_LABELS = Object.freeze({
    '2x2': '2×2', '3x3': '3×3', '4x4': '4×4', '5x5': '5×5', '6x6': '6×6', '7x7': '7×7',
    '333oh': '3×3 One-Handed', '333bf': '3×3 Blindfolded', '333fm': '3×3 Fewest Moves',
    '333mbf': '3×3 Multi-Blind (single cube)', '444bf': '4×4 Blindfolded', '555bf': '5×5 Blindfolded',
    clock: 'Clock', minx: 'Megaminx', pyram: 'Pyraminx', skewb: 'Skewb', sq1: 'Square-1'
  });
  const browserQueues = Object.create(null);
  const browserPending = Object.create(null);
  let browserModulePromise = null;
  let browserModule = null;
  let status = 'WCA-event practice scrambles load automatically.';
  let fallbackEngine = 'wca-like';

  function getEngine() {
    try {
      const saved = localStorage.getItem(ENGINE_KEY);
      if (saved === 'manual' || saved === 'wca-like') return saved;
      // Unsupported saved choices from older installs fall back to WCA-like.
      if (saved) localStorage.setItem(ENGINE_KEY, 'wca-like');
    } catch (_) { /* Keep the in-memory default when storage is unavailable. */ }
    return fallbackEngine;
  }

  function queueKey(eventId) { return `${QUEUE_PREFIX}${String(eventId || '3x3')}`; }
  function currentKey(eventId) { return `${QUEUE_PREFIX}current:${String(eventId || '3x3')}`; }
  function currentManual(eventId) {
    try { return localStorage.getItem(currentKey(eventId)) || ''; } catch (_) { return ''; }
  }
  function setCurrentManual(eventId, value) {
    try { if (value) localStorage.setItem(currentKey(eventId), value); else localStorage.removeItem(currentKey(eventId)); } catch (_) { /* Keep the displayed scramble usable in memory. */ }
  }

  function readManualQueue(eventId) {
    try {
      const parsed = JSON.parse(localStorage.getItem(queueKey(eventId)) || '[]');
      return Array.isArray(parsed)
        ? parsed.filter(item => typeof item === 'string' && item.trim() && item.length <= 500).slice(0, 500)
        : [];
    } catch (_) { return []; }
  }

  function writeManualQueue(eventId, queue) {
    try {
      localStorage.setItem(queueKey(eventId), JSON.stringify(queue.slice(0, 500)));
      return true;
    } catch (_) {
      status = 'The imported list could not be saved. Your browser storage may be full.';
      return false;
    }
  }

  function queueCount(eventId) { return readManualQueue(eventId).length; }

  function setStatus(message) {
    status = message;
    const badge = document.querySelector('[data-scramble-engine-badge]');
    const engine = getEngine();
    if (badge) {
      const currentId = window.CubelySourceScrambleContext?.().id || '3x3';
      badge.textContent = engine === 'manual'
        ? `${queueCount(currentId)} imported left`
        : `WCA scramble · ${browserModule ? 'ready' : 'loading'}`;
      badge.classList.toggle('offline', /unavailable|failed|could not be saved/i.test(message));
      badge.title = message;
    }
    window.CubelySourceScrambleStatus = message;
    const placeholder = document.querySelector('#scrambleText .scramble-empty');
    if (placeholder) placeholder.textContent = message;
    const count = document.querySelector('[data-manual-queue-count]');
    if (count) count.textContent = `${queueCount(window.CubelySourceScrambleContext?.().id || '3x3')} scrambles remaining`;
  }

  function eventCode(id, type) {
    return EVENT_CODES[type] || null;
  }

  function label(type) {
    return EVENT_LABELS[type] || type || 'this event';
  }

  function refreshCurrent(id, type) {
    const current = window.CubelySourceScrambleContext?.();
    if (current && current.id === id && current.type === type) window.CubelySourceRefreshScramble?.();
  }

  async function loadCubingModule() {
    if (!browserModulePromise) {
      browserModulePromise = import(CUBING_MODULE_URL)
        .then(module => {
          if (typeof module.randomScrambleForEvent !== 'function') throw new Error('The scramble module did not expose its generator.');
          browserModule = module;
          return module;
        })
        .catch(error => { browserModulePromise = null; throw error; });
    }
    return browserModulePromise;
  }

  async function fetchWcaLike(id, type, count = 2) {
    const code = eventCode(id, type);
    if (!code) return;
    const key = `${id}:${code}`;
    if (browserPending[key] || (browserQueues[key]?.length || 0) >= 2) return browserPending[key];

    browserPending[key] = (async () => {
      try {
        setStatus(`Loading ${label(type)} WCA practice scramble…`);
        const module = await loadCubingModule();
        const queue = browserQueues[key] || (browserQueues[key] = []);
        const wanted = Math.max(1, Math.min(3, count));
        for (let i = 0; i < wanted; i++) {
          const generated = await module.randomScrambleForEvent(code);
          const text = generated?.toString?.() || String(generated || '');
          if (text.trim()) queue.push(text.trim());
        }
        setStatus(`${label(type)} WCA practice scrambles are ready.`);
        refreshCurrent(id, type);
      } catch (error) {
        setStatus('WCA scramble generator unavailable. Check your internet connection and retry.');
        console.warn('CubelySource scramble generator failed:', error?.message || error);
      } finally {
        delete browserPending[key];
      }
    })();
    return browserPending[key];
  }

  function takeWcaLike(id, type) {
    const code = eventCode(id, type);
    const key = `${id}:${code}`;
    const queue = browserQueues[key] || (browserQueues[key] = []);
    const next = queue.shift() || '';
    if (queue.length < 2) fetchWcaLike(id, type, Math.max(1, 2 - queue.length));
    if (next) { setStatus(`${label(type)} WCA practice scrambles are ready.`); return next; }
    setStatus(`Generating a ${label(type)} WCA practice scramble…`);
    if (!browserPending[key]) fetchWcaLike(id, type, 2);
    return '';
  }

  function csvCells(row) {
    const cells = [];
    let value = '', quoted = false;
    for (let i = 0; i < row.length; i++) {
      const char = row[i];
      if (char === '"' && quoted && row[i + 1] === '"') { value += '"'; i++; }
      else if (char === '"') quoted = !quoted;
      else if (char === ',' && !quoted) { cells.push(value.trim()); value = ''; }
      else value += char;
    }
    cells.push(value.trim());
    return cells.map(cell => cell.replace(/^\uFEFF/, '').trim());
  }

  function parseManualList(rawText) {
    const source = String(rawText || '');
    if (source.length > 300000) return [];
    const lines = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
    const result = [];
    const validMove = /^(?:\d+)?[URFDLBMESxyz](?:w)?(?:2|3)?(?:['’])?$/i;
    const looksLikeScramble = value => {
      const tokens = value.trim().split(/\s+/);
      return tokens.length >= 4 && tokens.every(token => validMove.test(token));
    };
    for (const rawLine of lines) {
      let line = rawLine.trim();
      if (!line || (/^#(?!\s*\d)/.test(line)) || line.startsWith('//')) continue;
      if (line.includes(',')) {
        const cells = csvCells(line);
        const moveCell = cells.find(looksLikeScramble);
        if (moveCell) line = moveCell;
        else if (/^(scramble|algorithm|moves|event|round|number)/i.test(cells[0] || '')) continue;
        else line = cells[cells.length - 1] || '';
      }
      line = line.replace(/^(?:#\s*)?\d+\s*[.)]?\s+/, '').trim();
      if (/^(scramble|algorithm|moves)(\s*,.*)?$/i.test(line)) continue;
      if (line.length > 500) continue;
      if (line) result.push(line);
      if (result.length >= 500) break;
    }
    return result;
  }

  function importManual(eventId, rawText) {
    const imported = parseManualList(rawText);
    if (!imported.length) return { ok: false, count: 0, message: 'No usable scrambles found. Use one scramble per line.' };
    if (!writeManualQueue(eventId, imported)) return { ok: false, count: 0, message: status };
    setCurrentManual(eventId, '');
    setEngine('manual');
    setStatus(`${imported.length} scrambles imported for this event.`);
    return { ok: true, count: imported.length };
  }

  function clearManual(eventId) {
    try { localStorage.removeItem(queueKey(eventId)); } catch (_) { /* Ignore blocked storage. */ }
    setCurrentManual(eventId, '');
    setStatus('The imported scramble list was cleared.');
    return true;
  }

  function nextManual(eventId) {
    const queue = readManualQueue(eventId);
    const next = queue.shift() || '';
    if (next) {
      writeManualQueue(eventId, queue);
      setCurrentManual(eventId, next);
      setStatus(`${queue.length} imported scrambles remaining for this event.`);
      return next;
    }
    setCurrentManual(eventId, '');
    setStatus('No imported scrambles remain. Import another list to continue.');
    return '';
  }

  function takeManual(eventId) {
    return currentManual(eventId) || nextManual(eventId);
  }

  function setEngine(engine) {
    if (engine !== 'wca-like' && engine !== 'manual') return false;
    fallbackEngine = engine;
    try { localStorage.setItem(ENGINE_KEY, engine); } catch (_) { /* Keep the current choice in memory. */ }
    status = engine === 'manual'
      ? 'Manual import selected. Paste a list or choose a .txt/.csv file.'
      : 'WCA-event practice scrambles run in a browser worker using cubing.js.';
    return true;
  }

  function take(id, type) {
    if (!SUPPORTED.has(type)) { setStatus('This custom event uses the manual scramble field.'); return ''; }
    return getEngine() === 'manual' ? takeManual(id) : takeWcaLike(id, type);
  }

  function next(id, type) {
    if (!SUPPORTED.has(type)) return '';
    return getEngine() === 'manual' ? nextManual(id) : takeWcaLike(id, type);
  }

  function ready() {
    const current = window.CubelySourceScrambleContext?.() || { id: '3x3', type: '3x3' };
    if (getEngine() === 'manual') return !!currentManual(current.id) || queueCount(current.id) > 0;
    const code = eventCode(current.id, current.type);
    return !!code && (browserQueues[`${current.id}:${code}`]?.length || 0) > 0;
  }

  function statusFor(type) {
    if (!SUPPORTED.has(type)) return 'Enter a scramble manually for this event.';
    if (getEngine() === 'manual') {
      const id = window.CubelySourceScrambleContext?.().id || '3x3';
      return `${queueCount(id)} imported scrambles remaining.`;
    }
    return status;
  }

  window.CubelySourceScrambleStatus = status;
  window.CubelySourceScrambles = Object.freeze({
    take,
    next,
    engine: getEngine,
    setEngine,
    ready,
    statusFor,
    queueCount,
    importManual,
    clearManual,
    supported: type => SUPPORTED.has(type)
  });
})();

;
/* 01-core */
'use strict';

// PAGE MAP: shared setup for every HTML page.
// HTML structure: index.html, stats.html, practice.html, learn.html, algorithms.html, history.html.
// Design: style.css. This file owns saved data, settings, shared helpers and page routing.
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const STEPS = ['Cross', 'F2L', 'OLL', 'PLL'];
const SOLVE_HISTORY_LIMIT = 1000;
let PAGE_NAME = document.body.dataset.page || 'Timer';
const PAGE_FILES = { Timer: 'index.html', Stats: 'stats.html', Practice: 'practice.html', Learn: 'learn.html', Algorithms: 'algorithms.html', History: 'history.html' };
const PAGE_NAMES_BY_FILE = Object.fromEntries(Object.entries(PAGE_FILES).map(([name, file]) => [file, name]));

// Add a puzzle here and it appears in every switcher. `splits` = CFOP split timing available.
// Built-in events cover every current official WCA event. Scramble generation is powered
// by cubing.js; WCA competition scrambles must still come from the official WCA program.
const PUZZLES = [
  { id: '3x3', label: '3×3', splits: true, scrambleType: '3x3' },
  { id: '2x2', label: '2×2', splits: false, scrambleType: '2x2' },
  { id: '4x4', label: '4×4', splits: false, scrambleType: '4x4' },
  { id: '5x5', label: '5×5', splits: false, scrambleType: '5x5' },
  { id: '6x6', label: '6×6', splits: false, scrambleType: '6x6' },
  { id: '7x7', label: '7×7', splits: false, scrambleType: '7x7' },
  { id: 'oh', label: '3×3 OH', splits: true, scrambleType: '333oh' },
  { id: 'bld', label: '3×3 BLD', splits: false, scrambleType: '333bf' },
  { id: 'fm', label: '3×3 FMC', splits: false, scrambleType: '333fm' },
  { id: 'mbf', label: '3×3 Multi-Blind', splits: false, scrambleType: '333mbf' },
  { id: '444bf', label: '4×4 BLD', splits: false, scrambleType: '444bf' },
  { id: '555bf', label: '5×5 BLD', splits: false, scrambleType: '555bf' },
  { id: 'clock', label: 'Clock', splits: false, scrambleType: 'clock' },
  { id: 'minx', label: 'Megaminx', splits: false, scrambleType: 'minx' },
  { id: 'pyram', label: 'Pyraminx', splits: false, scrambleType: 'pyram' },
  { id: 'skewb', label: 'Skewb', splits: false, scrambleType: 'skewb' },
  { id: 'sq1', label: 'Square-1', splits: false, scrambleType: 'sq1' }
];
const SCRAMBLE_TYPE_LABELS = {
  '2x2': '2×2', '3x3': '3×3', '4x4': '4×4', '5x5': '5×5', '6x6': '6×6', '7x7': '7×7',
  '333oh': '3×3 OH', '333bf': '3×3 BLD', '333fm': '3×3 FMC',
  '333mbf': '3×3 Multi-Blind', '444bf': '4×4 BLD', '555bf': '5×5 BLD',
  clock: 'Clock', minx: 'Megaminx', pyram: 'Pyraminx', skewb: 'Skewb', sq1: 'Square-1', other: 'Manual'
};
function scrambleTypeLabel(type) { return SCRAMBLE_TYPE_LABELS[type] || type || 'Custom'; }
const PUZZLE_GOALS = {
  '2x2': { total: 4 },
  oh: { total: 30, Cross: 4, F2L: 16, OLL: 5, PLL: 5 },
  bld: { total: 120 }, fm: { total: 360 }, mbf: { total: 180 }, '444bf': { total: 300 }, '555bf': { total: 600 }
};
// Starting targets for custom events. Users can edit these values at any time.
const EVENT_GOAL_DEFAULTS = {
  '2x2': { total: 4 }, '3x3': { total: 15 }, '4x4': { total: 60 },
  '5x5': { total: 120 }, '6x6': { total: 240 }, '7x7': { total: 360 },
  '333oh': { total: 30 }, '333bf': { total: 120 }, '333fm': { total: 360 },
  '333mbf': { total: 180 }, '444bf': { total: 300 }, '555bf': { total: 600 },
  clock: { total: 30 }, minx: { total: 120 }, pyram: { total: 25 },
  skewb: { total: 25 }, sq1: { total: 45 }, other: { total: 30 }
};

const DATA_KEY = 'cubecoach_v1_data';
// Settings are merged during migration so existing Beta 1.08 data keeps every solve.
const SETTINGS_DEFAULTS = {
  autosave: true,
  manualEntry: false,
  language: 'en',
  keyboardShortcuts: true,
  haptics: true,
  wcaInspection: false,
  voiceInspection: false,
  beepInspection: true,
  hidePanelsWhenTiming: false,
  hideTimerWhenSolving: false,
  autoScrambleSize: true,
  scrambleAlign: 'center',
  timerFont: 'system',
  appFont: 'inter',
  globalFont: 'inter',
  generalFontSize: 100,
  timerSize: 100,
  decimals: 2,
  readyDelayMs: 350,
  // Custom appearance values are stored as validated numbers.
  accentHue: 325,
  accentSaturation: 49,
  accentLightness: 71,
  cornerRadius: 5,
  cornerRadiusDefaultVersion: 2,
  monoScramble: false,
  christmasTheme: false,
  scrambleSize: 14
};
const DEFAULTS = {
  solves: [], deletedSolves: [], solveCounter: 0, practiceSolveCounter: 0, goals: { total: 15, Cross: 1.5, F2L: 7.5, OLL: 3, PLL: 3 }, puzzleGoals: {},
  puzzle: '3x3', customEvents: [], settings: { ...SETTINGS_DEFAULTS },
  exerciseSessions: [], algorithmAttempts: [], customTrainingSessions: [], activeCustomSessionId: null, customAlgs: [], algorithmStatus: {}, favorites: [], reviewDates: {}, learnProgress: {}, trainingPreferences: { level: 'adaptive' }, trainingDrillStats: {}, achievements: [], goalAchievements: []
};
// PRACTICE LIBRARY — each exercise has a searchable name, step, level and checklist.
// Add new exercises here; the Practice page builds its library automatically.
const DRILLS = [
  // CROSS — planning, efficiency and transition into F2L.
  { id: 'cross-plan', name: 'Cross planning', step: 'Cross', minutes: 8, difficulty: 'Beginner', description: 'Plan the full cross during inspection before you start turning.', tasks: ['Choose a new scramble.', 'Inspect all four cross pieces.', 'Plan the complete cross before starting.', 'Solve the cross slowly and compare it with your plan.', 'Repeat with five different scrambles.'] },
  { id: 'cross-efficiency', name: 'Cross efficiency', step: 'Cross', minutes: 10, difficulty: 'Advanced', description: 'Find shorter solutions and avoid unnecessary moves.', tasks: ['Choose a scramble and plan the cross.', 'Count your planned moves.', 'Look for a shorter solution or useful cancellation.', 'Solve the cross on the bottom.', 'Aim for an efficient solution without rushing.'] },
  { id: 'cross-bottom', name: 'Cross on the bottom', step: 'Cross', minutes: 7, difficulty: 'Intermediate', description: 'Build the habit of solving the cross on the bottom face.', tasks: ['Start with the cross on the bottom.', 'Inspect how each edge moves into place.', 'Avoid turning the cube over.', 'Repeat until the orientation feels natural.'] },
  { id: 'cross-neutrality', name: 'Colour-neutral cross', step: 'Cross', minutes: 12, difficulty: 'Advanced', description: 'Practise planning the cross from different starting colours.', tasks: ['Use a different cross colour for each attempt.', 'Inspect all four possible cross colours.', 'Choose the easiest or most efficient option.', 'Solve and review the choice.', 'Repeat for at least six scrambles.'] },
  { id: 'cross-to-first-pair', name: 'Cross to first pair', step: 'Cross', minutes: 10, difficulty: 'Intermediate', description: 'Continue directly from the cross into your first F2L pair.', tasks: ['Inspect the cross and one possible first pair.', 'Solve the cross while tracking that pair.', 'Continue into the first pair without pausing.', 'Repeat and note when the pair becomes visible.'] },
  { id: 'cross-blind-inspection', name: 'Inspection-only planning', step: 'Cross', minutes: 6, difficulty: 'Intermediate', description: 'Practise planning without turning the cube during inspection.', tasks: ['Look at the scramble without moving the cube.', 'Visualise the cross in your head.', 'Name the moves in order.', 'Check the plan by solving slowly.', 'Repeat with a fresh scramble.'] },

  // F2L — pair understanding, lookahead and efficient solutions.
  { id: 'f2l-slow', name: 'Slow F2L', step: 'F2L', minutes: 10, difficulty: 'Beginner', description: 'Understand each pair and keep your turns controlled.', tasks: ['Solve the cross.', 'Find one corner-edge pair.', 'Solve it slowly and explain the moves to yourself.', 'Avoid turning faster than you can track.', 'Repeat for all four pairs.'] },
  { id: 'f2l-look', name: 'F2L lookahead', step: 'F2L', minutes: 12, difficulty: 'Advanced', description: 'Search for the next pair while finishing the current one.', tasks: ['Turn at a comfortable, controlled speed.', 'While inserting a pair, look for the next pair.', 'Keep your eyes moving instead of watching every turn.', 'Reduce pauses gradually.', 'Repeat for five solves.'] },
  { id: 'f2l-no-rotation', name: 'Rotationless F2L', step: 'F2L', minutes: 10, difficulty: 'Intermediate', description: 'Explore solutions that reduce unnecessary cube rotations.', tasks: ['Choose a pair in the front or back.', 'Find a solution from your current angle.', 'Try U, R and L moves before rotating the cube.', 'Compare comfort and move count.', 'Repeat with different slots.'] },
  { id: 'f2l-back-slots', name: 'Back-slot F2L', step: 'F2L', minutes: 8, difficulty: 'Advanced', description: 'Get more comfortable solving pairs into the back slots.', tasks: ['Find a pair for a back slot.', 'Keep the cube in a useful orientation.', 'Solve the pair without forcing a front-slot setup.', 'Repeat for both back slots.'] },
  { id: 'f2l-pair-choice', name: 'F2L pair selection', step: 'F2L', minutes: 8, difficulty: 'Intermediate', description: 'Choose a good next pair instead of solving the first one you notice.', tasks: ['After the cross, inspect all visible pairs.', 'Choose a pair with a clear, low-pause solution.', 'Notice whether another pair is easier to track.', 'Repeat and compare your choices.'] },
  { id: 'f2l-last-slot', name: 'Last-slot awareness', step: 'F2L', minutes: 8, difficulty: 'Advanced', description: 'Notice OLL-friendly last-slot cases while solving the final F2L pair.', tasks: ['Solve the first three F2L pairs.', 'Inspect the last pair and top-layer orientation.', 'Choose a solution that leaves a useful last slot when possible.', 'Review the OLL case that appears.'] },

  // OLL — recognition, two-look method and clean execution.
  { id: 'oll-rec', name: 'OLL recognition', step: 'OLL', minutes: 8, difficulty: 'Intermediate', description: 'Recognise the top pattern before reaching for an algorithm.', tasks: ['Choose an OLL case from your library.', 'Inspect the top stickers and useful side clues.', 'Name the case before turning.', 'Repeat difficult cases until recognition is clear.'] },
  { id: 'oll-2look', name: '2-Look OLL', step: 'OLL', minutes: 10, difficulty: 'Beginner', description: 'Practise orientation in two manageable steps.', tasks: ['Make the yellow cross using your chosen method.', 'Recognise the corner orientation case.', 'Execute the second step accurately.', 'Repeat with different scrambles.'] },
  { id: 'oll-drill', name: 'OLL execution', step: 'OLL', minutes: 7, difficulty: 'Intermediate', description: 'Build reliable execution for algorithms you already know.', tasks: ['Choose two familiar OLL algorithms.', 'Perform each slowly with accurate finger tricks.', 'Keep the cube orientation consistent.', 'Repeat each case five times.'] },
  { id: 'oll-angle', name: 'OLL angle recognition', step: 'OLL', minutes: 8, difficulty: 'Advanced', description: 'Recognise cases from more than one viewing angle.', tasks: ['Choose a familiar OLL case.', 'Identify it from the front and side clues.', 'Rotate the cube and recognise it again.', 'Practise the angle that feels least familiar.'] },
  { id: 'oll-finger', name: 'OLL finger tricks', step: 'OLL', minutes: 9, difficulty: 'Advanced', description: 'Make known OLL algorithms comfortable and consistent.', tasks: ['Choose one algorithm that feels awkward.', 'Find a comfortable finger-trick sequence.', 'Perform it slowly without lockups.', 'Increase pace only while keeping control.'] },

  // PLL — recognition, execution and final alignment.
  { id: 'pll-rec', name: 'PLL recognition', step: 'PLL', minutes: 8, difficulty: 'Intermediate', description: 'Recognise PLL cases using headlights, blocks and side patterns.', tasks: ['Choose a PLL case.', 'Inspect the side colours and blocks.', 'Name the case before executing it.', 'Repeat difficult cases from different angles.'] },
  { id: 'pll-2look', name: '2-Look PLL', step: 'PLL', minutes: 10, difficulty: 'Beginner', description: 'Practise solving the last layer permutation in two steps.', tasks: ['Make the corners correct using your chosen method.', 'Recognise the edge permutation.', 'Execute the final algorithm.', 'Repeat with several scrambles.'] },
  { id: 'pll-drill', name: 'PLL execution', step: 'PLL', minutes: 7, difficulty: 'Intermediate', description: 'Practise familiar PLL algorithms with a steady rhythm.', tasks: ['Choose one PLL algorithm.', 'Perform it accurately at a controlled pace.', 'Keep track of your finger tricks.', 'Repeat five times and review consistency.'] },
  { id: 'pll-auf', name: 'PLL recognition & AUF', step: 'PLL', minutes: 8, difficulty: 'Advanced', description: 'Recognise the case and predict the final U alignment.', tasks: ['Look for a clear PLL recognition clue.', 'Identify the case before turning.', 'Notice the final alignment needed after the algorithm.', 'Repeat without rushing recognition.'] },
  { id: 'pll-finger', name: 'PLL finger tricks', step: 'PLL', minutes: 9, difficulty: 'Advanced', description: 'Improve comfort and consistency on algorithms you already know.', tasks: ['Choose one slower PLL.', 'Break it into short move groups.', 'Practise each group with relaxed hands.', 'Join the groups together smoothly.'] },

  // 2x2 — first layer, Ortega and last-layer practice.
  { id: '2x2-first-layer', name: '2×2 first layer', step: '2×2', minutes: 8, difficulty: 'Beginner', description: 'Build a reliable first layer without relying on one fixed setup.', tasks: ['Choose a fresh 2×2 scramble.', 'Solve one layer while matching side colours.', 'Try a different starting face on the next solve.', 'Repeat until the first layer feels predictable.'] },
  { id: '2x2-ortega', name: '2×2 Ortega method', step: '2×2', minutes: 12, difficulty: 'Intermediate', description: 'Practise the first face and the OLL/PBL steps of Ortega.', tasks: ['Build one face with the opposite layer unsolved.', 'Orient the opposite face.', 'Recognise and solve the PBL case.', 'Repeat and review recognition pauses.'] },
  { id: '2x2-oll', name: '2×2 OLL recognition', step: '2×2', minutes: 8, difficulty: 'Intermediate', description: 'Recognise the top-layer orientation patterns used in your 2×2 method.', tasks: ['Choose a 2×2 OLL case.', 'Inspect the top pattern.', 'Name the case before executing it.', 'Repeat cases that take longer to recognise.'] },
  { id: '2x2-pbl', name: '2×2 PBL execution', step: '2×2', minutes: 9, difficulty: 'Advanced', description: 'Practise permuting both layers after orientation.', tasks: ['Orient both layers using your method.', 'Inspect the side pattern.', 'Choose the correct PBL algorithm.', 'Repeat while keeping recognition accurate.'] },
  { id: '2x2-slow-solves', name: '2×2 continuous solves', step: '2×2', minutes: 10, difficulty: 'Beginner', methodGroup: 'Foundations', goal: 'Solve at a calm, continuous pace while identifying the next useful corner or layer step.', success: 'Complete three solves with fewer stop-and-search pauses, keeping each layer accurate.', bestFor: '2×2 beginners and cubers who rush the first layer or pause before the last layer.', tasks: ['Use a fresh 2×2 scramble.', 'Solve the first face/layer at a pace where you can track the remaining pieces.', 'Before each turn sequence, identify the next corner or pair you will work on.', 'Continue without chasing a single-solve record.', 'Repeat three solves and note where recognition still slows you down.'] },

  // GENERAL — inspection, turning quality and solve review.
  { id: 'inspection', name: 'Inspection routine', step: 'General', minutes: 5, difficulty: 'Beginner', description: 'Build a calm, repeatable inspection routine.', tasks: ['Take a new scramble.', 'Plan the cross.', 'Look for a possible first pair.', 'Start only when you have a simple plan.'] },
  { id: 'turning', name: 'Turning accuracy', step: 'General', minutes: 5, difficulty: 'Beginner', description: 'Build reliable turning habits and reduce lockups.', tasks: ['Choose a short algorithm.', 'Turn slowly and cleanly.', 'Notice awkward finger tricks.', 'Repeat at a steady pace.'] },
  { id: 'pause-audit', name: 'Solve pause audit', step: 'General', minutes: 10, difficulty: 'Intermediate', description: 'Find where you pause instead of only looking at the final time.', tasks: ['Record three solves.', 'Review where you hesitated most.', 'Choose one stage to focus on.', 'Repeat three solves with that focus.'] },
  { id: 'reconstruction', name: 'Solve reconstruction', step: 'General', minutes: 10, difficulty: 'Advanced', description: 'Review one solve and understand the decisions you made.', tasks: ['Choose a solve you remember clearly.', 'Write down the main steps you used.', 'Find one pause or inefficient choice.', 'Choose one specific thing to test next solve.'] },

  // DELIBERATE PRACTICE — complete methods with a measurable purpose and realistic progression.
  { id: 'slow-solves', name: 'Continuous slow solves', step: 'General', minutes: 12, difficulty: 'Beginner', methodGroup: 'Foundations', goal: 'Turn at a pace slow enough to see the next step, but keep the cube moving without deliberate pauses.', success: 'Complete three solves with smooth transitions; note any point where you still had to stop and search.', bestFor: 'Building F2L flow and exposing pauses before trying to turn faster.', tasks: ['Use a normal 3×3 scramble and start at a deliberately comfortable pace.', 'Keep turning continuously; slow down before you feel forced to stop.', 'During each F2L pair, look for at least one piece of the next pair.', 'Do not chase a time or increase TPS during this drill.', 'After three solves, name the single biggest pause or uncertainty to work on next.'] },
  { id: 'timed-averages', name: 'Timed average block', step: 'General', minutes: 15, difficulty: 'Beginner', methodGroup: 'Foundations', goal: 'Measure a repeatable block of solves instead of judging progress from one lucky single.', success: 'Finish one AO5 warm-up and one 12-solve block without restarting solves because of a bad time.', bestFor: 'Consistency, competition routine and checking whether a technique transfers to full solves.', tasks: ['Open the Timer and select the correct event.', 'Do five relaxed warm-up solves and review the AO5.', 'Complete 12 consecutive timed solves; keep every valid result and record genuine DNFs correctly.', 'Review AO12, the slowest solve and any obvious pause pattern.', 'Choose one technique to focus on in the next practice block.'] },
  { id: 'cross-plus-one', name: 'Blind Cross + 1', step: 'Cross', minutes: 12, difficulty: 'Advanced', methodGroup: 'Advanced', goal: 'Plan the cross and first F2L pair during inspection, then execute the planned sequence without looking.', success: 'Track how often the first pair is correctly predicted; prioritize accurate planning over speed.', bestFor: 'Inspection efficiency and cross-to-F2L transition.', tasks: ['Use a fresh normal 3×3 scramble.', 'Plan the full cross and identify a plausible first pair during inspection.', 'Memorise the first-pair solution as moves or hand motions.', 'Cover the cube or look away, then execute only the plan you inspected.', 'Check the result, record whether the cross and first pair matched, and repeat five times.'] },
  { id: 'x-cross', name: 'X-cross opportunities', step: 'Cross', minutes: 12, difficulty: 'Advanced', methodGroup: 'Advanced', goal: 'Recognise cases where the first F2L pair can be solved as part of the cross without forcing inefficient solutions.', success: 'Find and execute two clean X-cross opportunities; skip unsuitable scrambles rather than forcing one.', bestFor: 'Advanced cross planning and efficient cross/F2L integration.', tasks: ['Use a normal 3×3 scramble and inspect all cross pieces plus a candidate first pair.', 'Look for a cross solution that naturally inserts that pair.', 'Only attempt an X-cross when the solution remains reasonably efficient.', 'Execute slowly and verify both the cross and pair are solved.', 'Review the move count and compare it with a normal cross followed by F2L.'] },
  { id: 'lsll', name: 'Last Slot + Last Layer', step: 'F2L', minutes: 12, difficulty: 'Intermediate', methodGroup: 'Advanced', goal: 'Make the final F2L pair flow naturally into OLL and PLL.', success: 'Complete five last-slot-to-last-layer transitions while identifying the OLL/PLL cases accurately.', bestFor: 'Reducing hesitation at the F2L-to-OLL transition and applying algorithms in context.', note: 'Use an ordinary 3×3 scramble: solve the cross and first three F2L pairs, then focus on the last pair and full last layer. This app does not claim to generate dedicated LSLL subset scrambles.', tasks: ['Start from a normal 3×3 scramble.', 'Solve the cross and first three F2L pairs.', 'Pause briefly to inspect the last pair and top-layer orientation.', 'Solve the last pair, then recognise and execute OLL and PLL.', 'Repeat five times and note whether the hesitation was in the pair, OLL recognition or PLL recognition.'] },
  { id: '2gen', name: '2-Gen turning', step: 'F2L', minutes: 10, difficulty: 'Advanced', methodGroup: 'Advanced', scrambleType: '2gen', goal: 'Practise fluent solutions using only two face families, such as R/U or L/U, without cube rotations.', success: 'Complete the restricted scramble without using an outside face or rotating the cube; clean execution matters more than TPS.', bestFor: 'Fingertricks, left-hand/right-hand comfort and rotationless solutions.', note: 'Use the R/U or L/U scramble generated in this drill. These are restricted practice scrambles, not official WCA scrambles.', tasks: ['Generate an R/U or L/U training scramble below and apply it to the cube.', 'Solve using only the two permitted face families.', 'Avoid cube rotations; regrips are allowed when comfortable.', 'Repeat with the other move pair to balance both hands.', 'Notice which transitions cause lockups and practise those slowly.'] },
  { id: 'x-look', name: 'X-look planning', step: 'F2L', minutes: 12, difficulty: 'Advanced', methodGroup: 'Advanced', goal: 'Extend inspection planning beyond the cross and build confidence tracking several upcoming pieces.', success: 'Execute the sequence you planned accurately; increase the planned length only when the current length is reliable.', bestFor: 'Advanced lookahead and visualisation.', tasks: ['Use a normal 3×3 scramble and inspect the cross plus as much of F2L as you can reliably track.', 'Start with cross + first pair; do not jump straight to a full-solve prediction.', 'Look away or cover the cube and execute the portion you planned.', 'Check the cube and identify exactly where your prediction stopped matching.', 'Repeat, extending the plan by one step only when the previous length is consistent.'] },
  { id: 'metronome', name: 'Metronome flow', step: 'F2L', minutes: 10, difficulty: 'Intermediate', methodGroup: 'Advanced', goal: 'Use an even external rhythm to expose pauses and build smoother F2L transitions.', success: 'Complete three controlled solves while staying near the beat; reduce the BPM if you repeatedly miss beats or make careless errors.', bestFor: 'F2L rhythm and lookahead once individual pairs are familiar.', note: 'Start around 60–90 BPM and adjust to a pace that allows accurate, continuous solving. The beat is a pacing cue, not a TPS target.', tasks: ['Start the metronome below at a comfortable tempo.', 'Solve slowly and try to align a consistent turning rhythm with the beat.', 'Keep looking for the next pair while finishing the current one.', 'If you miss beats or make repeated errors, lower the tempo.', 'After three solves, keep the tempo that produced the smoothest accurate solves.'] },
  { id: 'f2l-optimisation', name: 'F2L solution review', step: 'F2L', minutes: 12, difficulty: 'Intermediate', methodGroup: 'Core', goal: 'Compare your intuitive F2L solution with a cleaner alternative, focusing on moves and rotations without sacrificing comfort.', success: 'Find one repeatable improvement and use it correctly in three later solves.', bestFor: 'Reducing unnecessary moves and rotations after basic pair solutions are understood.', tasks: ['Choose one F2L case that regularly causes hesitation.', 'Solve it using your current intuitive solution and note the moves/rotations.', 'Study one alternative from a trusted F2L reference or the case library.', 'Compare efficiency, comfort and risk of lockups; do not choose an awkward solution only because it is shorter.', 'Use the chosen solution in three normal solves and review whether it helped.'] },
  { id: 'blind-f2l-tracking', name: 'F2L pair tracking', step: 'F2L', minutes: 10, difficulty: 'Intermediate', methodGroup: 'Core', goal: 'Build the prerequisite for lookahead: solve a known pair confidently while tracking the next pair.', success: 'Track at least one piece of the next pair through the current insertion on three attempts.', bestFor: 'Moving from isolated pair solving to continuous F2L.', tasks: ['Solve the cross and identify the first F2L pair.', 'Determine a comfortable solution for that pair before turning.', 'Find a different pair to track while inserting the first one.', 'Keep your eyes on the tracked pieces, not the pair currently being inserted.', 'Repeat for the remaining pairs; start with one tracked piece if tracking both is too difficult.'] },
  { id: 'recognition-review', name: 'Algorithm recognition sprint', step: 'OLL', minutes: 10, difficulty: 'Intermediate', methodGroup: 'Core', goal: 'Improve case recognition separately from algorithm execution.', success: 'Answer a short set accurately before trying to reduce recognition time.', bestFor: 'OLL/PLL cases that are known but still take too long to identify.', tasks: ['Open Algorithm Mastery and choose OLL or PLL.', 'Select Recognition mode and filter to Learning or Smart review.', 'Name each case before revealing or selecting its answer.', 'Rate honestly; use Again for missed or uncertain cases.', 'Finish with a small set of familiar cases to check whether recognition stays accurate.'] }
].map(drill => ({
  ...drill,
  tasks: [...drill.tasks],
  methodGroup: drill.methodGroup || (drill.difficulty === 'Beginner' ? 'Foundations' : drill.difficulty === 'Advanced' ? 'Advanced' : 'Core'),
  goal: drill.goal || drill.description,
  success: drill.success || 'Complete the checklist accurately, then apply the skill in normal timed solves.'
}));

let data = loadData();
let pendingAchievementPopup = [];
let eventMenuOpen = false;
let tab = ['Learn', 'Algorithms'].includes(PAGE_NAME) ? 'Practice' : PAGE_NAME, scramble = makeScramble(), mode = 'Normal';
let practiceOpenFoldKeys = new Set();
// A retry challenge is transferred from History to Timer with sessionStorage. It never changes the original solve.
let pendingSolveRetry = null;
function restorePendingSolveRetry() {
  try {
    const savedRetry = sessionStorage.getItem('cubelysource_pending_solve_retry');
    if (!savedRetry) return false;
    sessionStorage.removeItem('cubelysource_pending_solve_retry');
    const retry = JSON.parse(savedRetry);
    const knownPuzzle = allPuzzleEvents().some(event => event.id === retry?.puzzle);
    if (!knownPuzzle || typeof retry.scramble !== 'string' || !retry.scramble.trim() || typeof retry.sourceId !== 'string') return false;
    data.puzzle = retry.puzzle;
    scramble = retry.scramble.slice(0, 500);
    pendingSolveRetry = {
      sourceId: retry.sourceId.slice(0, 120),
      originalTime: Number(retry.originalTime) || 0,
      originalPenalty: ['', '+2', 'DNF'].includes(retry.originalPenalty) ? retry.originalPenalty : '',
      originalDate: typeof retry.originalDate === 'string' ? retry.originalDate : ''
    };
    save();
    return true;
  } catch (error) {
    console.warn('Could not restore the selected solve retry.', error);
    return false;
  }
}
if (PAGE_NAME === 'Timer') restorePendingSolveRetry();
// initializeAchievementState() runs from 08-events.js once every script (and ACHIEVEMENT_DEFINITIONS) is loaded.
let running = false, holding = false, ready = false, startedAt = 0, splitAt = 0;
let elapsed = 0, splitIndex = 0, splits = {}, frame = 0, readyTimer = 0, lastIndex = null;
// Restore the latest saved solve for the selected event after a reload.
lastIndex = latestSolveIndexForPuzzle();
if (lastIndex != null) elapsed = Number(data.solves[lastIndex].time) || 0;
// WCA inspection is a separate state from solving so penalties are applied only when the solve starts.
let inspecting = false, inspectionStartedAt = 0, inspectionFrame = 0, inspectionPenalty = '';
let inspectionSpoken8 = false, inspectionSpoken12 = false;
let algCases = [], algLoading = false, algFailed = false, algOpen = false;
let algAlgorithmCount = 0, algLoadSource = '', algIsCached = false;
// Expanded algorithm library is imported once and stored locally for offline use.
let algExtendedLoaded = false, algExtendedLoading = false, algExtendedError = '';
let algSet = '', practiceSet = 'PLL', algSearch = '', algFilter = 'All cases';
let practiceCase = null, showAnswer = false, historySearch = '';
if (PAGE_NAME === 'Algorithms') {
  const requestedSet = new URLSearchParams(location.search).get('set');
  if (requestedSet) { algSet = requestedSet; algOpen = true; }
}
let trainerMode = 'Recall', trainerSet = 'PLL', trainerFilter = 'Smart review', trainerCase = null, trainerOptions = [], trainerRevealed = false, trainerChoice = '';
let statsRange = 'all';
let learnTrack = 'Beginner Method', learnLesson = null;
let practiceCategory = 'All';
let practiceQuery = '';
let practiceDifficulty = 'All';
let focusStep = 'F2L', focusMinutes = 10, focusLeft = 600, focusEnd = 0, focusTimer = null, focusStarted = false;
let toastTimer = 0;

// ----- Data and common helpers ----------------------------------------------
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function isRecord(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}
function cleanText(value, maxLength, fallback = '') {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : fallback;
}
function cleanDate(value, fallback = new Date(0).toISOString()) {
  return typeof value === 'string' && Number.isFinite(Date.parse(value)) ? value : fallback;
}
function cleanPositiveNumber(value, fallback = 0, allowZero = false) {
  const number = Number(value);
  return Number.isFinite(number) && number >= (allowZero ? 0 : Number.EPSILON) && number <= 100000 ? number : fallback;
}
function normalize(input) {
  window.CubelySourceDataWarning = null;
  // Backups and old local data are untrusted input. Rebuild known fields instead of
  // trusting nested arrays/objects that could otherwise crash a page during render.
  const src = isRecord(input) ? input : {};
  const d = { ...clone(DEFAULTS), ...src };

  const rawGoals = isRecord(src.goals) ? src.goals : {};
  const oldV8Defaults = { total: 15, Cross: 2, F2L: 8, OLL: 2.5, PLL: 2.5 };
  const stillUsingV8Defaults = Object.keys(oldV8Defaults).every(k => Number(rawGoals[k]) === oldV8Defaults[k]);
  d.goals = {};
  for (const key of Object.keys(DEFAULTS.goals)) {
    d.goals[key] = stillUsingV8Defaults
      ? DEFAULTS.goals[key]
      : cleanPositiveNumber(rawGoals[key], DEFAULTS.goals[key]);
  }

  const rawSettings = isRecord(src.settings) ? src.settings : {};
  d.settings = { ...SETTINGS_DEFAULTS };
  d.settings.language = ['en', 'hi', 'zh', 'es', 'fr', 'de'].includes(rawSettings.language) ? rawSettings.language : 'en';
  for (const key of ['autosave', 'manualEntry', 'keyboardShortcuts', 'haptics', 'wcaInspection', 'voiceInspection', 'beepInspection', 'hidePanelsWhenTiming', 'hideTimerWhenSolving', 'autoScrambleSize', 'monoScramble', 'christmasTheme']) {
    if (typeof rawSettings[key] === 'boolean') d.settings[key] = rawSettings[key];
  }
  const decimals = Number(rawSettings.decimals);
  d.settings.decimals = [2, 3].includes(decimals) ? decimals : SETTINGS_DEFAULTS.decimals;
  const readyDelay = Number(rawSettings.readyDelayMs);
  d.settings.readyDelayMs = [250, 300, 350, 400, 500, 600, 700].includes(readyDelay) ? readyDelay : SETTINGS_DEFAULTS.readyDelayMs;
  // Migrate the old fixed accent theme into the new continuous HSL controls.
  const legacyAccent = {
    pink: { hue: 325, saturation: 49, lightness: 71 },
    lavender: { hue: 261, saturation: 52, lightness: 76 },
    mint: { hue: 159, saturation: 40, lightness: 68 }
  };
  const legacy = legacyAccent[rawSettings.accentTheme] || legacyAccent.pink;
  const boundedSetting = (value, fallback, min, max) => {
    const number = Number(value);
    return Number.isFinite(number) ? Math.round(Math.max(min, Math.min(max, number))) : fallback;
  };
  d.settings.accentHue = boundedSetting(rawSettings.accentHue, legacy.hue, 0, 360);
  d.settings.accentSaturation = boundedSetting(rawSettings.accentSaturation, legacy.saturation, 0, 100);
  d.settings.accentLightness = boundedSetting(rawSettings.accentLightness, legacy.lightness, 0, 100);
  const savedRadius = Number(rawSettings.cornerRadius);
  const radiusDefaultVersion = Number(rawSettings.cornerRadiusDefaultVersion) || 0;
  // Older releases stored 14px as the untouched default. Move that legacy default
  // to 5px once; a deliberate radius choice made after this migration is preserved.
  const migratedRadius = radiusDefaultVersion < 2 && savedRadius === 14 ? 5 : rawSettings.cornerRadius;
  d.settings.cornerRadius = boundedSetting(migratedRadius, SETTINGS_DEFAULTS.cornerRadius, 0, 28);
  d.settings.cornerRadiusDefaultVersion = 2;
  d.settings.scrambleSize = Math.max(12, Math.min(22, cleanPositiveNumber(rawSettings.scrambleSize, SETTINGS_DEFAULTS.scrambleSize)));
  d.settings.scrambleAlign = ['left','center','right'].includes(rawSettings.scrambleAlign) ? rawSettings.scrambleAlign : 'center';
  d.settings.timerFont = ['system','mono','rounded'].includes(rawSettings.timerFont) ? rawSettings.timerFont : 'system';
  d.settings.appFont = ['inter','system','arial','helvetica','roboto','open-sans','lato','montserrat','poppins','nunito','raleway','ubuntu','fira-sans','source-sans','georgia','merriweather','playfair','garamond','verdana','tahoma'].includes(rawSettings.appFont) ? rawSettings.appFont : 'inter';
  d.settings.globalFont = ['inter','system','arial','helvetica','roboto','open-sans','lato','montserrat','poppins','nunito','raleway','ubuntu','fira-sans','source-sans','georgia','merriweather','playfair','garamond','verdana','tahoma'].includes(rawSettings.globalFont) ? rawSettings.globalFont : 'inter';
  d.settings.timerSize = Math.max(70, Math.min(130, cleanPositiveNumber(rawSettings.timerSize, 100)));
  d.settings.generalFontSize = Math.max(85, Math.min(120, cleanPositiveNumber(rawSettings.generalFontSize, SETTINGS_DEFAULTS.generalFontSize)));

  const allowedScrambleTypes = ['2x2', '3x3', '4x4', '5x5', '6x6', '7x7', '333oh', '333bf', '333fm', '333mbf', '444bf', '555bf', 'clock', 'minx', 'pyram', 'skewb', 'sq1', 'other'];
  const eventIds = new Set(), eventNames = new Set();
  d.customEvents = (Array.isArray(src.customEvents) ? src.customEvents : []).slice(0, 500).filter(isRecord).map(event => ({
    id: cleanText(event.id, 100),
    label: cleanText(event.label, 32),
    scrambleType: event.scrambleType,
    splits: event.splits === true
  })).filter(event => {
    const id = event.id, name = event.label.toLocaleLowerCase();
    if (!id || !name || !allowedScrambleTypes.includes(event.scrambleType) || eventIds.has(id) || eventNames.has(name)) return false;
    eventIds.add(id); eventNames.add(name); return true;
  });

  const rawPuzzleGoals = isRecord(src.puzzleGoals) ? src.puzzleGoals : {};
  d.puzzleGoals = {};
  for (const [id, goals] of Object.entries(rawPuzzleGoals)) {
    const goalId = cleanText(id, 100);
    if (!goalId || ['__proto__', 'prototype', 'constructor'].includes(goalId) || !isRecord(goals)) continue;
    const next = {};
    for (const key of Object.keys(DEFAULTS.goals)) {
      if (goals[key] !== undefined) next[key] = cleanPositiveNumber(goals[key], DEFAULTS.goals[key]);
    }
    d.puzzleGoals[goalId] = next;
  }

  const sourceSolves = Array.isArray(src.solves) ? src.solves : [];
  const retainedSolveOffset = Math.max(0, sourceSolves.length - SOLVE_HISTORY_LIMIT);
  if (sourceSolves.length > SOLVE_HISTORY_LIMIT) {
    window.CubelySourceDataWarning = {
      type: 'solve-limit', sourceCount: sourceSolves.length, retainedCount: SOLVE_HISTORY_LIMIT
    };
  }
  d.solves = sourceSolves.slice(-SOLVE_HISTORY_LIMIT).filter(isRecord).map((solve, solveIndex) => {
    const time = cleanPositiveNumber(solve.time, NaN);
    if (!Number.isFinite(time)) return null;
    const rawSplits = isRecord(solve.splits) ? solve.splits : {};
    const splits = {};
    for (const step of STEPS) {
      if (rawSplits[step] !== undefined && rawSplits[step] !== null && rawSplits[step] !== '') {
        const split = cleanPositiveNumber(rawSplits[step], NaN);
        if (Number.isFinite(split)) splits[step] = split;
      }
    }
    const date = cleanDate(solve.date);
    const fallbackId = `legacy-${solveIndex}-${date.replace(/[^0-9]/g, '')}-${time.toFixed(3).replace('.', '-')}`;
    const retryCount = solve.retryLastSolveCount == null ? NaN : Number(solve.retryLastSolveCount);
    const retryOriginalTime = cleanPositiveNumber(solve.retryOriginalTime, 0, true);
    const rawSequence = Number(solve.sequence);
    const sequence = Number.isSafeInteger(rawSequence) && rawSequence > 0 ? rawSequence : retainedSolveOffset + solveIndex + 1;
    return {
      id: cleanText(solve.id, 120, fallbackId) || fallbackId,
      sequence,
      puzzle: cleanText(solve.puzzle, 100, '3x3') || '3x3',
      puzzleLabel: cleanText(solve.puzzleLabel, 48),
      puzzleType: cleanText(solve.puzzleType, 24),
      time,
      penalty: ['', '+2', 'DNF'].includes(solve.penalty) ? solve.penalty : '',
      note: cleanText(solve.note, 500),
      scramble: cleanText(solve.scramble, 500),
      splits,
      date,
      retryLastSolveCount: Number.isSafeInteger(retryCount) && retryCount >= 0 ? retryCount : null,
      retryOf: cleanText(solve.retryOf, 120),
      retryOriginalTime: retryOriginalTime > 0 ? retryOriginalTime : null,
      retryOriginalPenalty: ['', '+2', 'DNF'].includes(solve.retryOriginalPenalty) ? solve.retryOriginalPenalty : '',
      importFingerprint: cleanText(solve.importFingerprint, 40),
      challengeId: cleanText(solve.challengeId, 80),
      challengeSolveNumber: Number.isSafeInteger(Number(solve.challengeSolveNumber)) ? Math.max(0, Math.min(5, Number(solve.challengeSolveNumber))) : null
    };
  }).filter(Boolean);
  const savedSolveCounter = Number(src.solveCounter);
  d.solveCounter = Math.max(
    Number.isSafeInteger(savedSolveCounter) && savedSolveCounter >= 0 ? savedSolveCounter : 0,
    d.solves.length,
    ...d.solves.map(solve => solve.sequence || 0)
  );

  d.deletedSolves = (Array.isArray(src.deletedSolves) ? src.deletedSolves : []).slice(-2000).filter(isRecord).map((solve, deletedIndex) => {
    const time = cleanPositiveNumber(solve.time, NaN);
    if (!Number.isFinite(time)) return null;
    const date = cleanDate(solve.date);
    const retryCount = solve.retryLastSolveCount == null ? NaN : Number(solve.retryLastSolveCount);
    const retryOriginalTime = cleanPositiveNumber(solve.retryOriginalTime, 0, true);
    const rawSequence = Number(solve.sequence);
    const sequence = Number.isSafeInteger(rawSequence) && rawSequence > 0 ? rawSequence : 1;
    return {
      id: cleanText(solve.id, 120, `deleted-${deletedIndex}-${date.replace(/[^0-9]/g, '')}-${time.toFixed(3).replace('.', '-')}`),
      sequence,
      puzzle: cleanText(solve.puzzle, 100, '3x3') || '3x3',
      puzzleLabel: cleanText(solve.puzzleLabel, 48),
      puzzleType: cleanText(solve.puzzleType, 24),
      time,
      penalty: ['', '+2', 'DNF'].includes(solve.penalty) ? solve.penalty : '',
      note: cleanText(solve.note, 500), scramble: cleanText(solve.scramble, 500),
      splits: isRecord(solve.splits) ? solve.splits : {}, date, deletedAt: cleanDate(solve.deletedAt),
      retryLastSolveCount: Number.isSafeInteger(retryCount) && retryCount >= 0 ? retryCount : null,
      retryOf: cleanText(solve.retryOf, 120),
      retryOriginalTime: retryOriginalTime > 0 ? retryOriginalTime : null,
      retryOriginalPenalty: ['', '+2', 'DNF'].includes(solve.retryOriginalPenalty) ? solve.retryOriginalPenalty : '',
      importFingerprint: cleanText(solve.importFingerprint, 40),
      challengeId: cleanText(solve.challengeId, 80),
      challengeSolveNumber: Number.isSafeInteger(Number(solve.challengeSolveNumber)) ? Math.max(0, Math.min(5, Number(solve.challengeSolveNumber))) : null
    };
  }).filter(Boolean);
  d.solveCounter = Math.max(d.solveCounter, ...d.deletedSolves.map(solve => solve.sequence || 0));
  // Only solves completed in CubelySource advance retry checkpoints. Imported solves
  // still receive a unique sequence, but do not count as 100 new practice solves.
  const savedPracticeCounter = Number(src.practiceSolveCounter);
  d.practiceSolveCounter = Number.isSafeInteger(savedPracticeCounter) && savedPracticeCounter >= 0
    ? Math.max(savedPracticeCounter, 0)
    : d.solveCounter; // One-time migration: preserve the previous checkpoint baseline.

  d.exerciseSessions = (Array.isArray(src.exerciseSessions) ? src.exerciseSessions : []).slice(-5000).filter(isRecord).map(item => ({
    name: cleanText(item.name, 100, 'Training session'),
    step: cleanText(item.step, 32),
    drillId: cleanText(item.drillId, 100),
    methodGroup: cleanText(item.methodGroup, 48),
    minutes: cleanPositiveNumber(item.minutes, 0, true),
    completed: item.completed === true,
    checkedTasks: Math.floor(cleanPositiveNumber(item.checkedTasks, 0, true)),
    totalTasks: Math.floor(cleanPositiveNumber(item.totalTasks, 0, true)),
    date: cleanDate(item.date)
  }));

  d.algorithmAttempts = (Array.isArray(src.algorithmAttempts) ? src.algorithmAttempts : []).slice(-1000).filter(item =>
    isRecord(item) && typeof item.correct === 'boolean' && !!cleanText(item.caseId, 120)
  ).map(item => ({
    caseId: cleanText(item.caseId, 120),
    caseTitle: cleanText(item.caseTitle, 160),
    set: cleanText(item.set, 48),
    correct: item.correct,
    mode: cleanText(item.mode, 32),
    date: cleanDate(item.date)
  }));

  d.customTrainingSessions = (Array.isArray(src.customTrainingSessions) ? src.customTrainingSessions : []).slice(-500).filter(isRecord).map(session => {
    const tasks = (Array.isArray(session.tasks) ? session.tasks : []).slice(0, 50).filter(isRecord).map(task => ({
      text: cleanText(task.text, 250),
      done: task.done === true,
      drillId: cleanText(task.drillId, 100),
      minutes: cleanPositiveNumber(task.minutes, 0, true)
    })).filter(task => task.text);
    return {
      id: cleanText(session.id, 120),
      name: cleanText(session.name, 48, 'Training session') || 'Training session',
      description: cleanText(session.description, 140),
      tasks,
      estimatedMinutes: cleanPositiveNumber(session.estimatedMinutes, 0, true),
      targetMinutes: cleanPositiveNumber(session.targetMinutes, 0, true),
      trainingLevel: cleanText(session.trainingLevel, 24),
      focus: cleanText(session.focus, 40),
      createdAt: cleanDate(session.createdAt),
      completedAt: session.completedAt ? cleanDate(session.completedAt) : '',
      completed: session.completed === true || (session.completed !== false && tasks.length > 0 && tasks.every(task => task.done)),
      smartPlan: session.smartPlan === true
    };
  }).filter(session => session.id && session.tasks.length);
  d.activeCustomSessionId = cleanText(src.activeCustomSessionId, 120) || null;
  if (!d.customTrainingSessions.some(session => session.id === d.activeCustomSessionId && !session.completedAt)) d.activeCustomSessionId = null;

  d.customAlgs = (Array.isArray(src.customAlgs) ? src.customAlgs : []).slice(-1000).filter(item =>
    isRecord(item) && cleanText(item.id, 120) && cleanText(item.title, 80) && cleanText(item.alg, 300) && cleanText(item.set, 48)
  ).map(item => ({
    id: cleanText(item.id, 120),
    title: cleanText(item.title, 80),
    alg: cleanText(item.alg, 300),
    set: cleanText(item.set, 48),
    goal: 'custom'
  }));
  d.favorites = [...new Set((Array.isArray(src.favorites) ? src.favorites : []).filter(id => typeof id === 'string').map(id => id.slice(0, 120)))].slice(0, 5000);

  const rawReviewDates = isRecord(src.reviewDates) ? src.reviewDates : {};
  d.reviewDates = Object.fromEntries(Object.entries(rawReviewDates).filter(([key, value]) =>
    !!cleanText(key, 120) && Number.isFinite(Number(value)) && Number(value) >= 0
  ).map(([key, value]) => [key.slice(0, 120), Number(value)]));
  const rawAlgorithmStatus = isRecord(src.algorithmStatus) ? src.algorithmStatus : {};
  d.algorithmStatus = Object.fromEntries(Object.entries(rawAlgorithmStatus).filter(([key, value]) =>
    !!cleanText(key, 120) && ['New', 'Learning', 'Learned'].includes(value)
  ).map(([key, value]) => [key.slice(0, 120), value]));
  const rawLearnProgress = isRecord(src.learnProgress) ? src.learnProgress : {};
  d.learnProgress = Object.fromEntries(Object.entries(rawLearnProgress).filter(([key]) => !!cleanText(key, 120)).map(([key, value]) => [key.slice(0, 120), value === true]));

  const rawPreferences = isRecord(src.trainingPreferences) ? src.trainingPreferences : {};
  d.trainingPreferences = { level: ['adaptive', 'foundations', 'intermediate', 'advanced'].includes(rawPreferences.level) ? rawPreferences.level : 'adaptive' };
  const rawDrillStats = isRecord(src.trainingDrillStats) ? src.trainingDrillStats : {};
  d.trainingDrillStats = Object.fromEntries(Object.entries(rawDrillStats).filter(([id, stats]) => !!cleanText(id, 100) && isRecord(stats)).map(([id, stats]) => [id.slice(0, 100), {
    completions: Math.floor(cleanPositiveNumber(stats.completions, 0, true)),
    checkedTasks: Math.floor(cleanPositiveNumber(stats.checkedTasks, 0, true)),
    totalTasks: Math.floor(cleanPositiveNumber(stats.totalTasks, 0, true)),
    lastCompleted: cleanDate(stats.lastCompleted)
  }]));

  const rawAchievements = Array.isArray(src.achievements) ? src.achievements : [];
  d.achievements = rawAchievements.filter(isRecord).map(item => ({
    id: cleanText(item.id, 80), date: cleanDate(item.date)
  })).filter(item => item.id).slice(-100);
  d.goalAchievements = [...new Set((Array.isArray(src.goalAchievements) ? src.goalAchievements : [])
    .filter(item => typeof item === 'string' && item.length <= 180))].slice(-1000);

  if (![...PUZZLES, ...d.customEvents].some(puzzle => puzzle.id === src.puzzle)) d.puzzle = '3x3';
  else d.puzzle = src.puzzle;
  return d;
}
function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(DATA_KEY));
    return saved ? normalize(saved) : clone(DEFAULTS);
  } catch { return clone(DEFAULTS); }
}
function save() {
  try {
    // History keeps only the newest 1,000 solves. Sequence numbers remain monotonic,
    // so retry checkpoints still work even after older records roll out of the list.
    if (Array.isArray(data.solves) && data.solves.length > SOLVE_HISTORY_LIMIT) {
      const removeCount = data.solves.length - SOLVE_HISTORY_LIMIT;
      data.solves.splice(0, removeCount);
      if (Number.isInteger(lastIndex)) {
        lastIndex -= removeCount;
        if (lastIndex < 0) lastIndex = null;
      }
    }
    // Serialize before writing so circular or invalid state never partially replaces a save.
    const serialized = JSON.stringify(data);
    localStorage.setItem(DATA_KEY, serialized);
    const status = $('#saveState');
    if (status) { status.textContent = '● Saved on this device'; status.title = 'Your solves and settings are saved in this browser on this device. Export a backup to move them or keep another copy.'; }
    return true;
  } catch (error) {
    const status = $('#saveState');
    if (status) { status.textContent = '● Save failed'; status.title = 'Your latest changes could not be saved on this device. Export a backup if your existing data is still available, and check browser storage.'; }
    console.error('CubelySource could not save local data.', error);
    return false;
  }
}

// Flush the latest in-memory preferences before any full-page navigation. This is
// particularly important for range controls, whose final value may have changed
// immediately before the user taps another navigation link.
window.addEventListener('pagehide', () => { save(); });

// Keep a second open tab from writing an older snapshot over newer solves/settings.
// The storage event fires in every same-origin tab except the one that made the save.
function syncDataFromExternalStorage() {
  try {
    const raw = localStorage.getItem(DATA_KEY);
    if (!raw) return;
    data = normalize(JSON.parse(raw));
    if (typeof applySettings === 'function') applySettings();
    if (typeof render === 'function' && !running && !inspecting) render();
  } catch (error) {
    console.warn('Could not sync CubelySource data from another tab.', error);
  }
}
window.addEventListener('storage', event => {
  if (event.key === DATA_KEY && event.newValue) syncDataFromExternalStorage();
});

// A page restored from the browser's back/forward cache keeps its old JavaScript
// memory. Reload local data and refresh server-managed account flags on restoration.
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  syncDataFromExternalStorage();
  window.CubelySourceAuth?.syncAccountMetadata?.();
});

function safe(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function toast(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2200);
}
function focusAppWorkspace() {
  // Return focus to the app workspace so keyboard shortcuts reach the intended controls.
  const app = $('#app');
  if (!app) return false;
  app.setAttribute('tabindex', '-1');
  app.focus({ preventScroll: true });
  return document.activeElement === app;
}
function fmt(seconds) {
  if (seconds == null || !Number.isFinite(Number(seconds)) || Number(seconds) < 0) return '—';
  const digits = Number(data?.settings?.decimals) === 3 ? 3 : 2;
  const scale = 10 ** digits;
  // Round the complete duration before splitting minutes and seconds, so 59.999
  // cannot render as 60.00 and 599.999 cannot render as 9:60.00.
  const roundedUnits = Math.round(Number(seconds) * scale);
  const roundedSeconds = roundedUnits / scale;
  if (roundedSeconds < 60) return roundedSeconds.toFixed(digits);
  const wholeMinutes = Math.floor(roundedUnits / (60 * scale));
  const remainderUnits = roundedUnits % (60 * scale);
  return `${wholeMinutes}:${(remainderUnits / scale).toFixed(digits).padStart(digits + 3, '0')}`;
}
function shuffle(list) {
  const r = [...list];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

// ----- Puzzles ---------------------------------------------------------------
function allPuzzleEvents() { return [...PUZZLES, ...data.customEvents]; }
function puzzleInfo(id = data.puzzle) { return allPuzzleEvents().find(p => p.id === id) || PUZZLES[0]; }
function currentEventIs2x2() { return data.puzzle === '2x2' || puzzleInfo().scrambleType === '2x2'; }
function solveList(id = data.puzzle) { return data.solves.filter(s => (s.puzzle || '3x3') === id); }
function latestSolveIndexForPuzzle(id = data.puzzle) {
  for (let i = data.solves.length - 1; i >= 0; i--) {
    if ((data.solves[i].puzzle || '3x3') === id) return i;
  }
  return null;
}
function goalsFor(id = data.puzzle) {
  if (id === '3x3') return { ...data.goals };
  const event = puzzleInfo(id);
  return { ...DEFAULTS.goals, ...(EVENT_GOAL_DEFAULTS[event.scrambleType] || {}), ...(PUZZLE_GOALS[id] || {}), ...(data.puzzleGoals[id] || {}) };
}
function setGoals(id, goals) {
  if (id === '3x3') data.goals = { ...data.goals, ...goals };
  else data.puzzleGoals[id] = { ...(data.puzzleGoals[id] || {}), ...goals };
}
function makeScramble(id = data.puzzle) {
  if (PAGE_NAME !== 'Timer') return ''; // Never consume a scramble while the user visits another page.
  if (window.CubelySourceChallenges?.isActive?.()) return window.CubelySourceChallenges.currentScramble?.() || '';
  const type = puzzleInfo(id).scrambleType || id;
  if (type === 'other') return ''; // Custom events use a scramble supplied by the user.
  // On page reload, restore the current imported item before taking another from the queue.
  const provider = window.CubelySourceScrambles;
  return provider ? provider.take(id, type) : '';
}
function nextScramble(id = data.puzzle) {
  const type = puzzleInfo(id).scrambleType || id;
  if (type === 'other') return '';
  const provider = window.CubelySourceScrambles;
  return provider?.next ? provider.next(id, type) : makeScramble(id);
}
window.CubelySourceScrambleContext = () => ({
  id: data.puzzle,
  type: puzzleInfo(data.puzzle).scrambleType || data.puzzle,
  label: puzzleInfo(data.puzzle).label
});
window.CubelySourceRefreshScramble = () => {
  if (timerIsBusy() || window.CubelySourceChallenges?.isActive?.() || scramble) return false;
  scramble = makeScramble();
  render();
  return !!scramble;
};
function puzzleBar(extraActions = '') {
  const current = puzzleInfo();
  const busyAttribute = timerIsBusy() ? 'disabled aria-disabled=\"true\"' : '';
  const eventButton = p => `<button type=\"button\" class=\"event-menu-option ${p.id === data.puzzle ? 'is-active' : ''} ${p.id.startsWith('custom-') ? 'custom-event-chip' : ''}\" ${busyAttribute} aria-pressed=\"${p.id === data.puzzle ? 'true' : 'false'}\" data-action=\"puzzle\" data-id=\"${safe(p.id)}\"><span>${safe(p.label)}</span>${p.id === data.puzzle ? '<span class=\"event-menu-check\" aria-hidden=\"true\">✓</span>' : ''}</button>`;
  const officialButtons = PUZZLES.map(eventButton).join('');
  const customButtons = data.customEvents.map(eventButton).join('');
  const manageEventsOption = `<button type="button" class="event-menu-manage" ${busyAttribute} data-action="custom-event-manager"><span>Manage events</span><span aria-hidden="true">›</span></button>`;
  const eventMenu = eventMenuOpen ? `<div class="event-menu" id="eventMenu" role="group" aria-label="Choose an event or manage events"><div class="event-menu-section">WCA events</div>${officialButtons}${customButtons ? `<div class="event-menu-section custom-events-heading">Your events</div>${customButtons}` : ''}${manageEventsOption}</div>` : '';
  return `<div class="event-switcher"><div class="event-picker"><button type="button" class="event-picker-trigger" id="eventMenuToggle" ${busyAttribute} data-action="toggle-event-menu" aria-haspopup="true" aria-expanded="${eventMenuOpen ? 'true' : 'false'}" aria-controls="eventMenu"><span class="event-picker-current"><span class="event-picker-label">Event</span><strong>${safe(current.label)}</strong></span><svg class="event-picker-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button>${eventMenu}</div>${extraActions ? `<div class="event-switcher-actions">${extraActions}</div>` : ''}</div>`;
}
function closeEventMenu() {
  eventMenuOpen = false;
  $('#eventMenu')?.remove();
  $('#eventMenuToggle')?.setAttribute('aria-expanded', 'false');
}
function setPuzzle(id) {
  closeEventMenu();
  if (window.CubelySourceChallenges?.isActive?.()) { toast('The Daily Challenge is locked to its assigned 3×3 scrambles.'); closeEventMenu(); return; }
  if (id === data.puzzle || !allPuzzleEvents().some(p => p.id === id)) { closeEventMenu(); return; }
  if (timerIsBusy()) return toast('Finish or cancel the current timer state before changing events.');
  if (typeof hasUnsavedSolve === 'function' && hasUnsavedSolve() && !confirm('Your previous solve has not been saved. Discard it and switch events?')) return;
  data.puzzle = id;
  if (PAGE_NAME === 'History') { historyVisibleCount = 100; retryVisibleCount = 5; }
  if (!puzzleInfo().splits) mode = 'Normal';
  save(); scramble = makeScramble(); clearTimerState(); render();
}
function customEventManager() {
  if (timerIsBusy()) return toast('Finish or cancel the current timer state before managing events.');
  const rows = data.customEvents.length ? data.customEvents.map(e => {
    const used = data.solves.some(s => s.puzzle === e.id);
    return `<div class="custom-event-row"><div><strong>${safe(e.label)}</strong><small>${e.scrambleType === 'other' ? 'Manual scramble' : safe(scrambleTypeLabel(e.scrambleType)) + ' scramble'}${e.splits ? ' · CFOP splits enabled' : ''}${used ? ' · has solve history' : ''}</small></div><button class="button small danger" data-action="delete-custom-event" data-id="${safe(e.id)}" ${used ? 'disabled title="Delete its solves first"' : ''}>Remove</button></div>`;
  }).join('') : '<div class="empty">No custom events yet. Create one below.</div>';
  const customEventQuota = hasPlusAccess() ? 'Unlimited custom events with Plus.' : `${data.customEvents.length}/2 included custom-event slots used. Plus unlocks unlimited events.`;
  const eventCreation = (!hasPlusAccess() && data.customEvents.length >= 2)
    ? plusGateCard('Unlimited custom events', 'You have used both included custom-event slots. Upgrade once for unlimited named events.', 'custom-events')
    : `<div class="section"><h3>New event</h3><div class="field"><label for="customEventName">Event name</label><input id="customEventName" maxlength="32" placeholder="e.g. 3x3-2 or 6x6 OH"></div><div class="field"><label for="customEventType">Scramble type</label><select id="customEventType"><optgroup label="WCA events"><option value="2x2">2×2</option><option value="3x3" selected>3×3</option><option value="4x4">4×4</option><option value="5x5">5×5</option><option value="6x6">6×6</option><option value="7x7">7×7</option><option value="333oh">3×3 One-Handed</option><option value="333bf">3×3 Blindfolded</option><option value="333fm">3×3 Fewest Moves</option><option value="333mbf">3×3 Multi-Blind</option><option value="444bf">4×4 Blindfolded</option><option value="555bf">5×5 Blindfolded</option><option value="clock">Clock</option><option value="minx">Megaminx</option><option value="pyram">Pyraminx</option><option value="skewb">Skewb</option><option value="sq1">Square-1</option></optgroup><option value="other">Other — enter scramble manually</option></select></div><label class="check-row"><input id="customEventSplits" type="checkbox" checked> Enable Cross / F2L / OLL / PLL splits</label><p class="tiny muted">All 17 WCA event types are available for automatic practice scrambles. You can also import a .txt or .csv scramble list, with one scramble per line. Choose Other to enter a single custom scramble manually. CFOP splits are optional.</p></div>`;
  modal('Manage events', `<p class="sub">Create events with your own names. Each event gets its own timer selection, statistics and solve history.</p><div class="settings-note"><strong>${customEventQuota}</strong><span>Your existing events remain available. Two custom events are included with the standard account.</span></div><div class="custom-event-list">${rows}</div>${eventCreation}`, '<button class="button ghost" data-action="close">Close</button>' + ((!hasPlusAccess() && data.customEvents.length >= 2) ? '' : '<button class="button primary" data-action="create-custom-event">Create event</button>'));
}
function createCustomEvent() {
  if (timerIsBusy()) return toast('Finish or cancel the current timer state before creating an event.');
  if (typeof hasUnsavedSolve === 'function' && hasUnsavedSolve() && !confirm('Your previous solve has not been saved. Discard it and create this event?')) return;
  if (!hasPlusAccess() && data.customEvents.length >= 2) { openPlusDialog('Unlimited custom events'); return; }
  const label = $('#customEventName')?.value.trim();
  const scrambleType = $('#customEventType')?.value;
  const splitsEnabled = !!$('#customEventSplits')?.checked;
  if (!label) return toast('Enter an event name.');
  if (label.length > 32) return toast('Event names can be up to 32 characters.');
  if (!['2x2','3x3','4x4','5x5','6x6','7x7','333oh','333bf','333fm','333mbf','444bf','555bf','clock','minx','pyram','skewb','sq1','other'].includes(scrambleType)) return toast('Choose a scramble type.');
  if (allPuzzleEvents().some(e => e.label.toLowerCase() === label.toLowerCase())) return toast('An event with that name already exists.');
  const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  data.customEvents.push({ id, label, scrambleType, splits: splitsEnabled });
  data.puzzle = id;
  mode = 'Normal';
  if (splitsEnabled) mode = 'Split';
  save(); closeModal(); clearTimerState(); scramble = makeScramble(); render();
  toast(`${label} created.`);
}
function deleteCustomEvent(id) {
  if (timerIsBusy()) return toast('Finish or cancel the current timer state before removing an event.');
  const event = data.customEvents.find(e => e.id === id);
  if (!event) return;
  if (data.puzzle === id && typeof hasUnsavedSolve === 'function' && hasUnsavedSolve() && !confirm('Your current solve has not been saved. Discard it and remove this event?')) return;
  if (data.solves.some(s => s.puzzle === id)) return toast('Delete this event’s solves before removing the event.');
  data.customEvents = data.customEvents.filter(e => e.id !== id);
  if (data.puzzle === id) { data.puzzle = '3x3'; mode = 'Normal'; scramble = makeScramble(); clearTimerState(); }
  save(); customEventManager(); render();
  toast(`${event.label} removed.`);
}


// ----- Statistics helpers ----------------------------------------------------
function timeOf(solve) { return solve.penalty === 'DNF' ? null : Number(solve.time) + (solve.penalty === '+2' ? 2 : 0); }
function average(count, list = solveList()) {
  if (!Number.isSafeInteger(count) || count < 1 || !Array.isArray(list) || list.length < count) return null;
  const ordered = list.slice(-count)
    .map(solve => timeOf(solve))
    .map(value => value == null || !Number.isFinite(value) ? Infinity : value)
    .sort((a, b) => a - b);
  // Mo3 is a mean of all three solves. Ao5/Ao12 trim one fastest and one slowest;
  // Ao100/Ao1000 trim 5% from each end, matching the usual cubing average convention.
  const trimEachSide = count >= 100 ? Math.floor(count * 0.05) : count >= 5 ? 1 : 0;
  const included = ordered.slice(trimEachSide, ordered.length - trimEachSide);
  if (!included.length || included.some(value => !Number.isFinite(value))) return null;
  return included.reduce((sum, value) => sum + value, 0) / included.length;
}

// ACHIEVEMENTS — stored locally and checked after each newly saved solve.
const ACHIEVEMENT_DEFINITIONS = [
  { id: 'first-solve', title: 'First solve', description: 'Record your first timed solve.', icon: '✦', goal: 1, kind: 'solves' },
  { id: 'twelve-solves', title: 'Average ready', description: 'Record 12 solves and unlock your first full Ao12.', icon: '◷', goal: 12, kind: 'solves' },
  { id: 'quarter-century', title: 'Getting warmed up', description: 'Record 25 solves.', icon: '25', goal: 25, kind: 'solves' },
  { id: 'half-century', title: 'Half century', description: 'Record 50 solves.', icon: '50', goal: 50, kind: 'solves' },
  { id: 'century', title: 'Century', description: 'Record 100 solves.', icon: '100', goal: 100, kind: 'solves' },
  { id: 'quarter-thousand', title: 'Quarter thousand', description: 'Record 250 solves.', icon: '250', goal: 250, kind: 'solves' },
  { id: 'five-hundred', title: 'Dedicated', description: 'Record 500 solves.', icon: '500', goal: 500, kind: 'solves' },
  { id: 'thousand', title: 'One thousand', description: 'Record 1,000 solves.', icon: '1K', goal: 1000, kind: 'solves' },
  { id: 'two-thousand-five-hundred', title: '2,500 club', description: 'Record 2,500 solves.', icon: '2.5K', goal: 2500, kind: 'solves' },
  { id: 'five-thousand', title: '5,000 club', description: 'Record 5,000 solves.', icon: '5K', goal: 5000, kind: 'solves' },
  { id: 'split-specialist', title: 'Split specialist', description: 'Record 10 complete Cross, F2L, OLL and PLL split solves.', icon: '◫', goal: 10, kind: 'splits' },
  { id: 'split-veteran', title: 'Split veteran', description: 'Record 50 complete split solves.', icon: '50×', goal: 50, kind: 'splits' },
  { id: 'three-day-streak', title: 'Three-day rhythm', description: 'Practise on three consecutive days.', icon: '3D', goal: 3, kind: 'streak' },
  { id: 'week-streak', title: 'Weekly rhythm', description: 'Practise on seven consecutive days.', icon: '7D', goal: 7, kind: 'streak' },
  { id: 'algorithm-collector', title: 'Algorithm collector', description: 'Mark 10 algorithms as learned.', icon: 'ALG', goal: 10, kind: 'algorithms' },
  { id: 'lesson-graduate', title: 'Lesson graduate', description: 'Complete 10 learning lessons.', icon: '10L', goal: 10, kind: 'lessons' },
  { id: 'goal-crusher', title: 'Goal crusher', description: 'Get an Ao12 below your overall time goal.', icon: '★', goal: 1, kind: 'goal' }
];
function longestSolveStreak() {
  const days = [...new Set(data.solves.map(item => {
    const date = new Date(item.date || '');
    return Number.isNaN(date.getTime()) ? '' : `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  }).filter(Boolean))].map(key => {
    const [year, month, day] = key.split('-').map(Number);
    return Date.UTC(year, month, day) / 86400000;
  }).sort((a, b) => a - b);
  let best = 0, current = 0, previous = null;
  for (const day of days) {
    current = previous != null && day === previous + 1 ? current + 1 : 1;
    best = Math.max(best, current);
    previous = day;
  }
  return best;
}
function achievementMetricValue(definition) {
  switch (definition.kind) {
    case 'solves': return Math.max(Number(data.solveCounter) || 0, data.solves.length);
    case 'splits': return completeSplitSolveCount();
    case 'streak': return longestSolveStreak();
    case 'algorithms': return Object.values(data.algorithmStatus || {}).filter(value => value === 'Learned').length;
    case 'lessons': return Object.values(data.learnProgress || {}).filter(Boolean).length;
    case 'goal': return hasAchievement('goal-crusher') ? 1 : 0;
    default: return 0;
  }
}
function hasAchievement(id) { return data.achievements.some(item => item.id === id); }
function completeSplitSolveCount() {
  return data.solves.filter(item => STEPS.every(step => item.splits && item.splits[step] != null && Number.isFinite(Number(item.splits[step])))).length;
}
function goalAchievementKey(puzzleId, goal) { return `${puzzleId}:${Number(goal).toFixed(2)}`; }
function initializeAchievementState() {
  for (const definition of ACHIEVEMENT_DEFINITIONS) {
    if (definition.kind === 'goal') continue;
    if (achievementMetricValue(definition) >= definition.goal && !hasAchievement(definition.id)) {
      data.achievements.push({ id: definition.id, date: data.solves.at(-1)?.date || new Date().toISOString() });
    }
  }
  let anyGoalMet = false;
  for (const event of allPuzzleEvents()) {
    const target = Number(goalsFor(event.id).total);
    const ao12 = average(12, solveList(event.id));
    if (Number.isFinite(target) && target > 0 && ao12 != null && ao12 < target) {
      data.goalAchievements.push(goalAchievementKey(event.id, target));
      anyGoalMet = true;
    }
  }
  data.goalAchievements = [...new Set(data.goalAchievements)].slice(-1000);
  if (anyGoalMet && !hasAchievement('goal-crusher')) data.achievements.push({ id: 'goal-crusher', date: data.solves.at(-1)?.date || new Date().toISOString() });
}
function collectSolveAchievements(solve) {
  const newlyUnlocked = [];
  const unlock = id => {
    if (hasAchievement(id)) return;
    const definition = ACHIEVEMENT_DEFINITIONS.find(item => item.id === id);
    if (!definition) return;
    data.achievements.push({ id, date: new Date().toISOString() });
    newlyUnlocked.push({ type: 'achievement', ...definition });
  };
  for (const definition of ACHIEVEMENT_DEFINITIONS) {
    if (definition.kind !== 'goal' && achievementMetricValue(definition) >= definition.goal) unlock(definition.id);
  }

  const puzzleId = solve.puzzle || '3x3';
  const target = Number(goalsFor(puzzleId).total);
  const ao12 = average(12, solveList(puzzleId));
  const key = goalAchievementKey(puzzleId, target);
  if (Number.isFinite(target) && target > 0 && ao12 != null && ao12 < target && !data.goalAchievements.includes(key)) {
    data.goalAchievements.push(key);
    data.goalAchievements = data.goalAchievements.slice(-1000);
    unlock('goal-crusher');
    newlyUnlocked.push({
      type: 'goal', title: 'Goal reached!', description: `${puzzleInfo(puzzleId).label} Ao12 is now below your target.`,
      icon: '🏆', ao12, target, puzzleLabel: puzzleInfo(puzzleId).label
    });
  }
  return newlyUnlocked;
}
function showPendingAchievementPopup() {
  if (!pendingAchievementPopup.length || $('#modalBackdrop')?.classList.contains('show')) return;
  const awards = pendingAchievementPopup.splice(0);
  const goal = awards.find(item => item.type === 'goal');
  const unlocked = awards.filter(item => item.type === 'achievement');
  const awardRows = unlocked.map(item => `<div class="achievement-popup-row"><span class="achievement-icon">${safe(item.icon)}</span><span><strong>${safe(item.title)}</strong><small>${safe(item.description)}</small></span></div>`).join('');
  const goalPanel = goal ? `<div class="goal-reached-panel"><span class="achievement-icon">🏆</span><div><strong>${safe(goal.puzzleLabel)} goal reached!</strong><p>Ao12: <b>${fmt(goal.ao12)}s</b> · Goal: <b>${fmt(goal.target)}s</b></p><small>Your Ao12 is now faster than the goal you set.</small></div></div>` : '';
  modal(goal ? 'Goal reached!' : 'Achievement unlocked', `<div class="achievement-popup"><div class="achievement-popup-mark">${goal ? '🏆' : '✦'}</div><p class="sub">${goal ? 'You beat your target with a faster Ao12.' : 'A new milestone has been added to your achievements.'}</p>${goalPanel}${awardRows}</div>`, '<button class="button primary" data-action="close">Awesome</button>');
  $('#modal').classList.add('achievement-modal');
}
function stepAverage(step, id) {
  const ids = id ? [id] : allPuzzleEvents().filter(p => p.splits).map(p => p.id);
  const values = data.solves.filter(s => ids.includes(s.puzzle || '3x3')).slice(-12)
    .map(s => s.splits?.[step]).filter(n => n !== null && n !== undefined && Number.isFinite(Number(n))).map(Number);
  return values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
}
function stats() {
  const list = solveList();
  const validTimes = list.map(timeOf).filter(n => n != null && Number.isFinite(n));
  return {
    single: list.length ? timeOf(list[list.length - 1]) : null,
    best: validTimes.length ? Math.min(...validTimes) : null,
    mo3: average(3, list),
    ao5: average(5, list),
    ao12: average(12, list),
    ao100: average(100, list)
  };
}
function ranking(id) {
  const goals = goalsFor(id);
  return STEPS.map(step => ({ step, current: stepAverage(step, id), goal: Number(goals[step]) }))
    .filter(x => x.current != null).map(x => ({ ...x, gap: x.current - x.goal }))
    .sort((a, b) => b.gap / b.goal - a.gap / a.goal);
}
function recommendations() {
  // 2×2 has a different solving structure; never apply CFOP split targets to it.
  if (currentEventIs2x2()) {
    return {
      step: '2×2', order: [], drills: ['2x2-slow-solves', '2x2-first-layer', '2x2-ortega'].map(id => DRILLS.find(d => d.id === id)).filter(Boolean),
      reason: 'Use first-layer planning and Ortega practice. Review OLL/PBL recognition separately from turning speed.'
    };
  }
  const id = puzzleInfo().splits ? data.puzzle : '3x3';
  const splitSolves = solveList(id).filter(s => s.splits && STEPS.every(step => s.splits[step] !== null && s.splits[step] !== undefined && s.splits[step] !== '' && Number.isFinite(Number(s.splits[step]))));
  const order = ranking(id);
  // A handful of complete split solves is needed before calling a stage the user's weakness.
  if (splitSolves.length < 5 || !order.length) {
    return {
      step: 'Balanced', order: [], drills: ['inspection', 'slow-solves', 'f2l-slow'].map(drill => DRILLS.find(d => d.id === drill)).filter(Boolean),
      reason: `Personal stage recommendations need at least 5 complete Split solves for ${puzzleInfo(id).label || 'this event'}. Until then, build solid inspection, smooth solving and F2L fundamentals.`
    };
  }
  const aboveTarget = order.filter(x => x.gap > 0);
  if (!aboveTarget.length) {
    return {
      step: 'Consistency', order, drills: ['timed-averages', 'slow-solves', 'reconstruction'].map(drill => DRILLS.find(d => d.id === drill)).filter(Boolean),
      reason: 'Your recorded stage averages are meeting their targets. Focus on consistency, clean transitions and reviewing outlier solves rather than forcing speed.'
    };
  }
  const step = aboveTarget[0].step;
  const idsByStep = {
    Cross: ['cross-plan', 'cross-to-first-pair', 'cross-efficiency'],
    F2L: ['f2l-slow', 'blind-f2l-tracking', 'f2l-look'],
    OLL: ['oll-rec', 'recognition-review', 'oll-drill'],
    PLL: ['pll-rec', 'recognition-review', 'pll-drill']
  };
  const drills = (idsByStep[step] || []).map(drill => DRILLS.find(d => d.id === drill)).filter(Boolean);
  return {
    step, order, drills,
    reason: `${step} is currently furthest above its target in your last 12 available split averages. Work on accuracy first, then check whether the improvement transfers to full solves.`
  };
}

// ----- Navigation and rendering ----------------------------------------------
function updatePracticeSubnav(name) {
  // Page content already contains its own practice navigation.
  document.querySelectorAll('.practice-subnav').forEach(nav => {
    if (!nav.closest('#app')) nav.remove();
  });
}
function applyAppRoute(name, url, { push = true, replace = false } = {}) {
  if (!PAGE_FILES[name]) return false;
  if (PAGE_NAME === 'Practice') {
    practiceOpenFoldKeys = new Set($$('#app details.practice-fold[open][data-practice-fold]').map(section => section.dataset.practiceFold));
  }
  const destination = url instanceof URL ? url : new URL(url || PAGE_FILES[name], location.href);
  if (name === 'Timer') restorePendingSolveRetry();
  if (name === 'Algorithms') {
    const requestedSet = destination.searchParams.get('set');
    if (requestedSet) { algSet = requestedSet; algOpen = true; }
    else { algSet = ''; algOpen = false; }
  }
  PAGE_NAME = name;
  tab = ['Learn', 'Algorithms'].includes(name) ? 'Practice' : name;
  document.body.dataset.page = name;
  updatePracticeSubnav(name);
  if (push) history.pushState({ cubelyPage: name }, '', destination.pathname + destination.search + destination.hash);
  else if (replace) history.replaceState({ cubelyPage: name }, '', destination.pathname + destination.search + destination.hash);
  render();
  document.body.classList.remove('cubely-page-arrive');
  if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    requestAnimationFrame(() => document.body.classList.add('cubely-page-arrive'));
  }
  window.scrollTo(0, 0);
  window.dispatchEvent(new CustomEvent('cubely:pagechange', { detail: { name, url: destination.href } }));
  return true;
}
window.CubelySourceNavigate = (name, href) => applyAppRoute(name, new URL(href || PAGE_FILES[name], location.href));
function pageNameFromLocation() {
  const file = location.pathname.split('/').pop() || 'index.html';
  return PAGE_NAMES_BY_FILE[file] || null;
}
window.addEventListener('popstate', () => {
  const name = pageNameFromLocation();
  if (name) applyAppRoute(name, new URL(location.href), { push: false });
});
function showTab(name) {
  const file = PAGE_FILES[name];
  if (!file) return;
  if (PAGE_NAME === name) { render(); return; }
  applyAppRoute(name, new URL(file, location.href));
}
function navigatePracticeView(view) {
  const name = view === 'Learn' ? 'Learn' : view === 'Algs' ? 'Algorithms' : 'Practice';
  applyAppRoute(name, new URL(PAGE_FILES[name], location.href));
}
function enhanceInfoTooltips(scope = document) {
  const buttons = scope?.querySelectorAll?.('.info-dot[data-action="context-info"]') || [];
  buttons.forEach(button => {
    const title = String(button.dataset.title || 'More information').trim();
    const info = String(button.dataset.info || '').trim();
    const tooltip = info ? `${title}: ${info}` : title;
    if (!button.hasAttribute('aria-label') || button.getAttribute('aria-label') === 'i') {
      button.setAttribute('aria-label', `About ${title}${info ? `. ${info}` : ''}`);
    }
    if (!button.dataset.tooltip) button.dataset.tooltip = tooltip;
    if (!button.title) button.title = tooltip;
  });
}

function render() {
  // Preserve the user's open Practice sections when a training action re-renders the app.
  if (PAGE_NAME === 'Practice') {
    practiceOpenFoldKeys = new Set($$('#app details.practice-fold[open][data-practice-fold]').map(section => section.dataset.practiceFold));
  }
  const openPracticeFolds = PAGE_NAME === 'Practice' ? practiceOpenFoldKeys : null;
  const pages = {
    Timer: timerPage,
    Stats: statsPage,
    Practice: practicePage,
    Learn: learnPage,
    Algorithms: algorithmsPage,
    History: historyPage
  };
  const page = pages[PAGE_NAME] || timerPage;
  const typingTime = document.activeElement?.id === 'manualTime';
  $('#app').innerHTML = page();
  if (typingTime) $('#manualTime')?.focus();
  enhanceInfoTooltips($('#app'));
  if (typeof syncTimerControlAvailability === 'function') syncTimerControlAvailability();
  if (openPracticeFolds?.size) {
    $$('#app details.practice-fold[data-practice-fold]').forEach(section => {
      section.open = openPracticeFolds.has(section.dataset.practiceFold);
    });
  }
  updatePracticeSubnav(PAGE_NAME);

  const activeTab = ['Learn', 'Algorithms'].includes(PAGE_NAME) ? 'Practice' : PAGE_NAME;
  $$('#nav [data-tab]').forEach(link => {
    const active = link.dataset.tab === activeTab;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  if (PAGE_NAME === 'Stats') drawChart();
  window.CubelyI18n?.apply(document.body);
  showPendingAchievementPopup();
}

;
/* 18-i18n */
/* CubelySource interface translations. Non-English coverage is currently beta and incomplete. */
'use strict';

(() => {
// Interface languages. Hindi is listed first as the first Indian-language option;
// Simplified Chinese and Spanish are also prioritised for broad non-English reach.
const APP_LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी (India)', beta: true },
  { value: 'zh', label: '简体中文', beta: true },
  { value: 'es', label: 'Español', beta: true },
  { value: 'fr', label: 'Français', beta: true },
  { value: 'de', label: 'Deutsch', beta: true }
];

// Selected interface copy is translated locally. Non-English coverage is incomplete and marked Beta.
// Algorithm notation, case names, custom event names and user-created notes stay unchanged.
const APP_TRANSLATION_ROWS = [
  ['Timer','Temporizador','Chronomètre','Timer','टाइमर','计时器'],
  ['Stats','Estadísticas','Statistiques','Statistiken','आँकड़े','统计'],
  ['Practice','Práctica','Entraînement','Übung','अभ्यास','练习'],
  ['Train','Entrenar','S’entraîner','Trainieren','प्रशिक्षण','训练'],
  ['History','Historial','Historique','Verlauf','इतिहास','历史'],
  ['Learn','Aprender','Apprendre','Lernen','सीखें','学习'],
  ['Learning','Aprendizaje','Apprentissage','Lernen','सीखना','学习'],
  ['Algorithms','Algoritmos','Algorithmes','Algorithmen','एल्गोरिदम','算法'],
  ['Updates','Novedades','Nouveautés','Neuigkeiten','अपडेट','更新'],
  ['Settings','Ajustes','Paramètres','Einstellungen','सेटिंग्स','设置'],
  ['General','General','Général','Allgemein','सामान्य','通用'],
  ['Appearance','Apariencia','Apparence','Darstellung','रूप-रंग','外观'],
  ['Data','Datos','Données','Daten','डेटा','数据'],
  ['Account','Cuenta','Compte','Konto','खाता','账户'],
  ['Backup','Copia de seguridad','Sauvegarde','Sicherung','बैकअप','备份'],
  ['Import','Importar','Importer','Importieren','आयात','导入'],
  ['Export','Exportar','Exporter','Exportieren','निर्यात','导出'],
  ['Sign in','Iniciar sesión','Se connecter','Anmelden','साइन इन','登录'],
  ['Introduction','Introducción','Introduction','Einführung','परिचय','介绍'],
  ['PLUS MEMBER','MIEMBRO PLUS','MEMBRE PLUS','PLUS-MITGLIED','प्लस सदस्य','PLUS 会员'],
  ['Explore Plus','Explorar Plus','Découvrir Plus','Plus entdecken','Plus देखें','了解 Plus'],
  ['Beta translations are incomplete and some parts of CubelySource may remain in English. English is the fully supported language.','Las traducciones beta están incompletas y algunas partes de CubelySource pueden seguir en inglés. El inglés es el idioma totalmente compatible.','Les traductions bêta sont incomplètes et certaines parties de CubelySource peuvent rester en anglais. L’anglais est la seule langue entièrement prise en charge.','Die Beta-Übersetzungen sind unvollständig und einige Teile von CubelySource können weiterhin auf Englisch erscheinen. Englisch ist die vollständig unterstützte Sprache.','बीटा अनुवाद अधूरे हैं और CubelySource के कुछ हिस्से अंग्रेज़ी में रह सकते हैं। अंग्रेज़ी पूरी तरह समर्थित भाषा है।','测试版翻译尚不完整，CubelySource 的部分内容可能仍显示为英文。英文是目前完整支持的语言。'],
  ['Open','Abrir','Ouvrir','Öffnen','खोलें','打开'],
  ['Close','Cerrar','Fermer','Schließen','बंद करें','关闭'],
  ['Done','Listo','Terminé','Fertig','हो गया','完成'],
  ['Back','Atrás','Retour','Zurück','वापस','返回'],
  ['Next','Siguiente','Suivant','Weiter','आगे','下一步'],
  ['Start','Iniciar','Démarrer','Starten','शुरू करें','开始'],
  ['Pause','Pausar','Pause','Pausieren','रोकें','暂停'],
  ['Resume','Reanudar','Reprendre','Fortsetzen','फिर शुरू करें','继续'],
  ['Reset','Restablecer','Réinitialiser','Zurücksetzen','रीसेट','重置'],
  ['Save','Guardar','Enregistrer','Speichern','सहेजें','保存'],
  ['Save progress','Guardar progreso','Enregistrer la progression','Fortschritt speichern','प्रगति सहेजें','保存进度'],
  ['Search','Buscar','Rechercher','Suchen','खोजें','搜索'],
  ['Random','Aleatorio','Aléatoire','Zufällig','रैंडम','随机'],
  ['All','Todos','Tout','Alle','सभी','全部'],
  ['Open library','Abrir biblioteca','Ouvrir la bibliothèque','Bibliothek öffnen','लाइब्रेरी खोलें','打开库'],
  ['Beginner','Principiante','Débutant','Anfänger','शुरुआती','初级'],
  ['Intermediate','Intermedio','Intermédiaire','Fortgeschritten','मध्यम','中级'],
  ['Advanced','Avanzado','Avancé','Fortgeschritten','उन्नत','高级'],
  ['Recommended focus','Enfoque recomendado','Focus recommandé','Empfohlener Schwerpunkt','अनुशंसित अभ्यास','推荐重点'],
  ['For you','Para ti','Pour vous','Für dich','आपके लिए','为你推荐'],
  ['Your training','Tu entrenamiento','Votre entraînement','Dein Training','आपका प्रशिक्षण','你的训练'],
  ['Last 7 days','Últimos 7 días','7 derniers jours','Letzte 7 Tage','पिछले 7 दिन','最近 7 天'],
  ['Training history','Historial de entrenamiento','Historique d’entraînement','Trainingsverlauf','प्रशिक्षण इतिहास','训练记录'],
  ['Exercise library','Biblioteca de ejercicios','Bibliothèque d’exercices','Übungsbibliothek','अभ्यास लाइब्रेरी','练习库'],
  ['Build a smart session','Crear una sesión inteligente','Créer une séance intelligente','Intelligente Einheit erstellen','स्मार्ट सत्र बनाएँ','创建智能训练'],
  ['My sessions','Mis sesiones','Mes séances','Meine Einheiten','मेरे सत्र','我的训练'],
  ['Algorithm trainer','Entrenador de algoritmos','Entraînement aux algorithmes','Algorithmus-Trainer','एल्गोरिदम ट्रेनर','公式训练'],
  ['Focus timer','Temporizador de enfoque','Minuteur de concentration','Fokus-Timer','फोकस टाइमर','专注计时器'],
  ['Spaced recall','Repaso espaciado','Répétition espacée','Verteiltes Wiederholen','अंतराल दोहराव','间隔复习'],
  ['Metronome','Metrónomo','Métronome','Metronom','मेट्रोनोम','节拍器'],
  ['Search exercises…','Buscar ejercicios…','Rechercher des exercices…','Übungen suchen…','अभ्यास खोजें…','搜索练习…'],
  ['No matching exercises.','No hay ejercicios coincidentes.','Aucun exercice correspondant.','Keine passenden Übungen.','कोई मेल खाता अभ्यास नहीं।','没有匹配的练习。'],
  ['No training logged yet.','Aún no hay entrenamientos registrados.','Aucun entraînement enregistré.','Noch kein Training gespeichert.','अभी तक कोई प्रशिक्षण दर्ज नहीं।','尚无训练记录。'],
  ['Last','Último','Dernier','Letzter','पिछला','最近一次'],
  ['Personal best','Récord personal','Record personnel','Persönliche Bestzeit','व्यक्तिगत सर्वश्रेष्ठ','个人最佳'],
  ['Best single','Mejor tiempo individual','Meilleur temps individuel','Beste Einzelzeit','सबसे अच्छा एकल समय','单次最佳'],
  ['Current Ao5','Ao5 actual','Ao5 actuel','Aktueller Ao5','वर्तमान Ao5','当前 Ao5'],
  ['Current Ao12','Ao12 actual','Ao12 actuel','Aktueller Ao12','वर्तमान Ao12','当前 Ao12'],
  ['Best Ao5','Mejor Ao5','Meilleur Ao5','Bester Ao5','सर्वश्रेष्ठ Ao5','最佳 Ao5'],
  ['Best Ao12','Mejor Ao12','Meilleur Ao12','Bester Ao12','सर्वश्रेष्ठ Ao12','最佳 Ao12'],
  ['Scramble','Mezcla','Mélange','Mischung','स्क्रैम्बल','打乱'],
  ['Current scramble','Mezcla actual','Mélange actuel','Aktuelle Mischung','वर्तमान स्क्रैम्बल','当前打乱'],
  ['WCA event scrambles','Scrambles de eventos WCA','Scrambles des épreuves WCA','WCA-Event-Scrambles','WCA इवेंट स्क्रैम्बल','WCA 项目打乱'],
  ['WCA scrambles','Scrambles WCA','Scrambles WCA','WCA-Scrambles','WCA स्क्रैम्बल','WCA 打乱'],
  ['Manual import','Importación manual','Importation manuelle','Manueller Import','मैन्युअल आयात','手动导入'],
  ['Manage events','Gestionar eventos','Gérer les épreuves','Events verwalten','इवेंट प्रबंधित करें','管理项目'],
  ['Automatically save solves','Guardar solves automáticamente','Enregistrer automatiquement les résolutions','Lösungen automatisch speichern','सॉल्व अपने आप सहेजें','自动保存还原记录'],
  ['Language','Idioma','Langue','Sprache','भाषा','语言'],
  ['Choose the language used throughout CubelySource.','Elige el idioma de CubelySource.','Choisissez la langue de CubelySource.','Wähle die Sprache für CubelySource.','CubelySource के लिए भाषा चुनें।','选择 CubelySource 的界面语言。'],
  ['Behaviour','Comportamiento','Comportement','Verhalten','व्यवहार','行为'],
  ['Make CubelySource work your way','Adapta CubelySource a tu gusto','Personnalisez CubelySource','Passe CubelySource an dich an','CubelySource को अपने अनुसार बनाएँ','按你的方式使用 CubelySource'],
  ['Keyboard shortcuts','Atajos de teclado','Raccourcis clavier','Tastenkürzel','कीबोर्ड शॉर्टकट','键盘快捷键'],
  ['Touch feedback','Respuesta táctil','Retour haptique','Haptisches Feedback','टच फ़ीडबैक','触觉反馈'],
  ['Hide timer while solving','Ocultar el cronómetro al resolver','Masquer le chrono pendant la résolution','Timer beim Lösen ausblenden','सॉल्व करते समय टाइमर छिपाएँ','还原时隐藏计时器'],
  ['Where is my data saved?','¿Dónde se guardan mis datos?','Où mes données sont-elles enregistrées ?','Wo werden meine Daten gespeichert?','मेरा डेटा कहाँ सहेजा जाता है?','我的数据保存在哪里？'],
  ['Replay introduction','Repetir introducción','Revoir l’introduction','Einführung wiederholen','परिचय फिर से देखें','重新播放介绍'],
  ['Time precision','Precisión del tiempo','Précision du temps','Zeitgenauigkeit','समय की सटीकता','计时精度'],
  ['WCA inspection','Inspección WCA','Inspection WCA','WCA-Inspektion','WCA निरीक्षण','WCA 检查'],
  ['Corner radius','Radio de esquina','Arrondi des coins','Eckenradius','कोने की गोलाई','圆角半径'],
  ['Accent colour','Color de acento','Couleur d’accentuation','Akzentfarbe','एक्सेंट रंग','强调色'],
  ['General font size','Tamaño general de fuente','Taille générale du texte','Allgemeine Schriftgröße','सामान्य फ़ॉन्ट आकार','全局字体大小'],
  ['Timer font size','Tamaño de fuente del cronómetro','Taille du texte du chrono','Timer-Schriftgröße','टाइमर फ़ॉन्ट आकार','计时器字体大小'],
  ['Scramble font size','Tamaño de fuente de la mezcla','Taille du texte du mélange','Scramble-Schriftgröße','स्क्रैम्बल फ़ॉन्ट आकार','打乱字体大小'],
  ['Christmas theme','Tema navideño','Thème de Noël','Weihnachtsthema','क्रिसमस थीम','圣诞主题'],
  ['Enable Christmas theme','Activar tema navideño','Activer le thème de Noël','Weihnachtsthema aktivieren','क्रिसमस थीम चालू करें','启用圣诞主题'],
  ['Plus','Plus','Plus','Plus','प्लस','Plus'],
  ['Changes are saved automatically','Los cambios se guardan automáticamente','Les modifications sont enregistrées automatiquement','Änderungen werden automatisch gespeichert','बदलाव अपने आप सहेजे जाते हैं','更改会自动保存'],
  ['Show more','Mostrar más','Afficher plus','Mehr anzeigen','और दिखाएँ','显示更多'],
  ['Show less','Mostrar menos','Afficher moins','Weniger anzeigen','कम दिखाएँ','收起'],
  ['No solves yet.','Todavía no hay solves.','Aucune résolution pour le moment.','Noch keine Lösungen.','अभी तक कोई सॉल्व नहीं।','还没有还原记录。'],
  ['Recently deleted','Eliminados recientemente','Récemment supprimés','Kürzlich gelöscht','हाल ही में हटाए गए','最近删除'],
  ['Restore','Restaurar','Restaurer','Wiederherstellen','पुनर्स्थापित करें','恢复'],
  ['Delete','Eliminar','Supprimer','Löschen','हटाएँ','删除'],
  ['Edit','Editar','Modifier','Bearbeiten','संपादित करें','编辑'],
  ['Export CSV','Exportar CSV','Exporter CSV','CSV exportieren','CSV निर्यात करें','导出 CSV'],
  ['Import solves','Importar solves','Importer les résolutions','Lösungen importieren','सॉल्व आयात करें','导入还原记录'],
  ['Clear history','Borrar historial','Effacer l’historique','Verlauf löschen','इतिहास साफ़ करें','清空历史'],
  ['All saved','Todo lo guardado','Tout enregistré','Alle gespeicherten','सभी सहेजे गए','全部已保存'],
  ['Settings saved.','Ajustes guardados.','Paramètres enregistrés.','Einstellungen gespeichert.','सेटिंग्स सहेजी गईं।','设置已保存।'],
  ['Event','Evento','Épreuve','Event','इवेंट','项目'],
  ['WCA events','Eventos WCA','Épreuves WCA','WCA-Events','WCA इवेंट','WCA 项目'],
  ['Your events','Tus eventos','Vos épreuves','Deine Events','आपके इवेंट','你的项目'],
  ['Normal','Normal','Normal','Normal','सामान्य','普通'],
  ['Split','Parciales','Étapes','Splits','स्प्लिट','分段'],
  ['Splits','Tiempos parciales','Temps intermédiaires','Zwischenzeiten','स्प्लिट समय','分段时间'],
  ['Your stats','Tus estadísticas','Vos statistiques','Deine Statistiken','आपके आँकड़े','你的统计'],
  ['Next scramble','Siguiente mezcla','Mélange suivant','Nächster Scramble','अगला स्क्रैम्बल','下一个打乱'],
  ['Hold timer to get ready','Mantén pulsado el cronómetro para prepararte','Maintenez le chrono pour vous préparer','Timer gedrückt halten, um bereit zu sein','तैयार होने के लिए टाइमर दबाए रखें','按住计时器做好准备'],
  ['Tap timer to stop','Toca el cronómetro para detenerlo','Touchez le chrono pour arrêter','Timer antippen, um zu stoppen','रोकने के लिए टाइमर टैप करें','点击计时器停止'],
  ['Tap timer to record','Toca el cronómetro para registrar el parcial','Touchez le chrono pour enregistrer le temps intermédiaire','Timer antippen, um eine Zwischenzeit zu speichern','स्प्लिट दर्ज करने के लिए टाइमर टैप करें','点击计时器记录分段'],
  ['Ready','Listo','Prêt','Bereit','तैयार','准备就绪'],
  ['Loading…','Cargando…','Chargement…','Wird geladen…','लोड हो रहा है…','加载中…'],
  ['Balanced training','Entrenamiento equilibrado','Entraînement équilibré','Ausgewogenes Training','संतुलित प्रशिक्षण','均衡训练'],
  ['Inspection routine','Rutina de inspección','Routine d’inspection','Inspektionsroutine','इंस्पेक्शन अभ्यास','观察流程'],
  ['Continuous slow solves','Resoluciones lentas continuas','Résolutions lentes continues','Kontinuierliche langsame Solves','लगातार धीमे सॉल्व','连续慢速还原'],
  ['Slow F2L','F2L lento','F2L lent','Langsames F2L','धीमा F2L','慢速 F2L'],
  ['Your algorithm notebook','Tu cuaderno de algoritmos','Votre carnet d’algorithmes','Dein Algorithmus-Notizbuch','आपकी एल्गोरिदम नोटबुक','你的公式笔记本'],
  ['Expanded library installed','Biblioteca ampliada instalada','Bibliothèque étendue installée','Erweiterte Bibliothek installiert','विस्तारित लाइब्रेरी इंस्टॉल है','扩展库已安装'],
  ['Check / update library','Comprobar / actualizar biblioteca','Vérifier / mettre à jour la bibliothèque','Bibliothek prüfen / aktualisieren','लाइब्रेरी जाँचें / अपडेट करें','检查 / 更新公式库'],
  ['Import 312 extra cases','Importar 312 casos adicionales','Importer 312 cas supplémentaires','312 zusätzliche Fälle importieren','312 अतिरिक्त केस आयात करें','导入 312 个额外案例'],
  ['Data source:','Fuente de datos:','Source des données :','Datenquelle:','डेटा स्रोत:','数据来源：'],
  ['You’re all set','Todo listo','Tout est prêt','Alles ist bereit','सब तैयार है','一切就绪'],
  ["Let's make your next solve count.",'Hagamos que tu próxima resolución cuente.','Faisons compter ta prochaine résolution.','Lass deinen nächsten Solve zählen.','आइए आपकी अगली सॉल्व को खास बनाएँ।','让下一次还原更有意义。'],
  ['Your workspace is ready whenever you are.','Tu espacio de trabajo está listo cuando tú lo estés.','Votre espace est prêt quand vous l’êtes.','Dein Arbeitsbereich ist bereit, wenn du es bist.','आपका कार्यक्षेत्र तैयार है।','你的工作区已准备就绪。'],
  ['Start cubing','Empezar a resolver','Commencer à résoudre','Mit dem Cuben beginnen','क्यूबिंग शुरू करें','开始练习'],
  ['Explore on my own','Explorar por mi cuenta','Explorer par moi-même','Selbst erkunden','खुद देखें','自行探索'],
  ['Take the tour','Hacer el recorrido','Suivre la visite','Tour starten','टूर देखें','开始导览'],
  ['Get started','Comenzar','Commencer','Loslegen','शुरू करें','开始使用'],
  ['Skip introduction','Omitir introducción','Ignorer l’introduction','Einführung überspringen','परिचय छोड़ें','跳过介绍'],
  ['Your solves. Your progress. Your personal coach.','Tus resoluciones. Tu progreso. Tu entrenador personal.','Vos résolutions. Votre progrès. Votre coach personnel.','Deine Solves. Dein Fortschritt. Dein persönlicher Coach.','आपके सॉल्व। आपकी प्रगति। आपका निजी कोच।','你的还原、你的进步、你的私人教练。'],
  ['Understand','Comprender','Comprendre','Verstehen','समझें','了解'],
  ['Improve','Mejorar','Progresser','Verbessern','सुधारें','提升'],
  ['Practise','Practicar','S’entraîner','Üben','अभ्यास करें','练习'],
  ['Build a better routine.','Crea una mejor rutina.','Construisez une meilleure routine.','Entwickle eine bessere Routine.','बेहतर अभ्यास दिनचर्या बनाएँ।','建立更好的训练习惯。'],
  ['Finish tour','Terminar recorrido','Terminer la visite','Tour beenden','टूर समाप्त करें','结束导览'],
  ['All cases','Todos los casos','Tous les cas','Alle Fälle','सभी केस','所有案例'],
  ['Matching cases','Casos coincidentes','Cas correspondants','Passende Fälle','मेल खाते केस','匹配案例'],
  ['Search case or moves…','Buscar caso o movimientos…','Rechercher un cas ou des mouvements…','Fall oder Züge suchen…','केस या मूव खोजें…','搜索案例或步法…'],
  ['No matching cases found.','No se encontraron casos.','Aucun cas correspondant trouvé.','Keine passenden Fälle gefunden.','कोई मेल खाता केस नहीं मिला।','没有找到匹配案例。'],
  ['Check at least one step before saving progress.','Marca al menos un paso antes de guardar el progreso.','Cochez au moins une étape avant d’enregistrer la progression.','Markiere mindestens einen Schritt, bevor du den Fortschritt speicherst.','प्रगति सहेजने से पहले कम से कम एक चरण चुनें।','保存进度前请至少勾选一个步骤。'],
  ['Your language is saved on this device.','Tu idioma se guarda en este dispositivo.','Votre langue est enregistrée sur cet appareil.','Deine Sprache wird auf diesem Gerät gespeichert.','आपकी भाषा इस डिवाइस पर सहेजी जाती है।','语言设置保存在此设备上。'],
  ['App language','Idioma de la aplicación','Langue de l’application','App-Sprache','ऐप की भाषा','应用语言'],
  ['Common interface text is translated. Some detailed coaching notes may remain in English; algorithm notation and custom names stay unchanged.','Los textos habituales de la interfaz están traducidos. Algunas explicaciones detalladas de entrenamiento pueden seguir en inglés; la notación de algoritmos y los nombres personalizados no cambian.','Les textes courants de l’interface sont traduits. Certaines explications détaillées d’entraînement peuvent rester en anglais ; la notation des algorithmes et les noms personnalisés restent inchangés.','Die wichtigsten Oberflächentexte sind übersetzt. Einige ausführliche Trainingshinweise können weiterhin auf Englisch sein; Algorithmusnotation und eigene Namen bleiben unverändert.','इंटरफ़ेस के सामान्य पाठ अनुवादित हैं। कुछ विस्तृत प्रशिक्षण निर्देश अंग्रेज़ी में रह सकते हैं; एल्गोरिदम नोटेशन और कस्टम नाम नहीं बदलेंगे।','常用界面文字已翻译。部分详细训练说明可能仍为英文；公式记法和自定义名称保持不变。'],
  ['Saved on this device; applies immediately.','Se guarda en este dispositivo y se aplica al instante.','Enregistré sur cet appareil et appliqué immédiatement.','Wird auf diesem Gerät gespeichert und sofort angewendet.','इस डिवाइस पर सहेजा जाता है और तुरंत लागू होता है।','保存在此设备上并立即生效。'],
  ['What’s new','Novedades','Nouveautés','Neuigkeiten','नया क्या है','更新内容'],
  ['Back to timer','Volver al temporizador','Retour au chronomètre','Zurück zum Timer','टाइमर पर लौटें','返回计时器'],
  ['Latest version','Última versión','Dernière version','Neueste Version','नवीनतम संस्करण','最新版本']
];
const APP_TRANSLATIONS = Object.fromEntries(['es','fr','de','hi','zh'].map((language, index) => {
  const column = index + 1;
  return [language, Object.fromEntries(APP_TRANSLATION_ROWS.map(row => [row[0], row[column]]))];
}));
const APP_LANGUAGE_LOCALES = { en: 'en', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', hi: 'hi-IN', zh: 'zh-CN' };

function createCubelyI18n() {
  let activeLanguage = 'en';
  let observer = null;
  const originalText = new WeakMap();
  const lastTranslatedText = new WeakMap();
  const originalAttributes = new WeakMap();
  const lastTranslatedAttributes = new WeakMap();
  const dynamicTranslate = (source, language) => {
    const direct = APP_TRANSLATIONS[language]?.[source];
    if (direct) return direct;
    let match;
    if ((match = /^(\d+) exercises$/.exec(source))) return ({es:`${match[1]} ejercicios`,fr:`${match[1]} exercices`,de:`${match[1]} Übungen`,hi:`${match[1]} अभ्यास`,zh:`${match[1]} 个练习`})[language] || source;
    if ((match = /^(\d+) cases$/.exec(source))) return ({es:`${match[1]} casos`,fr:`${match[1]} cas`,de:`${match[1]} Fälle`,hi:`${match[1]} केस`,zh:`${match[1]} 个案例`})[language] || source;
    if ((match = /^(\d+) min$/.exec(source))) return ({es:`${match[1]} min`,fr:`${match[1]} min`,de:`${match[1]} Min.`,hi:`${match[1]} मिनट`,zh:`${match[1]} 分钟`})[language] || source;
    if ((match = /^(\d+) minutes$/.exec(source))) return ({es:`${match[1]} minutos`,fr:`${match[1]} minutes`,de:`${match[1]} Minuten`,hi:`${match[1]} मिनट`,zh:`${match[1]} 分钟`})[language] || source;
    if ((match = /^(\d+) solves$/.exec(source))) return ({es:`${match[1]} solves`,fr:`${match[1]} résolutions`,de:`${match[1]} Lösungen`,hi:`${match[1]} सॉल्व`,zh:`${match[1]} 次还原`})[language] || source;
    return source;
  };
  function translated(source) { return dynamicTranslate(source, activeLanguage); }
  function translateNode(node) {
    if (node.nodeType !== Node.TEXT_NODE) return;
    const parent = node.parentElement;
    if (!parent || parent.closest('script,style,code,pre,textarea,[contenteditable="true"],[data-no-translate],[data-user-content],.user-generated-text,.custom-event-chip,.custom-event-row,.custom-task-list,.alg-code,.scramble-text,.scramble-display')) return;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    else {
      const lastApplied = lastTranslatedText.get(node);
      // If the app itself changed a text node (e.g. timer state or a toast),
      // treat that new value as the source instead of reusing stale text.
      if (lastApplied !== undefined && node.nodeValue !== lastApplied) originalText.set(node, node.nodeValue);
    }
    const source = originalText.get(node) || '';
    const clean = source.trim().replace(/\s+/g, ' ');
    if (!clean) { lastTranslatedText.set(node, source); return; }
    const value = translated(clean);
    const leading = source.match(/^\s*/)?.[0] || '';
    const trailing = source.match(/\s*$/)?.[0] || '';
    const next = leading + value + trailing;
    lastTranslatedText.set(node, next);
    if (node.nodeValue !== next) node.nodeValue = next;
  }
  function translateAttributes(element) {
    if (!(element instanceof Element)) return;
    const attributes = ['aria-label','aria-description','title','placeholder'];
    let originals = originalAttributes.get(element);
    let lastApplied = lastTranslatedAttributes.get(element);
    if (!originals) { originals = new Map(); originalAttributes.set(element, originals); }
    if (!lastApplied) { lastApplied = new Map(); lastTranslatedAttributes.set(element, lastApplied); }
    for (const name of attributes) {
      if (!element.hasAttribute(name)) continue;
      const current = element.getAttribute(name);
      if (!originals.has(name)) originals.set(name, current);
      else if (lastApplied.has(name) && current !== lastApplied.get(name)) originals.set(name, current);
      const source = originals.get(name);
      const value = translated(String(source || '').trim());
      lastApplied.set(name, value);
      if (current !== value) element.setAttribute(name, value);
    }
  }
  function apply(root = document.body) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) { translateNode(root); return; }
    if (root instanceof Element) translateAttributes(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateNode(walker.currentNode);
    if (root.querySelectorAll) root.querySelectorAll('*').forEach(translateAttributes);
  }
  function setLanguage(language) {
    const next = Object.prototype.hasOwnProperty.call(APP_LANGUAGE_LOCALES, language) ? language : 'en';
    const changed = activeLanguage !== next;
    activeLanguage = next;
    document.documentElement.lang = APP_LANGUAGE_LOCALES[next];
    document.documentElement.dir = 'ltr';
    document.body?.setAttribute('data-language', next);
    apply(document.body);
    if (!observer && document.body) {
      observer = new MutationObserver(records => {
        for (const record of records) {
          if (record.type === 'characterData') translateNode(record.target);
          else {
            record.addedNodes?.forEach(node => apply(node));
            if (record.type === 'attributes') translateAttributes(record.target);
          }
        }
      });
      observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label','aria-description','title','placeholder'] });
    }
    return changed;
  }
  return { setLanguage, apply, translate: translated, getLanguage: () => activeLanguage };
}
const cubelyI18n = window.CubelyI18n || createCubelyI18n();
  cubelyI18n.languages = APP_LANGUAGE_OPTIONS;
  window.CubelyI18n = cubelyI18n;
  let savedLanguage = 'en';
  try {
    const saved = JSON.parse(localStorage.getItem('cubecoach_v1_data') || 'null');
    const candidate = saved?.settings?.language;
    if (['en', 'hi', 'zh', 'es', 'fr', 'de'].includes(candidate)) savedLanguage = candidate;
  } catch (_) { /* Storage may be unavailable; default to English. */ }
  cubelyI18n.setLanguage(savedLanguage);

})();

;
/* 02-timer */
// PAGE: TIMER — timer interface, scramble, solve recording and CFOP split timing.
'use strict';

// Input guards: prevent rapid duplicate starts and preserve the last solve after accidental taps.
let timerInputBlockedUntil = 0;
let lastTimerStartIntentAt = 0;
let timerStartPreviousLastIndex = null;
let timerStartPreviousElapsed = 0;

// A timer is busy from the first press-and-hold until the solve/inspection ends.
// Event and scramble-source controls must stay locked for every part of that state.
function timerIsBusy() { return !!(running || inspecting || holding); }
function syncTimerControlAvailability() {
  const busy = timerIsBusy();
  const selectors = [
    '#eventMenuToggle', '.event-menu-manage', '#scrambleSourceSelect',
    '[data-action="scramble"]', '[data-action="import-manual-scrambles"]',
    '[data-action="choose-manual-scramble-file"]',
    '[data-action="apply-custom-scramble"]', '[data-action="normal"]', '[data-action="split"]', '[data-action="input-timer"]', '[data-action="input-typed"]',
    '#manualScrambleImportInput', '#manualScrambleFile', '#customScrambleInput'
  ];
  for (const selector of selectors) {
    document.querySelectorAll(selector).forEach(control => {
      if ('disabled' in control) control.disabled = busy;
    });
  }
  const clearListButton = document.querySelector('[data-action="clear-manual-scrambles"]');
  if (clearListButton) clearListButton.disabled = busy || !(window.CubelySourceScrambles?.queueCount?.(data.puzzle) > 0);
  if (busy && eventMenuOpen) closeEventMenu();
}

// ----- Typed times, for a Stackmat or any other external timer --------------
let manualDraft = '';
function manualEntryActive() { return !!data.settings.manualEntry && !window.CubelySourceChallenges?.isActive?.(); }
// Accepts 12.34, 12,34, 1:05.23 or plain digits (1234 = 12.34). A trailing + means +2.
function parseTypedTime(text) {
  let value = String(text || '').trim().replace(/,/g, '.');
  const penalty = value.endsWith('+') ? '+2' : '';
  if (penalty) value = value.slice(0, -1).trim();
  let minutes = 0, seconds = 0, hasMinutes = false;
  if (/^\d{1,7}$/.test(value)) {
    const places = Number(data.settings.decimals) === 3 ? 3 : 2;
    const padded = value.padStart(places + 1, '0');
    const whole = padded.slice(0, -places);
    hasMinutes = whole.length > 2;
    minutes = Number(whole.slice(0, -2));
    seconds = Number(`${whole.slice(-2)}.${padded.slice(-places)}`);
  } else {
    const match = /^(?:(\d{1,3})[:.])?(\d{1,4})\.(\d{1,3})$/.exec(value);
    if (!match) return null;
    hasMinutes = match[1] !== undefined;
    minutes = Number(match[1] || 0);
    seconds = Number(`${match[2]}.${match[3]}`);
  }
  if (hasMinutes && seconds >= 60) return null;
  const time = Number((minutes * 60 + seconds).toFixed(3));
  return time > 0 && time <= 36000 ? { time, penalty } : null;
}
function typedPreview() {
  if (!manualDraft.trim()) return 'Type the time, then press Enter or Save time';
  const parsed = parseTypedTime(manualDraft);
  if (!parsed) return 'Not a valid time. Try 12.34 or 1:05.23';
  return `Will save ${fmt(parsed.time + (parsed.penalty ? 2 : 0))}${parsed.penalty ? '+' : ''}`;
}
function manualEntryPanel() {
  return `<div class="manual-entry"><label for="manualTime">Time from your timer</label>
    <input id="manualTime" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done" maxlength="12" placeholder="${Number(data.settings.decimals) === 3 ? '12.345' : '12.34'}" value="${safe(manualDraft)}">
    <span class="manual-preview" id="manualPreview" aria-live="polite">${typedPreview()}</span>
    <button class="button primary" type="button" data-action="save-typed">Save time</button></div>`;
}
function saveTypedSolve() {
  if (!manualEntryActive() || timerIsBusy()) return;
  const parsed = parseTypedTime(manualDraft);
  if (!parsed) { toast('Type a time like 12.34 or 1:05.23.'); $('#manualTime')?.focus(); return; }
  const ownScramble = puzzleInfo().scrambleType === 'other';
  if ((ownScramble || window.CubelySourceScrambles?.engine?.() === 'manual') && !String(scramble || '').trim()) {
    toast(ownScramble ? 'Enter a scramble before saving the time.' : 'Import a scramble list before saving the time.');
    return;
  }
  elapsed = parsed.time; splits = {}; splitIndex = 0; inspectionPenalty = '';
  const persisted = commitSolve(parsed.penalty);
  manualDraft = '';
  toast(persisted ? 'Time saved.' : 'Time recorded, but could not be saved locally. Export a backup.');
  render();
  // Not behind an achievement popup.
  if (!$('#modalBackdrop').classList.contains('show')) $('#manualTime')?.focus();
}
function setTimeInput(typed) {
  if (!!data.settings.manualEntry === typed) return;
  if (timerIsBusy()) { toast('Finish or cancel the current solve first.'); return; }
  if (!resetTimer()) return;
  data.settings.manualEntry = typed;
  if (typed) mode = 'Normal';
  manualDraft = '';
  save(); render();
  $('#manualTime')?.focus();
}

// TIMER — scramble, timer controls, solve recording and split timing.
// ----- Timer -----------------------------------------------------------------
function timerHintText() {
  if (inspecting) return holding ? (ready ? 'READY · RELEASE TO START' : 'HOLD…') : inspectionPenalty ? `INSPECTION · ${inspectionPenalty} · HOLD TO START` : 'INSPECTION · HOLD TO START';
  if (running) return mode === 'Split' ? `TAP TIMER TO RECORD ${(STEPS[splitIndex] || 'FINISH').toUpperCase()}` : 'TAP TIMER TO STOP';
  if (elapsed) return lastIndex != null ? 'SAVED · HOLD TIMER FOR THE NEXT SOLVE' : 'SOLVE STOPPED · SAVE WHEN READY';
  return 'HOLD TIMER TO GET READY';
}
function timerHintClass() { return inspecting ? 'inspection' : running ? 'running' : elapsed ? 'done' : ''; }
function solveText(s) { return s.penalty === 'DNF' ? 'DNF' : fmt(timeOf(s)) + (s.penalty === '+2' ? '+' : ''); }
function scrambleMarkup(value) {
  const moves = String(value || '').trim().split(/\s+/).filter(Boolean);
  const tokens = moves.map(move => {
    const match = /^(.*?)(2|')?$/.exec(move);
    const face = match?.[1] || move;
    const modifier = match?.[2] || '';
    return `<span class="scramble-token">${safe(face)}${modifier ? `<span class="scramble-modifier">${safe(modifier)}</span>` : ''}</span>`;
  });
  if (tokens.length < 2) return tokens.join(' ');
  const middle = Math.ceil(tokens.length / 2);
  return `<span class="scramble-line">${tokens.slice(0, middle).join(' ')}</span> <span class="scramble-line">${tokens.slice(middle).join(' ')}</span>`;
}
function timerValueText() {
  if (inspecting) { const left = Math.max(0, 15 - (performance.now() - inspectionStartedAt) / 1000); return left > 0 ? fmt(left) : (performance.now() - inspectionStartedAt) / 1000 <= 15 ? fmt(0) : inspectionPenalty || '+2'; }
  const s = !running && lastIndex != null ? data.solves[lastIndex] : null;
  return s ? solveText(s) : fmt(elapsed);
}
function timerPage() {
  const s = stats(), info = puzzleInfo(), auto = data.settings.autosave;
  const eventSolves = solveList();
  const bestAverages = {
    mo3: bestRollingAverage(3, eventSolves),
    ao5: bestRollingAverage(5, eventSolves),
    ao12: bestRollingAverage(12, eventSolves),
    ao100: bestRollingAverage(100, eventSolves)
  };
  const currentAverages = { mo3: s.mo3, ao5: s.ao5, ao12: s.ao12, ao100: s.ao100 };
  const averageRows = [
    ['Mo3', 'mo3'], ['Ao5', 'ao5'], ['Ao12', 'ao12'], ['Ao100', 'ao100']
  ].map(([label, key]) => `<div class="timer-average-row" role="row"><span role="rowheader">${label}</span><strong role="cell">${fmt(bestAverages[key])}</strong><strong role="cell">${fmt(currentAverages[key])}</strong></div>`).join('');
  const challengeActive = !!window.CubelySourceChallenges?.isActive?.();
  const challengeBanner = window.CubelySourceChallenges?.hasSession?.() ? (window.CubelySourceChallenges?.timerBanner?.() || '') : '';
  const manualScramble = info.scrambleType === 'other';
  const typed = manualEntryActive();
  const inputSwitch = challengeActive ? '' : `<div class="seg time-input-switch" role="group" aria-label="How to enter times"><button type="button" data-action="input-timer" class="${typed ? '' : 'active'}" aria-pressed="${!typed}">Timer</button><button type="button" data-action="input-typed" class="${typed ? 'active' : ''}" aria-pressed="${typed}">Type time</button></div>`;
  const scrambleProvider = window.CubelySourceScrambles;
  const scrambleEngine = scrambleProvider?.engine?.() || 'wca-like';
  const manualQueueCount = scrambleProvider?.queueCount?.(data.puzzle) || 0;
  const scrambleEngineReady = !!scrambleProvider?.ready?.();
  const last = !running && lastIndex != null ? data.solves[lastIndex] : null;
  const unsaved = !running && elapsed > 0 && lastIndex == null;
  const lastCard = last ? `<div class="last-solve"><div><span class="mini-label">Last solve</span><strong>${solveText(last)}</strong></div><div class="toolbar">${last.retryOf ? '<span class="badge accent">RETRY</span>' : ''}
      <button class="button small ${last.penalty === '+2' ? 'primary' : ''}" data-action="last-penalty" data-pen="+2">+2</button>
      <button class="button small ${last.penalty === 'DNF' ? 'primary' : ''}" data-action="last-penalty" data-pen="DNF">DNF</button>
      <details class="last-solve-more"><summary aria-label="More actions for the last solve" title="More actions">···</summary><div class="last-solve-more-menu"><button type="button" class="button small ghost" data-action="edit-solve" data-index="${lastIndex}">Details</button><button type="button" class="button small danger" data-action="last-delete">Delete</button></div></details></div></div>` : '';
  const splitPanels = !challengeActive && !typed && info.splits
    ? `<div class="stack-sm timer-mode-control"><div class="mini-label">Timer mode</div><div class="seg"><button data-action="normal" ${timerIsBusy() ? 'disabled' : ''} class="${mode === 'Normal' ? 'active' : ''}">Normal</button><button data-action="split" ${timerIsBusy() ? 'disabled' : ''} class="${mode === 'Split' ? 'active' : ''}">Split</button></div></div>
       ${mode === 'Split' ? `<div class="stack-sm timer-splits-panel"><div class="section-head"><h3>Splits</h3><span class="badge accent" id="splitCount">${splitIndex}/4</span></div><div class="split-list" id="splitList">${splitRows()}</div></div>` : ''}`
    : '';
  const scrambleSourceSelect = !challengeActive && !manualScramble ? `<label class="timer-scramble-source-control" for="scrambleSourceSelect">
      <span class="timer-scramble-source-label">Scramble source</span>
      <select id="scrambleSourceSelect" aria-label="Scramble source" ${timerIsBusy() ? 'disabled' : ''}>
        <option value="wca-like" ${scrambleEngine === 'wca-like' ? 'selected' : ''}>WCA scrambles</option>
        <option value="manual" ${scrambleEngine === 'manual' ? 'selected' : ''}>Manual import</option>
      </select>
    </label>` : '';
  const manualImportPanel = !manualScramble && scrambleEngine === 'manual' ? `<div class="manual-scramble-import">
      <div class="field"><label for="manualScrambleImportInput">Paste a scramble list · one scramble per line</label><textarea id="manualScrambleImportInput" rows="2" maxlength="300000" ${timerIsBusy() ? 'disabled' : ''} placeholder="R U R' U' ...&#10;F R U R' U' F' ..."></textarea></div>
      <div class="toolbar manual-scramble-import-actions"><button class="button primary" data-action="import-manual-scrambles" ${timerIsBusy() ? 'disabled' : ''}>Import list</button><button class="button ghost" data-action="choose-manual-scramble-file" ${timerIsBusy() ? 'disabled' : ''}>Choose .txt / .csv</button><button class="button ghost" data-action="clear-manual-scrambles" ${manualQueueCount && !timerIsBusy() ? '' : 'disabled'}>Clear list</button><input id="manualScrambleFile" type="file" accept=".txt,.csv,text/plain,text/csv" hidden></div>
      <div class="manual-scramble-import-footer"><span class="tiny muted" data-manual-queue-count>${manualQueueCount} scrambles remaining</span><span class="tiny muted">Up to 500 scrambles per import</span></div>
    </div>` : '';
  const scrambleEditor = manualScramble ? `<div class="custom-scramble-box"><div class="field"><label for="customScrambleInput">Enter or paste your scramble</label><textarea id="customScrambleInput" maxlength="500" rows="2" ${timerIsBusy() ? 'disabled' : ''} placeholder="Paste or type a scramble for this event…">${safe(scramble)}</textarea></div><button class="button primary" data-action="apply-custom-scramble">Apply scramble</button></div>` : '';
  const scrambleActions = challengeActive ? 'Assigned challenge scramble' : pendingSolveRetry ? 'Cancel retry' : manualScramble ? 'Clear scramble' : scrambleEngine === 'manual' ? 'Next imported scramble' : 'Next scramble';
  const retryNotice = pendingSolveRetry ? `<div class="retry-active-banner"><strong>Re-solving an old scramble</strong><span>Your original solve stays in History. This attempt will be saved separately.</span></div>` : '';
  const scrambleDisplay = scramble ? scrambleMarkup(scramble) : (manualScramble ? '<span class="scramble-empty">No scramble entered yet</span>' : `<span class="scramble-empty">${safe(scrambleEngine === 'manual' ? 'Import a scramble list to begin.' : window.CubelySourceScrambleStatus || scrambleProvider?.statusFor?.(info.scrambleType) || 'Generating a scramble…')}</span>`);
  const timerHeading = `<header class="page-head section-page-head timer-page-head"><div class="section-heading-lockup"><span class="section-heading-mark" aria-hidden="true">◷</span><div class="section-heading-copy"><span class="section-heading-kicker">${challengeActive ? 'CHALLENGE SESSION' : 'LIVE SOLVE STATION'}</span><h1>${challengeActive ? 'Challenge timer' : 'Timer'}</h1><p class="sub">${challengeActive ? 'Complete the assigned solves and submit your result.' : 'Scramble, inspection and solve tracking in one place.'}</p></div></div>${challengeActive ? '' : `<div class="timer-heading-controls${scrambleSourceSelect ? ' has-scramble-source' : ''}">${puzzleBar()}${scrambleSourceSelect}</div>`}</header>`;
  return `${timerHeading}${challengeBanner}
    <div class="timer-layout"><div class="timer-main-column"><section class="panel timer-main"><div class="scramble-meta-row"><div class="mini-label"><span class="timer-context-kicker">LIVE TIMER</span> · ${manualScramble ? 'Custom scramble' : 'Current scramble'} · ${safe(info.label)}</div>${manualScramble ? '' : `<span class="scramble-engine-badge ${scrambleEngineReady ? '' : 'offline'}" data-scramble-engine-badge>${scrambleEngine === 'manual' ? `${manualQueueCount} imported left` : `WCA scramble · ${scrambleEngineReady ? 'ready' : 'loading'}`}</span>`}</div>${manualImportPanel}${retryNotice}<div class="scramble" id="scrambleText" style="text-align:${data.settings.scrambleAlign || 'center'}">${scrambleDisplay}</div>${scrambleEditor}
    ${inputSwitch}${typed ? manualEntryPanel() : `<button class="timer-surface ${inspecting ? 'inspection-active' : ''}" id="timerSurface" aria-label="${inspecting ? 'Hold until ready, then release to start solve' : 'Hold to start timer or tap to stop'}"><span class="timer-value" id="timerValue">${timerValueText()}</span><span class="timer-hint ${timerHintClass()}" id="timerHint">${timerHintText()}</span></button>`}
    ${lastCard}
    <div class="timer-actions">${challengeActive ? '' : `<button class="button" data-action="scramble">${scrambleActions}</button>`}${unsaved ? '<button class="button primary" data-action="save-solve">Save solve</button>' : ''}${typed ? '' : '<button class="button ghost" data-action="reset">Reset</button>'}</div></section></div>
    <aside class="panel timer-side">${splitPanels}
    <div class="side-wide stack-sm timer-stats-block"><div class="timer-stats-heading"><span>Averages</span><strong>${safe(info.label)} · PB ${fmt(s.best)}</strong></div>
      <div class="timer-averages-table" role="table" aria-label="Best and current averages">
        <div class="timer-average-header" role="row"><span role="columnheader">Average</span><span role="columnheader">Best</span><span role="columnheader">Current</span></div>
        ${averageRows}
      </div>
    </div>
    <div class="side-wide switch-row"><div class="autosave-copy"><strong>Automatically save solves</strong></div><button class="autosave-info-button" type="button" data-action="autosave-info" aria-label="Automatic saving information" title="Automatic saving information">i</button><button class="switch ${auto ? 'on' : ''}" role="switch" aria-checked="${auto}" aria-label="Auto-save solves" data-action="toggle-autosave"></button></div></aside></div>`;
}
function splitRows() {
  return STEPS.map((step, i) => `<div class="split-row"><span class="step-${step}">${step}</span><strong>${splits[step] == null ? (mode === 'Split' && running && i === splitIndex ? 'NEXT' : '—') : fmt(splits[step])}</strong></div>`).join('');
}
function hint(text, state = '') { const el = $('#timerHint'); if (el) { el.textContent = text; el.className = `timer-hint ${state}`; } }
function tick() {
  if (!running) return;
  elapsed = (performance.now() - startedAt) / 1000;
  const valueEl = $('#timerValue');
  if (valueEl) valueEl.textContent = fmt(elapsed);
  frame = requestAnimationFrame(tick);
}
function startTimer(penalty = '') {
  timerStartPreviousLastIndex = lastIndex;
  timerStartPreviousElapsed = elapsed;
  if (inspecting) { inspecting = false; cancelAnimationFrame(inspectionFrame); document.body.classList.remove('inspecting'); }
  inspectionPenalty = penalty;
  running = true; ready = false; elapsed = 0; splitIndex = 0; splits = {}; lastIndex = null;
  startedAt = splitAt = performance.now();
  document.body.classList.add('timing');
  document.body.classList.toggle('hide-timing-ui', !!data.settings.hidePanelsWhenTiming);
  document.body.classList.toggle('hide-timer-display', !!data.settings.hideTimerWhenSolving);
  syncTimerControlAvailability();
  if (data.settings.haptics && navigator.vibrate) navigator.vibrate(12);
  $('.last-solve')?.remove(); $('[data-action="save-solve"]')?.remove();
  if ($('#splitList')) { $('#splitList').innerHTML = splitRows(); $('#splitCount').textContent = '0/4'; }
  hint(timerHintText(), 'running');
  tick();
}
function stopTimer() {
  if (!running) return;
  elapsed = (performance.now() - startedAt) / 1000;
  running = false; cancelAnimationFrame(frame);
  // A fresh press immediately after stopping is usually an accidental double-space/tap.
  // Keep the previous solve visible and ignore a near-zero accidental restart.
  timerInputBlockedUntil = performance.now() + 600;
  document.body.classList.remove('timing', 'hide-timing-ui', 'hide-timer-display');
  if (elapsed < 0.25) {
    lastIndex = timerStartPreviousLastIndex;
    elapsed = timerStartPreviousElapsed;
    timerStartPreviousLastIndex = null;
    timerStartPreviousElapsed = 0;
    syncTimerControlAvailability();
    toast('Ignored an accidental timer tap. Your previous solve is unchanged.');
    if (tab === 'Timer') render();
    return;
  }
  timerStartPreviousLastIndex = null;
  timerStartPreviousElapsed = 0;
  if (data.settings.autosave || window.CubelySourceChallenges?.isActive?.()) { const hadScramble = !!String(scramble || '').trim(); const persisted = commitSolve(inspectionPenalty); toast(!hadScramble ? 'Solve saved without a scramble. Check the generator before your next solve.' : persisted ? (inspectionPenalty ? `Solve saved · ${inspectionPenalty} inspection penalty.` : 'Solve saved.') : 'Solve recorded, but could not be saved locally. Export a backup.'); }
  else toast('Solve stopped. Save it to your history.');
  syncTimerControlAvailability();
  if (tab === 'Timer') render();
}
function recordSplit() {
  if (!running || splitIndex >= 4) return;
  const now = performance.now();
  splits[STEPS[splitIndex]] = (now - splitAt) / 1000;
  splitAt = now; splitIndex++;
  if (data.settings.haptics && navigator.vibrate) navigator.vibrate(8);
  if (splitIndex === 4) { stopTimer(); return; }
  $('#splitCount').textContent = `${splitIndex}/4`;
  $('#splitList').innerHTML = splitRows();
  hint(timerHintText(), 'running');
}
function inspectionElapsedSeconds() { return inspecting ? (performance.now() - inspectionStartedAt) / 1000 : 0; }
function inspectionPenaltyFor(seconds) { return seconds > 17 ? 'DNF' : seconds > 15 ? '+2' : ''; }
let inspectionAudioContext = null;
function beepInspection(seconds) {
  if (!data.settings.beepInspection) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    inspectionAudioContext ||= new AudioContextClass();
    if (inspectionAudioContext.state === 'suspended') inspectionAudioContext.resume();
    const oscillator = inspectionAudioContext.createOscillator();
    const gain = inspectionAudioContext.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = seconds === 8 ? 880 : 1046;
    gain.gain.setValueAtTime(0.0001, inspectionAudioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, inspectionAudioContext.currentTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, inspectionAudioContext.currentTime + 0.16);
    oscillator.connect(gain); gain.connect(inspectionAudioContext.destination);
    oscillator.start(); oscillator.stop(inspectionAudioContext.currentTime + 0.17);
  } catch (error) { console.debug('Inspection beep unavailable:', error); }
}
function speakInspection(seconds) {
  if (!data.settings.voiceInspection || !('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return;
  try { const voice = new SpeechSynthesisUtterance(`${seconds} seconds`); voice.rate = 1.05; voice.volume = 0.75; window.speechSynthesis.speak(voice); } catch { /* Voice alerts are optional; the visual countdown remains available. */ }
}
function tickInspection() {
  if (!inspecting) return;
  const seconds = inspectionElapsedSeconds(), left = Math.max(0, 15 - seconds);
  inspectionPenalty = inspectionPenaltyFor(seconds);
  if (!inspectionSpoken8 && seconds >= 8) { inspectionSpoken8 = true; beepInspection(8); speakInspection(8); }
  if (!inspectionSpoken12 && seconds >= 12) { inspectionSpoken12 = true; beepInspection(12); speakInspection(12); }
  if ($('#timerValue')) $('#timerValue').textContent = left > 0 ? fmt(left) : inspectionPenalty || '+2';
  if ($('#timerHint')) { $('#timerHint').textContent = holding ? (ready ? 'READY · RELEASE TO START' : 'HOLD…') : inspectionPenalty ? `INSPECTION · ${inspectionPenalty} · HOLD TO START` : 'INSPECTION · HOLD TO START'; $('#timerHint').className = `timer-hint ${holding ? (ready ? 'ready' : 'hold') : 'inspection'}`; }
  inspectionFrame = requestAnimationFrame(tickInspection);
}
function beginInspection() {
  if (data.settings.beepInspection) {
    try { const AudioContextClass = window.AudioContext || window.webkitAudioContext; if (AudioContextClass) { inspectionAudioContext ||= new AudioContextClass(); if (inspectionAudioContext.state === 'suspended') inspectionAudioContext.resume(); } } catch {}
  }
  inspecting = true; inspectionStartedAt = performance.now(); inspectionPenalty = '';
  syncTimerControlAvailability();
  inspectionSpoken8 = false; inspectionSpoken12 = false;
  document.body.classList.add('inspecting');
  document.body.classList.toggle('hide-timing-ui', !!data.settings.hidePanelsWhenTiming);
  hint('INSPECTION · HOLD TO START', 'inspection');
  if ($('#timerValue')) $('#timerValue').textContent = fmt(15);
  tickInspection();
}
function pressStart(source = 'pointer') {
  const now = performance.now();
  // Stop-to-start cooldown prevents a rapid second Space/tap from replacing the last time.
  if (!running && !inspecting && now < timerInputBlockedUntil) return;
  if (source === 'keyboard' && now - lastTimerStartIntentAt < 70) return;
  lastTimerStartIntentAt = now;
  const manualEntryEvent = puzzleInfo().scrambleType === 'other';
  const manualQueueMode = !manualEntryEvent && window.CubelySourceScrambles?.engine?.() === 'manual';
  if (!running && !inspecting && !holding && (manualEntryEvent || manualQueueMode) && !String(scramble || '').trim()) {
    toast(manualEntryEvent ? 'Enter a scramble before starting the timer.' : 'Import a scramble list before starting the timer.');
    return;
  }
  if (!running && !inspecting && !holding && hasUnsavedSolve() && !confirm('Your previous solve has not been saved. Discard it and start a new solve?')) return;
  if (inspecting) {
    if (holding) return;
    holding = true; ready = false; hint('HOLD… RELEASE WHEN GREEN', 'hold');
    syncTimerControlAvailability();
    readyTimer = setTimeout(() => { if (holding && inspecting) { ready = true; hint('READY · RELEASE TO START', 'ready'); } }, Number(data.settings.readyDelayMs) || 350);
    return;
  }
  if (running) { mode === 'Split' ? recordSplit() : stopTimer(); return; }
  if (holding) return;
  holding = true; ready = false; hint('HOLD… RELEASE WHEN GREEN', 'hold');
  syncTimerControlAvailability();
  readyTimer = setTimeout(() => { if (holding) { ready = true; hint('READY · RELEASE TO START', 'ready'); } }, Number(data.settings.readyDelayMs) || 350);
}
function pressEnd() {
  if (!holding) return;
  holding = false; clearTimeout(readyTimer);
  if (inspecting) {
    if (ready) { const penalty = inspectionPenaltyFor(inspectionElapsedSeconds()); startTimer(penalty); }
    else hint(timerHintText(), timerHintClass());
    ready = false; syncTimerControlAvailability(); return;
  }
  if (ready) {
    const inCommunityDaily = !!window.CubelySourceChallenges?.isActive?.();
    if (data.settings.wcaInspection && !inCommunityDaily) beginInspection();
    else startTimer();
  } else hint(timerHintText(), timerHintClass());
  ready = false; syncTimerControlAvailability();
}
function cancelTimerHold() {
  // Losing pointer/keyboard focus must never accidentally start a timed solve.
  if (!holding) return;
  holding = false; ready = false; clearTimeout(readyTimer);
  if (!running) hint(timerHintText(), timerHintClass());
  syncTimerControlAvailability();
}
function clearTimerState(keepLastSolve = false) {
  running = holding = ready = inspecting = false;
  timerStartPreviousLastIndex = null; timerStartPreviousElapsed = 0;
  clearTimeout(readyTimer); cancelAnimationFrame(frame); cancelAnimationFrame(inspectionFrame);
  elapsed = 0; splitIndex = 0; splits = {}; inspectionPenalty = ''; inspectionStartedAt = 0;
  if (!keepLastSolve) {
    lastIndex = latestSolveIndexForPuzzle();
    if (lastIndex != null) elapsed = Number(data.solves[lastIndex].time) || 0;
  }
  document.body.classList.remove('timing', 'inspecting', 'hide-timing-ui', 'hide-timer-display');
  syncTimerControlAvailability();
}
function hasUnsavedSolve() { return !running && !inspecting && elapsed > 0 && lastIndex == null; }
function resetTimer(keepLastSolve = false) {
  if (running) {
    toast('Stop the timer before resetting it. Your current solve is still running.');
    return false;
  }
  const wasHolding = holding;
  const wasInspecting = inspecting;
  if (wasHolding) cancelTimerHold();
  if (!keepLastSolve && hasUnsavedSolve() && !confirm('This solve has not been saved. Discard it?')) return false;
  clearTimerState(keepLastSolve);
  if (tab === 'Timer') render();
  if (wasInspecting) toast('Inspection cancelled.');
  else if (wasHolding) toast('Timer hold cancelled.');
  return true;
}
window.addEventListener('beforeunload', event => {
  if (!hasUnsavedSolve()) return;
  event.preventDefault();
  event.returnValue = '';
});
function commitSolve(penalty = '', note = '') {
  const event = puzzleInfo();
  const retry = pendingSolveRetry;
  const nextSequence = Math.max(Number(data.solveCounter) || 0, data.solves.length) + 1;
  data.solveCounter = nextSequence;
  data.practiceSolveCounter = (Number(data.practiceSolveCounter) || 0) + 1;
  const solve = {
    id: `solve-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    sequence: nextSequence,
    puzzle: data.puzzle, puzzleLabel: event.label, puzzleType: event.scrambleType,
    time: Number(elapsed.toFixed(3)), penalty, note, scramble, splits: { ...splits }, date: new Date().toISOString(),
    retryOf: retry?.sourceId || '',
    retryOriginalTime: retry?.originalTime || null,
    retryOriginalPenalty: retry?.originalPenalty || ''
  };
  const challengeMeta = window.CubelySourceChallenges?.recordSolve?.(solve);
  if (challengeMeta) { solve.challengeId = challengeMeta.challengeId; solve.challengeSolveNumber = challengeMeta.challengeSolveNumber; }
  data.solves.push(solve);
  pendingAchievementPopup.push(...collectSolveAchievements(solve));
  lastIndex = data.solves.length - 1;
  if (retry) {
    const original = data.solves.find(item => item.id === retry.sourceId);
    if (original) original.retryLastSolveCount = data.practiceSolveCounter;
    pendingSolveRetry = null;
  }
  const persisted = save();
  scramble = makeScramble();
  return persisted;
}
function saveSolve() {
  if (running || !elapsed) return;
  modal('Save solve', `<div class="field"><label for="penalty">Penalty</label><select id="penalty"><option value="" ${!inspectionPenalty ? 'selected' : ''}>None</option><option ${inspectionPenalty === '+2' ? 'selected' : ''}>+2</option><option ${inspectionPenalty === 'DNF' ? 'selected' : ''}>DNF</option></select></div><div class="field"><label for="note">Note</label><input id="note" placeholder="Optional note"></div><p class="sub">Time: <strong>${fmt(elapsed)}</strong></p>`,
    '<button class="button ghost" data-action="close">Cancel</button><button class="button primary" data-action="confirm-save">Save solve</button>');
}
function confirmSave() {
  const persisted = commitSolve($('#penalty').value, $('#note').value.trim());
  closeModal(); resetTimer(true); toast(persisted ? 'Solve saved.' : 'Solve recorded, but could not be saved locally. Export a backup.');
}

;
/* 03-statistics */
// PAGE: STATS — averages, target settings, split analysis and chart rendering.
'use strict';

// STATISTICS — personal results, goals, charts and progress summaries.
// ----- Statistics ------------------------------------------------------------
function selectedStatsSolves() {
  const list = solveList();
  if (statsRange === 'all') return list;
  const count = Number(statsRange);
  if (!Number.isSafeInteger(count) || count < 1) return list;
  return list.slice(-count);
}
function numericSolveTimes(list) { return list.map(timeOf).filter(n => n != null && Number.isFinite(n)); }
function displaySolveResult(solve) {
  if (!solve) return '—';
  if (solve.penalty === 'DNF') return 'DNF';
  return fmt(timeOf(solve));
}
function displayAverage(count, list) {
  if (!Array.isArray(list) || list.length < count) return '—';
  // Use the same official trimming/DNF logic as timer feedback and achievements.
  // Keeping one calculation path prevents the Stats page from disagreeing with the timer.
  const value = average(count, list);
  return value == null || !Number.isFinite(value) ? 'DNF' : fmt(value);
}
function eventComparisonData() {
  return allPuzzleEvents().map(event => {
    const solves = solveList(event.id);
    const timed = numericSolveTimes(solves);
    return {
      id: event.id,
      label: event.label,
      count: solves.length,
      timedCount: timed.length,
      dnfCount: solves.filter(solve => solve.penalty === 'DNF').length,
      best: timed.length ? Math.min(...timed) : null,
      mean: meanOf(timed)
    };
  }).filter(event => event.count > 0)
    .sort((a, b) => Number(b.id === data.puzzle) - Number(a.id === data.puzzle) || b.count - a.count || String(a.label).localeCompare(String(b.label)));
}
function meanOf(values) { return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null; }
function medianOf(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b), mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
function deviationOf(values) {
  if (values.length < 2) return null;
  const mean = meanOf(values);
  return Math.sqrt(values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length);
}
function bestRollingAverage(count, list) {
  if (list.length < count) return null;
  const values = [];
  for (let i = count; i <= list.length; i++) {
    const averageValue = average(count, list.slice(i - count, i));
    if (averageValue != null) values.push(averageValue);
  }
  return values.length ? Math.min(...values) : null;
}
function distributionBins(values) {
  if (!values.length) return [];
  let min = Math.floor(Math.min(...values)), max = Math.ceil(Math.max(...values));
  if (max <= min) max = min + 1;
  const width = (max - min) / 5;
  const bins = Array.from({ length: 5 }, (_, i) => ({
    from: min + width * i,
    to: i === 4 ? max : min + width * (i + 1),
    count: 0
  }));
  values.forEach(value => {
    const index = Math.min(4, Math.max(0, Math.floor((value - min) / width)));
    bins[index].count++;
  });
  const maxCount = Math.max(1, ...bins.map(bin => bin.count));
  return bins.map(bin => ({ ...bin, percent: bin.count / maxCount * 100 }));
}
function trainingStatistics() {
  const since = Date.now() - 30 * 86400000;
  const sessions = data.exerciseSessions.filter(item => Date.parse(item.date || '') >= since);
  const attempts = (data.algorithmAttempts || []).filter(item => Date.parse(item.date || '') >= since);
  const validAttempts = attempts.filter(item => typeof item.correct === 'boolean');
  const correct = validAttempts.filter(item => item.correct).length;
  const accuracy = validAttempts.length ? Math.round(correct / validAttempts.length * 100) : null;
  const minutes = sessions.reduce((sum, item) => sum + Math.max(0, Number(item.minutes) || 0), 0);
  return { sessions: sessions.length, minutes, attempts: validAttempts.length, accuracy };
}
function distributionView(values) {
  const bins = distributionBins(values);
  if (!bins.length) return '<div class="empty stats-empty">No timed solves in this range.</div>';
  const max = Math.max(1, ...bins.map(x => x.count));
  return `<div class="distribution-list">${bins.map(bin => `<div class="distribution-row"><span>${fmt(bin.from)}–${fmt(bin.to)}s</span><div class="distribution-track" role="img" aria-label="${bin.count} solves"><i style="width:${bin.count / max * 100}%"></i></div><strong>${bin.count}</strong></div>`).join('')}</div>`;
}

function achievementTier(item) {
  if (item.kind === 'goal' || (item.kind === 'solves' && item.goal >= 2500) || (item.kind === 'streak' && item.goal >= 7)) return 'legendary';
  if ((item.kind === 'solves' && item.goal >= 500) || (item.kind === 'splits' && item.goal >= 50)) return 'epic';
  if (item.goal >= 50 || item.kind === 'algorithms' || item.kind === 'lessons' || item.kind === 'splits') return 'rare';
  return 'starter';
}
function achievementCategory(kind) {
  return ({ solves: 'SOLVE MILESTONE', splits: 'SPLIT MASTERY', streak: 'CONSISTENCY', algorithms: 'ALGORITHM SKILL', lessons: 'LEARNING', goal: 'PERSONAL GOAL' })[kind] || 'MILESTONE';
}
function achievementsSection() {
  const unlocked = new Set(data.achievements.map(item => item.id));
  const achievementRows = ACHIEVEMENT_DEFINITIONS.map(item => {
    const progress = Math.max(0, Math.min(item.goal, achievementMetricValue(item)));
    const earned = unlocked.has(item.id);
    const tier = achievementTier(item);
    const achievementRecord = data.achievements.find(record => record.id === item.id);
    let value = `${progress.toLocaleString()} / ${item.goal.toLocaleString()}`;
    let percent = item.goal > 0 ? Math.max(0, Math.min(100, progress / item.goal * 100)) : 0;
    let statusHint = '';
    if (item.kind === 'goal') {
      const eventSolves = solveList();
      const current = average(12, eventSolves);
      const target = Number(goalsFor().total);
      if (earned) {
        value = 'Target beaten';
        percent = 100;
      } else if (eventSolves.length < 12) {
        value = `${eventSolves.length} / 12 solves for an Ao12`;
        percent = Math.min(95, eventSolves.length / 12 * 100);
      } else if (current == null) {
        value = 'Current Ao12: DNF';
        percent = 0;
        statusHint = 'Record a valid Ao12';
      } else if (Number.isFinite(target) && target > 0) {
        value = `${fmt(current)}s / ${fmt(target)}s target`;
        percent = Math.max(3, Math.min(95, target / current * 100));
      } else {
        value = 'Set a time goal to begin';
        percent = 0;
        statusHint = 'Set an Ao12 target';
      }
    }
    const dateLabel = achievementRecord?.date && !Number.isNaN(Date.parse(achievementRecord.date))
      ? `Unlocked ${new Date(achievementRecord.date).toLocaleDateString()}`
      : 'Unlocked';
    const status = earned ? dateLabel : (statusHint || `${Math.round(percent)}% complete`);
    return {
      item, earned, tier, progress, percent,
      html: `<article class="achievement-card ${earned ? 'is-unlocked' : 'is-locked'} tier-${tier}" data-achievement-kind="${safe(item.kind)}">
        <div class="achievement-card-top">
          <span class="achievement-medal"><span class="achievement-icon">${safe(item.icon)}</span><i aria-hidden="true"></i></span>
          <span class="achievement-state ${earned ? 'state-earned' : ''}">${earned ? '✓ UNLOCKED' : 'IN PROGRESS'}</span>
        </div>
        <div class="achievement-card-copy"><span class="achievement-category">${achievementCategory(item.kind)}</span><strong>${safe(item.title)}</strong><p>${safe(item.description)}</p></div>
        <div class="achievement-progress-label">${safe(value)}</div>
        <div class="achievement-progress" role="progressbar" aria-label="${safe(item.title)} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(percent)}"><span style="width:${percent}%"></span></div>
        <div class="achievement-card-footer"><small>${safe(status)}</small><b>${earned ? '100%' : `${Math.round(percent)}%`}</b></div>
      </article>`
    };
  });
  // Show unlocked medals first, then the closest achievements so progress feels actionable.
  achievementRows.sort((a, b) => Number(b.earned) - Number(a.earned) || b.percent - a.percent || a.item.goal - b.item.goal);
  const count = achievementRows.filter(row => row.earned).length;
  const total = achievementRows.length;
  const completion = total ? Math.round(count / total * 100) : 0;
  const next = achievementRows.find(row => !row.earned);
  return `<details class="stats-fold achievements-fold" data-stats-fold="achievements"><summary><span>Achievements</span><span class="stats-fold-meta"><b>${count} / ${total}</b><i aria-hidden="true">⌄</i></span></summary>
    <div class="stats-fold-body">
      <div class="achievement-summary"><div class="achievement-summary-count"><strong>${count}</strong><span>/${total}</span></div><div class="achievement-summary-info"><b>${count === total ? 'Collection completed' : `${total - count} milestones left`}</b><small>${next ? `Next up: ${safe(next.item.title)}` : 'Every achievement unlocked.'}</small><div class="achievement-summary-track"><i style="width:${completion}%"></i></div></div><span class="achievement-summary-percent">${completion}%</span></div>
      <div class="achievement-grid">${achievementRows.map(row => row.html).join('')}</div>
    </div></details>`;
}
function statsFold(title, content, meta = '') {
  const key = String(title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `<details class="stats-fold" data-stats-fold="${safe(key)}"><summary><span>${safe(title)}</span><span class="stats-fold-meta">${meta ? `<b>${safe(meta)}</b>` : ''}<i aria-hidden="true">⌄</i></span></summary><div class="stats-fold-body">${content}</div></details>`;
}

function statsPage() {
  // Learning/algorithm milestones can be reached away from the Timer. Persist only
  // when opening Stats actually adds a missing milestone, not on every filter change.
  const achievementSnapshot = JSON.stringify([data.achievements || [], data.goalAchievements || []]);
  initializeAchievementState();
  if (JSON.stringify([data.achievements || [], data.goalAchievements || []]) !== achievementSnapshot) save();

  const info = puzzleInfo();
  const goals = goalsFor();
  const all = solveList();                    // Complete retained history for this event.
  const list = selectedStatsSolves();         // Current analysis range only.
  const analysisValues = numericSolveTimes(list);
  const allValues = numericSolveTimes(all);
  const dnf = list.filter(item => item.penalty === 'DNF').length;
  const currentDnf = all.filter(item => item.penalty === 'DNF').length;
  const latestSolve = all.length ? all[all.length - 1] : null;
  const currentAo5 = displayAverage(5, all);
  const currentAo12 = displayAverage(12, all);
  const bestAo5 = bestRollingAverage(5, all);
  const bestAo12 = bestRollingAverage(12, all);
  const currentAo100 = displayAverage(100, all);
  const currentAo1000 = displayAverage(1000, all);
  const t = trainingStatistics();

  const dayStart = new Date(); dayStart.setHours(0, 0, 0, 0);
  const weekStart = new Date(dayStart); weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
  const monthStart = new Date(dayStart.getFullYear(), dayStart.getMonth(), 1);
  const countSince = since => all.filter(solve => Date.parse(solve.date || '') >= since.getTime()).length;
  const avgSince = since => {
    const values = all.filter(solve => Date.parse(solve.date || '') >= since.getTime())
      .map(timeOf).filter(value => value != null && Number.isFinite(value));
    return values.length ? meanOf(values) : null;
  };
  const eventRows = eventComparisonData();
  let coaching = '', recommended = '';

  if (info.splits) {
    const rec = recommendations();
    const order = ranking(data.puzzle);
    const cards = STEPS.map(step => {
      const current = stepAverage(step, data.puzzle);
      const target = Number(goals[step]);
      const fill = current == null || !Number.isFinite(target) || target <= 0 ? 0 : Math.max(0, Math.min(100, target / current * 100));
      return `<article class="card goal-card"><div class="mini-label step-${safe(step)}">${safe(step)}</div><div class="goal-time">${fmt(current)}s</div><small class="muted">Target ${fmt(target)}s</small><div class="progress"><span style="width:${fill}%"></span></div></article>`;
    }).join('');
    const focus = order.length
      ? order.map(item => `<div class="focus-item"><div><strong class="step-${safe(item.step)}">${safe(item.step)}</strong><small>${fmt(item.current)} current · ${fmt(item.goal)}s target</small></div><span class="badge ${item.gap > 0 ? 'orange' : 'green'}">${item.gap > 0 ? '+' : ''}${fmt(Math.abs(item.gap))}s</span></div>`).join('')
      : `<div class="stats-coaching-empty"><div><strong>Split data needed</strong><p>Enable Split mode on the Timer to record Cross, F2L, OLL and PLL. Five complete split solves are needed before CubelySource can identify your focus stage.</p></div><a class="button small ghost" href="index.html">Open Timer</a></div>`;
    coaching = `<section class="section stats-coaching-core"><div class="section-head"><h2>CFOP coaching</h2><button class="info-dot" type="button" data-action="context-info" data-title="CFOP coaching" data-info="Stage averages use your latest recorded splits for this event. The focus list compares each stage with its target to help choose what to practise next.">i</button></div><div class="grid-4">${cards}</div><div class="focus-list">${focus}</div></section>`;
    recommended = `<section class="section stats-recommended"><div class="section-head"><h2>Recommended practice</h2><button class="button small" data-action="practice-view" data-view="Train">All drills</button></div><div class="exercise-grid">${rec.drills.slice(0, 2).map(drillCard).join('')}</div></section>`;
  }

  const done = Object.values(data.learnProgress || {}).filter(Boolean).length;
  const learning = Object.values(data.algorithmStatus || {}).filter(value => value === 'Learning').length;
  const learned = Object.values(data.algorithmStatus || {}).filter(value => value === 'Learned').length;
  const metric = (label, value, note = '') => `<article class="card stat-card"><span class="label">${safe(label)}</span><strong>${safe(value == null ? '—' : String(value))}</strong>${note ? `<small class="muted">${safe(note)}</small>` : ''}</article>`;

  const longAverages = `<div class="stats-detail-grid">${metric('Current Ao100', currentAo100)}${metric('Current Ao1000', currentAo1000)}</div><p class="tiny muted stats-detail-note">Latest rolling averages across all retained solves for this event.</p>`;
  const consistency = `<div class="grid-3">${metric('Today', String(countSince(dayStart)))}${metric('This week', String(countSince(weekStart)))}${metric('This month', String(countSince(monthStart)))}${metric('Today mean', fmt(avgSince(dayStart)), 'Timed solves')}${metric('Weekly mean', fmt(avgSince(weekStart)), 'Timed solves')}${metric('Monthly mean', fmt(avgSince(monthStart)), 'Timed solves')}</div>`;
  const comparison = eventRows.length
    ? `<div class="stats-event-table" role="table" aria-label="Event comparison"><div class="stats-event-table-head" role="row"><span role="columnheader">Event</span><span role="columnheader">Solves</span><span role="columnheader">Best</span><span role="columnheader">Mean</span></div>${eventRows.map(row => `<div class="stats-event-row ${row.id === data.puzzle ? 'is-current' : ''}" role="row"><div class="stats-event-name" role="cell"><strong>${safe(row.label)}</strong><small>${row.timedCount} timed · ${row.dnfCount} DNF</small></div><strong role="cell">${row.count}</strong><strong role="cell">${fmt(row.best)}</strong><strong role="cell">${fmt(row.mean)}</strong></div>`).join('')}</div>`
    : '<div class="empty stats-empty">No event history yet.</div>';
  const advancedStats = hasPlusAccess()
    ? `<div class="stats-detail-grid">${metric('Mean', fmt(meanOf(analysisValues)), 'Valid times')}${metric('Median', fmt(medianOf(analysisValues)), 'Valid times')}${metric('Standard deviation', analysisValues.length > 1 ? `${fmt(deviationOf(analysisValues))}s` : '—')}${metric('DNF rate', list.length ? `${Math.round(dnf / list.length * 100)}%` : '—', `${dnf} DNF / ${list.length} solves`)}</div>`
    : plusGateCard('Advanced statistics', 'Mean, median, standard deviation and DNF rate for the selected range.', 'advanced-statistics');
  const coachingAnalytics = hasPlusAccess()
    ? `<div class="grid-4">${metric('Training sessions', String(t.sessions), 'Last 30 days')}${metric('Minutes trained', String(t.minutes), 'Last 30 days')}${metric('Algorithm attempts', String(t.attempts), 'Last 30 days')}${metric('Algorithm accuracy', t.accuracy == null ? '—' : `${t.accuracy}%`, 'Last 30 days')}</div>`
    : plusGateCard('Advanced coaching analytics', 'Training volume, algorithm accuracy and practice trends.', 'coaching-analytics');
  const progressChart = `<div class="panel chart-box"><canvas id="chart" role="img" aria-label="Solve times and rolling Ao5 for the selected analysis range"></canvas></div><div class="chart-legend"><span><i class="legend-single"></i> Solve</span><span><i class="legend-ao"></i> Rolling Ao5</span><span><i class="legend-goal"></i> Ao12 target</span></div>`;
  const learningSummary = `<div class="grid-3">${metric('Lessons done', String(done))}${metric('Algs learning', String(learning))}${metric('Algs learned', String(learned))}</div><div class="toolbar"><button class="button small" data-action="practice-view" data-view="Learn">Lessons</button><button class="button small" data-action="practice-view" data-view="Algs">Algorithms</button></div>`;
  const dnfNote = currentDnf ? ` · ${currentDnf} DNF` : ''; 

  const trendValues = [];
  for (let i = 4; i < all.length; i++) {
    const value = average(5, all.slice(0, i + 1));
    if (Number.isFinite(value)) trendValues.push(value);
  }
  const trend = trendValues.slice(-12);
  const trendBounds = trend.length ? trend : [Number(goals.total) || 0];
  const trendMin = Math.min(...trendBounds, Number(goals.total) || Infinity);
  const trendMax = Math.max(...trendBounds, Number(goals.total) || -Infinity);
  const trendRange = Math.max(0.25, trendMax - trendMin);
  const trendPoints = trend.map((value, index) => {
    const x = trend.length < 2 ? 120 : 8 + index * (224 / (trend.length - 1));
    const y = 52 - ((value - trendMin) / trendRange) * 40;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const trendMarkup = `<section class="stats-trend-card"><div class="stats-trend-heading"><div><span class="mini-label">RECENT TREND</span><strong>Rolling Ao5</strong></div><span>${trend.length ? `${trend.length} points` : 'No data yet'}</span></div>${trend.length > 1 ? `<svg class="stats-trend-sparkline" viewBox="0 0 240 64" role="img" aria-label="Recent rolling Ao5 trend"><line x1="8" y1="53" x2="232" y2="53"/><polyline points="${trendPoints}"/></svg>` : '<div class="stats-trend-empty">Record at least six solves to see your trend.</div>'}<small>Target ${fmt(Number(goals.total))}s · ${trend.length > 1 && trend[trend.length - 1] <= trend[0] ? 'Trending faster' : 'Keep building consistency'}</small></section>`;
  return `<div class="page-head stats-page-head section-page-head"><div class="section-heading-lockup"><span class="section-heading-mark" aria-hidden="true">▥</span><div><span class="section-heading-kicker">PERFORMANCE LAB</span><h1>Stats</h1><p class="sub">Understand your times, consistency and progress.</p></div></div><div class="page-actions"><button class="info-dot" type="button" data-action="context-info" data-title="Your statistics" data-info="Last, personal best and current/best averages always use the full retained history for this event. The Analyse range only changes the chart, time distribution and advanced analysis below.">i</button><button class="button primary" data-action="edit-goals">Edit goals</button></div></div>
    ${puzzleBar()}
    <section class="stats-range-row"><div><strong>${safe(info.label)}</strong><small class="muted">${all.length} saved${dnfNote} · ${list.length} analysed</small></div><label class="stats-range-control"><span>Analyse</span><select id="statsRange" aria-label="Analysis range"><option value="12" ${statsRange === '12' ? 'selected' : ''}>Last 12</option><option value="50" ${statsRange === '50' ? 'selected' : ''}>Last 50</option><option value="100" ${statsRange === '100' ? 'selected' : ''}>Last 100</option><option value="1000" ${statsRange === '1000' ? 'selected' : ''}>Last 1,000</option><option value="all" ${statsRange === 'all' ? 'selected' : ''}>All saved</option></select></label></section>
    <div class="stats-overview-grid stats-overview-modern"><div class="stats-highlight-grid">${metric('Ao12 target', `${fmt(Number(goals.total))}s`)}${metric('Last', displaySolveResult(latestSolve))}${metric('Personal best', fmt(allValues.length ? Math.min(...allValues) : null))}${metric('Current Ao5', currentAo5)}${metric('Current Ao12', currentAo12)}${metric('Best Ao5', fmt(bestAo5))}${metric('Best Ao12', fmt(bestAo12))}</div>${trendMarkup}</div>
    ${coaching}
    ${recommended}
    ${achievementsSection()}
    ${statsFold('Progress chart', progressChart, 'LAST 30 IN RANGE')}
    ${statsFold('Time distribution', distributionView(analysisValues), `${analysisValues.length} timed`)}
    ${statsFold('Practice consistency', consistency, 'ALL SAVED')}
    ${statsFold('Long averages', longAverages, 'ALL SAVED')}
    ${statsFold('Event comparison', comparison, `${eventRows.length} events`)}
    ${statsFold('Learning progress', learningSummary)}
    ${statsFold('Advanced statistics', advancedStats, 'PLUS')}
    ${statsFold('Advanced coaching analytics', coachingAnalytics, 'PLUS · 30 DAYS')}`;
}
function drawChart() {
  const canvas = $('#chart'); if (!canvas) return;
  const box = canvas.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(box.width * ratio); canvas.height = Math.round(box.height * ratio);
  const ctx = canvas.getContext('2d'); if (!ctx) return; ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const sourceList = selectedStatsSolves().slice(-30);
  const values = sourceList.map(timeOf), valid = values.filter(x => x != null && Number.isFinite(x));
  const w = box.width, h = box.height, pad = { l: 42, r: 12, t: 16, b: 24 };
  const theme = getComputedStyle(document.documentElement);
  const gridColor = theme.getPropertyValue('--line').trim() || '#4b464b';
  const labelColor = theme.getPropertyValue('--muted').trim() || '#b8b0b8';
  const accentColor = theme.getPropertyValue('--accent').trim() || '#B893B2';
  const trendColor = theme.getPropertyValue('--secondary').trim() || '#b8a5d7';
  ctx.clearRect(0, 0, w, h); ctx.strokeStyle = gridColor; ctx.font = `${11 * (Number(data.settings.generalFontSize) || 100) / 100}px system-ui`; ctx.fillStyle = labelColor;
  for (let i = 0; i < 4; i++) { const y = pad.t + (h - pad.t - pad.b) * i / 3; ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke(); }
  if (valid.length < 2) { ctx.textAlign = 'center'; ctx.fillText('Add two timed solves to see the trend.', w / 2, h / 2); return; }
  const moving = values.map((n, i) => i < 4 ? null : average(5, sourceList.slice(i - 4, i + 1)));
  const configuredGoal = Number(goalsFor().total);
  const goal = Number.isFinite(configuredGoal) && configuredGoal > 0 ? configuredGoal : (medianOf(valid) || 1);
  const bounds = [...valid, ...moving.filter(Number.isFinite), goal];
  const min = Math.min(...bounds) * .9, max = Math.max(...bounds) * 1.08;
  const x = i => pad.l + (w - pad.l - pad.r) * i / (values.length - 1 || 1);
  const y = n => pad.t + (h - pad.t - pad.b) * (1 - (n - min) / Math.max(.5, max - min));
  ctx.setLineDash([5, 4]); ctx.strokeStyle = accentColor; ctx.beginPath(); ctx.moveTo(pad.l, y(goal)); ctx.lineTo(w - pad.r, y(goal)); ctx.stroke(); ctx.setLineDash([]);
  const drawLine = (series, color, width) => { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); let started = false; series.forEach((n, i) => { if (n == null || !Number.isFinite(n)) { started = false; return; } if (started) ctx.lineTo(x(i), y(n)); else { ctx.moveTo(x(i), y(n)); started = true; } }); ctx.stroke(); };
  drawLine(values, trendColor, 1.8); drawLine(moving, accentColor, 2.6);
  ctx.fillStyle = accentColor; ctx.textAlign = 'left'; ctx.fillText(`Goal ${goal.toFixed(2)}s`, pad.l + 3, Math.max(11, y(goal) - 5));
}
function editGoals() {
  const info = puzzleInfo(), g = goalsFor(), keys = info.splits ? ['total', ...STEPS] : ['total'];
  const fields = keys.map(k => `<div class="field"><label for="goal-${k}">${k === 'total' ? 'Ao12 target' : k}</label><input id="goal-${k}" type="number" min=".01" step=".01" value="${Number(g[k]).toFixed(2)}"></div>`).join('');
  modal(`Edit targets · ${info.label}`, `${fields}<p class="tiny muted">The overall target is your Ao12 goal. Changing it distributes the CFOP stage targets as 10% / 50% / 20% / 20%. Editing a stage recalculates the overall target.</p>`, '<button class="button ghost" data-action="close">Cancel</button><button class="button primary" data-action="save-goals">Save targets</button>');
}
function saveGoals() {
  const info = puzzleInfo(), old = goalsFor(), keys = info.splits ? ['total', ...STEPS] : ['total'], goals = {};
  for (const k of keys) {
    const n = Number($(`#goal-${k}`).value);
    if (!Number.isFinite(n) || n <= 0) return toast('Enter a positive time for every target.');
    goals[k] = Number(n.toFixed(2));
  }
  if (info.splits) {
    const stepsChanged = STEPS.some(k => Math.abs(goals[k] - Number(old[k])) > 0.001);
    const totalChanged = Math.abs(goals.total - Number(old.total)) > 0.001;
    if (stepsChanged) {
      // Step goals represent the complete solve, so the total follows their sum.
      goals.total = Number(STEPS.reduce((sum, k) => sum + goals[k], 0).toFixed(2));
    } else if (totalChanged) {
      // The default CFOP allocation matches a practical 10-second goal: 1 / 5 / 2 / 2.
      const weights = { Cross: 0.10, F2L: 0.50, OLL: 0.20, PLL: 0.20 };
      for (const step of STEPS.slice(0, -1)) goals[step] = Number((goals.total * weights[step]).toFixed(2));
      goals.PLL = Number((goals.total - STEPS.slice(0, -1).reduce((sum, step) => sum + goals[step], 0)).toFixed(2));
    }
  }
  setGoals(data.puzzle, goals); save(); closeModal(); showTab('Stats');
}

;
/* 04-training */
// PAGE: PRACTICE — training recommendations, drills, custom sessions and focus timer.
'use strict';

// TRAINING — drills, custom sessions, structured plans and metronome.
let metronomeBpm = 80, metronomeTimer = null, metronomeContext = null, metronomeStarting = false, metronomeStartToken = 0, trainingTapTimes = [];
let activeTrainingScramble = '';

// ----- Practice --------------------------------------------------------------
// PRACTICE LIBRARY — card layout and filtering for every built-in exercise.
function drillCard(d) {
  return `<article class="card exercise-card exercise-card-compact">
    <div class="section-head"><h3>${safe(d.name)}</h3><span class="badge">${d.minutes} min</span></div>
    <div class="exercise-card-meta"><span class="exercise-step">${safe(d.step)}</span><span class="exercise-level">${safe(d.difficulty)}</span></div>
    <button class="button primary small" data-action="drill" data-id="${safe(d.id)}">Open</button>
  </article>`;
}

// PRACTICE OVERVIEW — a rolling 7-day summary based on saved activity.
function trainingOverviewView() {
  const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recent = data.exerciseSessions.filter(item => {
    const date = Date.parse(item.date || '');
    return Number.isFinite(date) && date >= cutoff;
  });
  const minutes = recent.reduce((sum, item) => sum + Math.max(0, Number(item.minutes) || 0), 0);
  const focus = recent.reduce((counts, item) => {
    const step = item.step || 'General';
    if ([...STEPS, '2×2', 'General'].includes(step)) counts[step] = (counts[step] || 0) + 1;
    return counts;
  }, {});
  const mostPractised = Object.entries(focus).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
  const algAttempts = (data.algorithmAttempts || []).filter(item => Date.parse(item.date || '') >= cutoff);
  const algCorrect = algAttempts.filter(item => item.correct).length;
  const algAccuracy = algAttempts.length ? Math.round(algCorrect / algAttempts.length * 100) : null;
  return `<section class="training-overview" aria-label="Training overview">
    <div class="training-overview-heading"><div><div class="mini-label">Last 7 days</div><h2>Your training</h2></div><button class="info-dot" type="button" data-action="context-info" data-title="Training summary" data-info="Minutes combine estimated exercise durations with elapsed focus-timer sessions. Use this as a workload estimate, not an exact stopwatch total.">i</button></div>
    <div class="training-stat-grid">
      <article class="training-stat"><span class="training-stat-value">${recent.length}</span><span class="training-stat-label">Sessions</span></article>
      <article class="training-stat"><span class="training-stat-value">${minutes}</span><span class="training-stat-label">Est. minutes</span></article>
      <article class="training-stat"><span class="training-stat-value">${safe(mostPractised)}</span><span class="training-stat-label">Most practised</span></article>
      <article class="training-stat"><span class="training-stat-value">${algAccuracy == null ? '—' : algAccuracy + '%'}</span><span class="training-stat-label">Algorithm accuracy</span></article>
    </div>
  </section>`;
}

// PRACTICE FILTERS — search across names, explanations and checklist steps.
function filteredDrills() {
  const query = practiceQuery.trim().toLowerCase();
  return DRILLS.filter(drill => {
    const matchesCategory = practiceCategory === 'All'
      || (practiceCategory === 'Advanced methods' ? drill.methodGroup === 'Advanced' : drill.step === practiceCategory)
      || (practiceCategory === 'Foundations' ? drill.methodGroup === 'Foundations' : false);
    const matchesDifficulty = practiceDifficulty === 'All' || drill.difficulty === practiceDifficulty;
    const searchable = [drill.name, drill.step, drill.description, drill.goal, drill.bestFor, drill.success, ...drill.tasks].join(' ').toLowerCase();
    return matchesCategory && matchesDifficulty && (!query || searchable.includes(query));
  });
}

// Update only the exercise results while filtering; do not rebuild the whole page or close its accordion.
function renderPracticeLibraryResults() {
  const section = $('#app .practice-library-section');
  if (!section) return;
  const drills = filteredDrills();
  const grid = section.querySelector('.exercise-grid');
  const count = section.querySelector('.exercise-library-result .mini-label');
  if (grid) grid.innerHTML = drills.map(drillCard).join('') || '<div class="empty">No matching exercises.</div>';
  if (count) count.textContent = `${drills.length} exercises`;
  section.querySelectorAll('.practice-categories .category-chip').forEach(button => {
    const active = button.dataset.category === practiceCategory;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function practiceSubnav(active) {
  const items = [
    ['train', 'Train', 'practice.html'],
    ['learn', 'Learn', 'learn.html'],
    ['algorithms', 'Algorithms', 'algorithms.html']
  ];
  return `<nav class="practice-subnav section-subnav" aria-label="Practice sections">${items.map(([id, label, href]) =>
    `<a href="${href}" class="${active === id ? 'active' : ''}" ${active === id ? 'aria-current="page"' : ''}>${label}</a>`
  ).join('')}</nav>`;
}

function focusStepOptions() {
  const isTwoByTwo = currentEventIs2x2();
  const options = isTwoByTwo ? ['2×2', 'General'] : [...STEPS, '2×2', 'General'];
  if (!options.includes(focusStep)) focusStep = isTwoByTwo ? '2×2' : 'F2L';
  return options;
}
function practicePage() {
  return `<div class="page-head practice-page-head section-page-head"><div class="section-heading-lockup"><span class="section-heading-mark" aria-hidden="true">◎</span><div><span class="section-heading-kicker">PRACTICE LAB</span><h1>Train</h1><p class="sub">Focused drills and coaching for your next improvement.</p></div></div></div>${practiceSubnav('train')}${trainView()}`;
}
function learnPage() {
  return `<div class="page-head practice-page-head section-page-head"><div class="section-heading-lockup"><span class="section-heading-mark" aria-hidden="true">⌘</span><div><span class="section-heading-kicker">LEARNING PATHS</span><h1>Learn</h1><p class="sub">Build your method knowledge step by step.</p></div></div></div>${practiceSubnav('learn')}${learnView()}`;
}
function trainView() {
  const rec = recommendations(), sessions = data.exerciseSessions.slice(-8).reverse();
  const categories = ['All', ...STEPS, '2×2', 'General', 'Foundations', 'Advanced methods'];
  const visibleDrills = filteredDrills();
  const card = practiceCase ? `<div class="trainer-case"><div class="mini-label">${safe(practiceCase.title)}</div>
    ${showAnswer ? `<code class="alg-code">${safe(practiceCase.algs[0])}</code><div class="toolbar"><button class="button small" data-action="copy-practice">Copy</button></div>` : '<button class="button primary small" data-action="reveal">Reveal answer</button>'}
    ${showAnswer ? `<div class="toolbar">${['Again', 'Hard', 'Good', 'Easy'].map(r => `<button class="button ${r === 'Good' ? 'primary' : ''} small" data-action="rate" data-rate="${r}">${r}</button>`).join('')}</div>` : ''}</div>`
    : '<div class="empty">Algorithm collection not loaded yet.</div>';
  const trainerSets = algorithmSets().filter(x => (casesFor(x).length || algLoading) && (!isPlusAlgorithmSet(x) || hasPlusAccess()));
  const recommended = `<section class="panel practice-recommended"><div class="section-head"><div><div class="mini-label">Recommended focus</div><h2>${safe(rec.step)} training</h2></div><div class="practice-recommend-tools"><button class="info-dot" type="button" data-action="context-info" data-title="Why this focus?" data-info="${safe(rec.reason)}">i</button><span class="badge accent">For you</span></div></div><div class="exercise-grid">${rec.drills.slice(0, 3).map(drillCard).join('') || '<div class="empty">Stage recommendations appear after you record splits.</div>'}</div></section>`;
  const algorithmTools = `<section class="panel algorithm-trainer-panel"><div class="section-head"><div><div class="mini-label">Algorithm trainer</div><h2>Algorithm mastery</h2></div><span class="badge accent">3 modes</span></div><div class="seg">${['Recognition', 'Recall', 'Quiz'].map(x => `<button class="${trainerMode === x ? 'active' : ''}" data-action="trainer-mode" data-mode="${x}">${x}</button>`).join('')}</div><div class="trainer-filters"><label class="field"><span>Case collection</span><select id="trainerSet">${trainerSets.map(x => `<option ${trainerSet === x ? 'selected' : ''}>${safe(x)}</option>`).join('')}</select></label><label class="field"><span>Case filter</span><select id="trainerFilter">${['Smart review', 'Due now', 'New', 'Learning', 'Learned', 'Favourites', 'All cases'].map(x => `<option ${x === trainerFilter ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>${trainerPanel()}<button class="button primary" data-action="trainer-start">Start round</button></section>`;
  const focusOptions = focusStepOptions();
  const focusTools = `<div class="grid-2 practice-tool-grid"><section class="panel"><div class="section-head"><h2>Focus timer</h2><button class="info-dot" type="button" data-action="context-info" data-title="Focus timer" data-info="Set a short block for one skill. Finish the block to add it to your training history.">i</button></div><div class="toolbar"><select id="focusStep">${focusOptions.map(x => `<option ${x === focusStep ? 'selected' : ''}>${x}</option>`).join('')}</select><select id="focusLength">${[5, 10, 15, 20, 25].map(n => `<option value="${n}" ${n === focusMinutes ? 'selected' : ''}>${n} min</option>`).join('')}</select></div><div class="practice-clock" id="focusClock">${clock(focusLeft)}</div><p class="tiny muted" id="focusStatus">${focusTimer ? 'Running' : focusStarted ? 'Paused' : 'Ready'}</p><div class="toolbar"><button class="button primary" data-action="focus-toggle">${focusTimer ? 'Pause' : focusStarted ? 'Resume' : 'Start'}</button><button class="button ghost" data-action="focus-finish">Finish</button><button class="button ghost" data-action="focus-reset">Reset</button></div></section>
    <section class="panel"><div class="section-head"><h2>Spaced recall</h2><button class="info-dot" type="button" data-action="context-info" data-title="Spaced recall" data-info="Review algorithm cases as they become due. Rate how well you remembered each case to schedule the next review.">i</button></div><div class="field"><label for="practiceSet">Algorithm set</label><select id="practiceSet">${algorithmSets().filter(x => casesFor(x).length && (!isPlusAlgorithmSet(x) || hasPlusAccess())).map(x => `<option ${x === practiceSet ? 'selected' : ''}>${safe(x)}</option>`).join('')}</select></div>${practiceCase ? card : ''}<button class="button primary" data-action="next-case">Next case</button></section></div>`;
  const library = `<section class="section practice-library-section"><div class="section-head"><h2>Exercise library</h2><button class="button small" data-action="random-drill">Random</button></div><div class="practice-library-tools"><label class="practice-search-field"><span>Search</span><input type="search" id="practiceSearch" value="${safe(practiceQuery)}" placeholder="Search exercises…"></label><label class="practice-difficulty-field"><span>Level</span><select id="practiceDifficulty">${['All', 'Beginner', 'Intermediate', 'Advanced'].map(x => `<option ${x === practiceDifficulty ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div><div class="practice-categories">${categories.map(c => `<button class="category-chip ${practiceCategory === c ? 'active' : ''}" type="button" aria-pressed="${practiceCategory === c}" data-action="practice-category" data-category="${safe(c)}">${safe(c)}</button>`).join('')}</div><div class="exercise-library-result"><span class="mini-label">${visibleDrills.length} exercises</span></div><div class="exercise-grid">${visibleDrills.map(drillCard).join('') || '<div class="empty">No matching exercises.</div>'}</div></section>`;
  const history = `<section class="section"><div class="section-head"><h2>Training history</h2><span class="badge green">${data.exerciseSessions.length}</span></div>${sessions.length ? `<div class="history-list">${sessions.map(item => `<div class="history-row"><div><strong>${safe(item.name)}</strong><small>${Number.isFinite(Date.parse(item.date || '')) ? new Date(item.date).toLocaleDateString() : 'Date unavailable'}${item.step ? ` · ${safe(item.step)}` : ''}</small></div><span class="badge green">${Math.max(0, Math.round(Number(item.minutes) || 0))} min</span></div>`).join('')}</div>` : '<div class="empty">No training logged yet.</div>'}</section>`;
  return `${recommended}${trainingOverviewView()}
    <details class="practice-fold" data-practice-fold="smart-plan"><summary>Build a smart session </summary><div class="practice-fold-body">${smartPlanBuilderView()}</div></details>
    <details class="practice-fold" data-practice-fold="my-sessions"><summary>My sessions <span class="badge">${(data.customTrainingSessions || []).filter(x => !x.completedAt).length}</span></summary><div class="practice-fold-body">${customSessionsView()}</div></details>
    <details class="practice-fold" data-practice-fold="algorithm-trainer"><summary>Algorithm trainer</summary><div class="practice-fold-body">${algorithmTools}</div></details>
    <details class="practice-fold" data-practice-fold="focus-tools"><summary>Focus timer & spaced recall</summary><div class="practice-fold-body">${focusTools}</div></details>
    <details class="practice-fold" data-practice-fold="metronome"><summary>Metronome</summary><div class="practice-fold-body">${metronomeView()}</div></details>
    <details class="practice-fold" data-practice-fold="exercise-library"><summary>Exercise library <span class="badge">${DRILLS.length}</span></summary><div class="practice-fold-body">${library}</div></details>
    <details class="practice-fold" data-practice-fold="training-history"><summary>Training history</summary><div class="practice-fold-body">${history}</div></details>
    <details class="practice-fold" data-practice-fold="training-guide"><summary>Training guide</summary><div class="practice-fold-body">${trainingMethodGuideView()}</div></details>`;
}
function smartPlanBuilderView() {
  const savedLevel = data.trainingPreferences?.level || 'adaptive';
  return `<section class="panel smart-plan-panel"><div class="section-head"><div><h2>Build a smart session</h2></div><button class="info-dot" type="button" data-action="context-info" data-title="Smart session" data-info="Builds a short plan around your weakest measured stage when you have enough split data. You can choose the focus and duration yourself.">i</button></div>
    <div class="smart-plan-controls"><label class="field"><span>Training focus</span><select id="smartPlanFocus"><option value="smart">My weakest stage</option><option value="balanced">Balanced foundations</option><option value="last-layer">Last layer</option><option value="cross-f2l">Cross & F2L</option><option value="lookahead">Lookahead & flow</option><option value="timed">Timed consistency</option><option value="advanced">Advanced drills</option><option value="2x2">2×2 · Ortega</option></select></label>
      <label class="field"><span>Session length</span><select id="smartPlanDuration"><option value="15">15 minutes</option><option value="30" selected>30 minutes</option><option value="45">45 minutes</option></select></label>
      <label class="field"><span>Training level</span><select id="smartPlanLevel"><option value="adaptive" ${savedLevel === 'adaptive' ? 'selected' : ''}>Adaptive</option><option value="foundations" ${savedLevel === 'foundations' ? 'selected' : ''}>Foundations</option><option value="intermediate" ${savedLevel === 'intermediate' ? 'selected' : ''}>Intermediate</option><option value="advanced" ${savedLevel === 'advanced' ? 'selected' : ''}>Advanced</option></select></label>
      <button class="button primary" data-action="smart-plan-create">Build my session</button></div>
  </section>`;
}
function trainingMethodGuideView() {
  return `<section class="panel training-method-guide"><div class="section-head"><div><div class="mini-label">How to practise effectively</div><h2>Training progression</h2></div><span class="badge">Skill-based</span></div>
    <div class="training-progression-grid">
      <article class="training-progression-card"><span class="training-step-number">01</span><h3>Build reliable basics</h3><p>Learn accurate cross planning, comfortable F2L pair solutions and familiar algorithms. Use slow, continuous solves to expose pauses.</p><small>Start with: Cross planning · Slow solves · F2L fundamentals</small></article>
      <article class="training-progression-card"><span class="training-step-number">02</span><h3>Develop lookahead in stages</h3><p><strong>Spot:</strong> find the next pair after an insertion. <strong>Track:</strong> follow one of its pieces while solving the current pair. <strong>Know:</strong> predict where the pieces will be after your moves.</p><small>Progress to: Pair spotting · Pair tracking · Metronome flow</small></article>
      <article class="training-progression-card"><span class="training-step-number">03</span><h3>Apply advanced methods</h3><p>Add Cross + 1, X-cross, LSLL, 2-gen and X-look when the underlying solutions are comfortable. Use them as focused drills, not requirements for every solve.</p><small>Advanced: Inspection planning · X-cross · LSLL · 2-gen · X-look</small></article>
    </div></section>`;
}
function metronomeView(compact = false) {
  const prefix = compact ? 'modal-' : '';
  return `<section class="panel metronome-panel ${compact ? 'metronome-compact' : ''}"><div class="section-head"><h2>Metronome</h2><div class="practice-recommend-tools"><button class="info-dot" type="button" data-action="context-info" data-title="Metronome" data-info="Use a comfortable beat to practise steady turning. Lower the tempo if you miss beats or make avoidable errors.">i</button><span class="badge">${metronomeTimer ? 'Running' : metronomeStarting ? 'Starting…' : 'Ready'}</span></div></div>
    <div class="metronome-controls"><label class="field" for="${prefix}metronomeBpm"><span>Tempo</span><div class="metronome-tempo-row"><input id="${prefix}metronomeBpm" type="range" min="40" max="180" step="2" value="${metronomeBpm}"><strong id="${prefix}metronomeBpmValue">${metronomeBpm} BPM</strong></div></label>
      <div class="metronome-actions"><button class="button primary" data-action="metronome-toggle">${metronomeTimer ? 'Stop metronome' : 'Start metronome'}</button><button class="button ghost" data-action="metronome-tap">Tap tempo</button></div></div>
    <p class="tiny muted" id="${prefix}metronomeHint" hidden>Suggested starting range: 60–90 BPM.</p></section>`;
}
function resolveTrainingLevel(choice) {
  if (choice && choice !== 'adaptive') return choice;
  const eventSolves = solveList().length;
  const learned = Object.values(data.algorithmStatus || {}).filter(status => status === 'Learned').length;
  if (eventSolves < 20 && learned < 8) return 'foundations';
  if (eventSolves >= 100 || learned >= 35) return 'advanced';
  return 'intermediate';
}
function planRecipe(focus) {
  if (focus === '2x2' || (currentEventIs2x2() && ['smart', 'balanced'].includes(focus))) return { label: '2×2 Ortega', ids: ['2x2-slow-solves', '2x2-first-layer', '2x2-ortega', '2x2-oll', '2x2-pbl'] };
  if (focus === 'last-layer') return { label: 'Last layer', ids: ['oll-2look', 'pll-2look', 'oll-rec', 'pll-rec', 'oll-drill', 'pll-drill', 'lsll', 'reconstruction'] };
  if (focus === 'cross-f2l') return { label: 'Cross & F2L', ids: ['inspection', 'cross-plan', 'cross-plus-one', 'f2l-slow', 'f2l-look', 'reconstruction'] };
  if (focus === 'lookahead') return { label: 'Lookahead & flow', ids: ['inspection', 'slow-solves', 'f2l-slow', 'blind-f2l-tracking', 'f2l-look', 'metronome', 'x-look'] };
  if (focus === 'timed') return { label: 'Timed consistency', ids: ['inspection', 'timed-averages', 'slow-solves', 'pause-audit', 'reconstruction'] };
  if (focus === 'advanced') return { label: 'Advanced methods', ids: ['cross-plus-one', 'x-cross', '2gen', 'lsll', 'x-look', 'f2l-optimisation', 'reconstruction'] };
  if (focus === 'balanced') return { label: 'Balanced foundations', ids: ['inspection', 'cross-plan', 'slow-solves', 'f2l-slow', 'oll-rec', 'pll-rec', 'timed-averages', 'reconstruction'] };
  const weakest = recommendations().step;
  const recipes = {
    Cross: ['inspection', 'cross-plan', 'cross-plus-one', 'slow-solves', 'reconstruction'],
    F2L: ['slow-solves', 'f2l-slow', 'blind-f2l-tracking', 'f2l-look', 'metronome', 'reconstruction'],
    OLL: ['oll-2look', 'oll-rec', 'recognition-review', 'oll-drill', 'lsll', 'reconstruction'],
    PLL: ['pll-2look', 'pll-rec', 'pll-drill', 'lsll', 'reconstruction'],
    Consistency: ['inspection', 'timed-averages', 'slow-solves', 'pause-audit', 'reconstruction'],
    Balanced: ['inspection', 'cross-plan', 'slow-solves', 'f2l-slow', 'timed-averages', 'reconstruction'],
    '2×2': ['2x2-first-layer', '2x2-ortega', '2x2-oll', '2x2-pbl']
  };
  return { label: `${weakest} focus`, ids: recipes[weakest] || recipes.Balanced };
}
function createSmartPlan() {
  const focus = $('#smartPlanFocus')?.value || 'smart';
  const duration = Math.max(15, Math.min(45, Number($('#smartPlanDuration')?.value) || 30));
  const chosenLevel = $('#smartPlanLevel')?.value || data.trainingPreferences?.level || 'adaptive';
  const level = resolveTrainingLevel(chosenLevel);
  data.trainingPreferences = { ...(data.trainingPreferences || {}), level: chosenLevel };
  const recipe = planRecipe(focus);
  if (currentEventIs2x2() && !['2x2', 'smart', 'balanced'].includes(focus)) {
    toast('This plan is designed for 3×3 CFOP. Switch to 3×3 or choose the 2×2 plan.'); return;
  }
  let pool = recipe.ids.map(id => DRILLS.find(drill => drill.id === id)).filter(Boolean);
  const isTwoByTwoPlan = focus === '2x2' || (currentEventIs2x2() && ['smart', 'balanced'].includes(focus));
  if (isTwoByTwoPlan) {
    // 2×2 follows its own progression: first-layer basics, Ortega/OLL, then PBL.
    if (level === 'foundations') pool = pool.filter(drill => drill.difficulty === 'Beginner');
    else if (level === 'intermediate') pool = pool.filter(drill => drill.difficulty === 'Intermediate');
    else if (level === 'advanced') pool = pool.filter(drill => drill.difficulty === 'Advanced');
  } else if (focus !== 'advanced') {
    if (level === 'foundations') pool = pool.filter(drill => drill.methodGroup === 'Foundations' || drill.difficulty === 'Beginner');
    else if (level === 'intermediate') pool = pool.filter(drill => drill.difficulty !== 'Advanced');
    else if (level === 'advanced') pool = pool.filter(drill => drill.methodGroup === 'Advanced' || drill.difficulty === 'Advanced');
  }
  if (!pool.length) return toast(`No ${level} exercises match this focus. Try Adaptive or choose another focus.`);
  const selected = duration <= 15 ? pool.slice(0, 3) : duration <= 30 ? pool.slice(0, 4) : pool.slice(0, 5);
  if (!selected.length) return toast('No exercises are available for that focus yet.');
  const weightSets = { 1: [1], 2: [0.65, 0.35], 3: [0.15, 0.60, 0.25], 4: [0.12, 0.48, 0.25, 0.15], 5: [0.10, 0.42, 0.22, 0.16, 0.10] };
  const weights = weightSets[selected.length] || [1];
  const minutes = weights.map(weight => Math.max(1, Math.floor(duration * weight)));
  let remainder = duration - minutes.reduce((sum, value) => sum + value, 0);
  for (let i = 1; remainder > 0; i = (i + 1) % minutes.length, remainder--) minutes[i]++;
  while (minutes.reduce((sum, value) => sum + value, 0) > duration) {
    const index = minutes.findIndex(value => value > 1);
    if (index < 0) break;
    minutes[index]--;
  }
  const plannedMinutes = minutes.reduce((sum, value) => sum + value, 0);
  const blockLabels = ({ 1: ['Main focus'], 2: ['Warm-up', 'Main focus'], 3: ['Warm-up', 'Main focus', 'Review'], 4: ['Warm-up', 'Main focus', 'Apply', 'Review'], 5: ['Warm-up', 'Main focus', 'Supporting drill', 'Transfer', 'Review'] })[selected.length] || selected.map(() => 'Focus');
  const tasks = selected.map((drill, index) => ({
    text: `${blockLabels[index]} · ${drill.name} · ${minutes[index]} min`,
    done: false, drillId: drill.id, minutes: minutes[index]
  }));
  const id = `smart-${Date.now()}`;
  const levelLabel = isTwoByTwoPlan ? '2×2' : ({ foundations: 'Foundations', intermediate: 'Intermediate', advanced: 'Advanced' })[level];
  const session = {
    id, name: `${recipe.label} · ${duration} min`,
    description: `${levelLabel} plan. Structured warm-up, focused practice and review. The plan was built for ${puzzleInfo().label || data.puzzle}; use the success criteria inside the exercise cards.`,
    tasks, estimatedMinutes: plannedMinutes, targetMinutes: duration, trainingLevel: isTwoByTwoPlan ? '2x2' : level, focus,
    createdAt: new Date().toISOString(), smartPlan: true
  };
  data.customTrainingSessions.push(session);
  data.activeCustomSessionId = id;
  save(); render(); toast(`${duration}-minute ${levelLabel.toLowerCase()} plan created.`);
}
function customSessionsView() {
  const sessions = data.customTrainingSessions || [];
  const active = sessions.find(x => x.id === data.activeCustomSessionId && !x.completedAt);
  const activePanel = active ? `<section class="panel custom-active">
    <div class="section-head"><div><div class="mini-label">Session in progress</div><h2>${safe(active.name)}</h2></div><span class="badge accent">${active.tasks.filter(t => t.done).length}/${active.tasks.length}</span></div>
    <div class="custom-task-list">${active.tasks.map((task, i) => `<label class="check-row"><input type="checkbox" data-custom-task="${safe(active.id)}" data-task-index="${i}" ${task.done ? 'checked' : ''}> <span>${safe(task.text)}</span></label>`).join('')}</div>
    <div class="toolbar"><button class="button primary" data-action="custom-session-complete" data-id="${safe(active.id)}">Finish session</button><button class="button ghost" data-action="custom-session-edit" data-id="${safe(active.id)}">Edit</button></div>
  </section>` : '';
  const cards = sessions.filter(x => !x.completedAt).map(x => `<article class="card custom-session-card">
    <div class="section-head"><h3>${safe(x.name)}</h3><span class="badge">${x.tasks.length} tasks</span></div>
    <p class="mini-label">${x.tasks.filter(t => t.done).length} of ${x.tasks.length} completed</p>
    <div class="toolbar"><button class="button primary" data-action="custom-session-start" data-id="${safe(x.id)}">${x.id === data.activeCustomSessionId ? 'Continue' : 'Start'}</button><button class="button ghost" data-action="custom-session-edit" data-id="${safe(x.id)}">Edit</button><button class="button danger" data-action="custom-session-delete" data-id="${safe(x.id)}">Delete</button></div>
  </article>`).join('');
  const completed = sessions.filter(x => x.completedAt).slice(-4).reverse();
  return `<section class="panel"><div class="section-head"><div><div class="mini-label">Your training</div><h2>My sessions</h2></div><button class="button primary" data-action="custom-session-new">+ New session</button></div>
    ${activePanel}<div class="custom-session-grid">${cards || '<div class="empty">No custom sessions yet. Create your first session to get started.</div>'}</div>
    ${completed.length ? `<div class="section"><div class="mini-label">Recent sessions</div><div class="history-list">${completed.map(x => `<div class="history-row"><div><strong>${safe(x.name)}</strong><small>${Number.isFinite(Date.parse(x.completedAt || '')) ? new Date(x.completedAt).toLocaleDateString() : 'Date unavailable'}</small></div><span class="badge ${x.completed === false ? '' : 'green'}">${x.completed === false ? 'Saved early' : 'Completed'}</span></div>`).join('')}</div></div>` : ''}
  </section>`;
}
function customSessionForm(id = '') {
  const item = (data.customTrainingSessions || []).find(x => x.id === id);
  const tasks = item ? item.tasks.map(t => t.text).join('\n') : (currentEventIs2x2() ? '2×2 first layer\nOrtega OLL recognition\nPBL recognition and execution' : 'Cross planning\nSlow F2L\nOLL recognition\nPLL execution');
  modal(item ? 'Edit session' : 'Create a session', `<div class="field"><label for="customSessionName">Session name</label><input id="customSessionName" maxlength="48" placeholder="e.g. Sub-20 training" value="${safe(item?.name || '')}"></div>
    <div class="field"><label for="customSessionDescription">Description (optional)</label><input id="customSessionDescription" maxlength="140" placeholder="What do you want to focus on?" value="${safe(item?.description || '')}"></div>
    <div class="field"><label for="customSessionTasks">Exercises — one per line</label><textarea id="customSessionTasks" rows="6" placeholder="Cross planning\nSlow F2L\nOLL recognition">${safe(tasks)}</textarea><p class="sub">Each line becomes a separate checklist item. You can start from a template:</p><div class="session-template-row"><button class="button small" data-action="session-template" data-template="balanced">Balanced CFOP</button><button class="button small" data-action="session-template" data-template="cross">Cross & F2L</button><button class="button small" data-action="session-template" data-template="last-layer">Last layer</button><button class="button small" data-action="session-template" data-template="2x2">2×2</button></div></div>`,
    `<button class="button ghost" data-action="close">Cancel</button><button class="button primary" data-action="custom-session-save" data-id="${safe(id)}">Save session</button>`);
}
// PRACTICE SESSION TEMPLATES — quick starting points for custom plans.
const SESSION_TEMPLATES = {
  balanced: { name: 'Balanced CFOP', tasks: ['Cross planning × 5', 'Slow F2L × 5', 'OLL recognition × 10', 'PLL recognition × 10', 'Review one solve'] },
  cross: { name: 'Cross & F2L focus', tasks: ['Cross planning × 5', 'Cross on the bottom × 5', 'Cross to first pair × 5', 'Slow F2L × 5', 'F2L lookahead × 3'] },
  'last-layer': { name: 'Last layer practice', tasks: ['2-Look OLL review', 'OLL recognition × 10', 'PLL recognition × 10', 'PLL finger tricks × 5', 'Review slow cases'] },
  '2x2': { name: '2×2 practice', tasks: ['2×2 first layer × 5', '2×2 OLL recognition × 10', '2×2 PBL execution × 5', 'Review three solves'] }
};
function applySessionTemplate(templateId) {
  const template = SESSION_TEMPLATES[templateId];
  if (!template) return;
  $('#customSessionTasks').value = template.tasks.join('\n');
  if (!$('#customSessionName').value.trim()) $('#customSessionName').value = template.name;
  toast(`${template.name} template added.`);
}

function saveCustomSession(id = '') {
  const name = $('#customSessionName').value.trim();
  const description = $('#customSessionDescription').value.trim();
  const taskNames = $('#customSessionTasks').value.split(/[\r\n]+/).map(x => x.trim()).filter(Boolean).slice(0, 30);
  if (!name) return toast('Give your session a name first.');
  if (!taskNames.length) return toast('Add at least one exercise.');
  const existing = (data.customTrainingSessions || []).find(x => x.id === id);
  if (existing) {
    const old = new Map(existing.tasks.map(t => [t.text, t.done]));
    existing.name = name; existing.description = description;
    existing.tasks = taskNames.map(text => ({ text, done: old.get(text) || false }));
  } else {
    const created = { id: `session-${Date.now()}`, name, description, tasks: taskNames.map(text => ({ text, done: false })), createdAt: new Date().toISOString() };
    data.customTrainingSessions.push(created);
  }
  save(); closeModal(); showTab('Practice'); toast('Session saved.');
}
function startCustomSession(id) {
  const item = data.customTrainingSessions.find(x => x.id === id && !x.completedAt);
  if (!item) return;
  data.activeCustomSessionId = id; save(); showTab('Practice');
}
function completeCustomSession(id) {
  const item = data.customTrainingSessions.find(x => x.id === id);
  if (!item) return;
  const doneCount = item.tasks.filter(task => task.done).length;
  if (!doneCount) return toast('Complete at least one task before finishing this session.');
  const estimatedMinutes = Number(item.estimatedMinutes) || 0;
  const loggedMinutes = estimatedMinutes ? Math.round(estimatedMinutes * doneCount / item.tasks.length) : 0;
  item.completed = doneCount === item.tasks.length;
  item.completedAt = new Date().toISOString();
  data.exerciseSessions.push({ name: item.name, step: 'Custom', minutes: loggedMinutes, completed: item.completed, checkedTasks: doneCount, totalTasks: item.tasks.length, date: item.completedAt });
  data.activeCustomSessionId = null; save(); render(); toast(doneCount === item.tasks.length ? 'Custom session completed!' : `Session saved: ${doneCount}/${item.tasks.length} tasks finished.`);
}
function deleteCustomSession(id) {
  if (!confirm('Delete this custom session?')) return;
  data.customTrainingSessions = data.customTrainingSessions.filter(x => x.id !== id);
  if (data.activeCustomSessionId === id) data.activeCustomSessionId = null;
  save(); render(); toast('Session deleted.');
}

function clock(sec) { return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`; }
function focusToggle() {
  if (focusTimer) { clearInterval(focusTimer); focusTimer = null; $('#focusStatus').textContent = 'Paused'; $('[data-action="focus-toggle"]').textContent = 'Resume'; return; }
  focusStarted = true; focusEnd = Date.now() + focusLeft * 1000;
  focusTimer = setInterval(() => { focusLeft = Math.max(0, Math.ceil((focusEnd - Date.now()) / 1000)); if ($('#focusClock')) $('#focusClock').textContent = clock(focusLeft); if (!focusLeft) finishFocus(true); }, 250);
  $('#focusStatus').textContent = 'Session in progress'; $('[data-action="focus-toggle"]').textContent = 'Pause';
}
function finishFocus(completed = false) {
  if (!focusStarted) return toast('Start a session first.');
  const elapsedSeconds = Math.max(0, focusMinutes * 60 - focusLeft);
  if (!completed && elapsedSeconds < 10) return toast('Run the focus timer for at least 10 seconds before saving.');
  clearInterval(focusTimer); focusTimer = null;
  const minutes = Math.round(elapsedSeconds / 60);
  data.exerciseSessions.push({ name: `${focusStep} focus session`, step: focusStep, minutes, completed, date: new Date().toISOString() });
  save(); focusStarted = false; focusLeft = focusMinutes * 60; if (tab === 'Practice') render();
  toast(completed ? 'Session complete!' : 'Session saved.');
}
function resetFocus() { clearInterval(focusTimer); focusTimer = null; focusStarted = false; focusLeft = focusMinutes * 60; render(); }
function openDrill(id) {
  const d = DRILLS.find(x => x.id === id); if (!d) return;
  activeTrainingScramble = d.scrambleType === '2gen' ? generate2GenScramble('ru') : '';
  const tasks = d.tasks.map((task, i) => `<label class="check-row drill-check-row"><input type="checkbox" class="drill-task-checkbox" data-drill-task="${i}"> <span>${safe(task)}</span></label>`).join('');
  const specialTools = d.scrambleType === '2gen' ? `<div class="training-scramble-box"><div class="mini-label">2-gen practice scramble · R/U</div><code id="trainingScrambleText">${safe(activeTrainingScramble)}</code><div class="toolbar"><button class="button small" data-action="training-scramble" data-kind="ru">New R/U scramble</button><button class="button small" data-action="training-scramble" data-kind="lu">New L/U scramble</button></div></div>` : '';
  const metronomeTool = d.id === 'metronome' ? metronomeView(true) : '';
  const extraAction = d.id === 'timed-averages' ? '<p class="sub">When you are ready, open the timer to record the warm-up and 12-solve block.</p><a class="button small" href="index.html">Open timer</a>' : '';
  const detailLines = [
    d.goal && d.goal !== d.description ? `Goal: ${d.goal}` : '',
    d.bestFor ? `Best for: ${d.bestFor}` : '',
    d.success ? `Success: ${d.success}` : ''
  ].filter(Boolean);
  const detailButton = detailLines.length
    ? `<details class="drill-info-fold"><summary>More about this drill</summary><div>${detailLines.map(line => `<p>${safe(line)}</p>`).join('')}</div></details>`
    : '';
  const note = d.note ? `<div class="drill-note">${safe(d.note)}</div>` : '';
  const description = d.description ? `<p class="sub drill-modal-description">${safe(d.description)}</p>` : '';
  modal(d.name, `${description}<div class="drill-modal-meta"><div class="exercise-card-meta"><span class="exercise-step">${safe(d.step)}</span><span class="exercise-level">${safe(d.difficulty)}</span><span class="exercise-task-count">${d.minutes} min</span></div></div>${detailButton}${note}${specialTools}${metronomeTool}${extraAction}
    <div class="drill-progress-wrap"><div class="drill-progress-heading"><h3>Steps</h3><span id="drillTaskProgress">0 / ${d.tasks.length}</span></div><div class="drill-progress-track"><span id="drillTaskProgressBar" style="width:0%"></span></div></div><div class="section drill-task-list">${tasks}</div>`,
    `<button class="button ghost" data-action="close">Close</button><button class="button primary" data-action="complete-drill" data-id="${safe(id)}" disabled>Save progress</button>`);
  updateDrillProgress();
}
function updateDrillProgress() {
  const boxes = $$('.drill-task-checkbox');
  if (!boxes.length) return;
  const complete = boxes.filter(box => box.checked).length;
  const label = $('#drillTaskProgress');
  const bar = $('#drillTaskProgressBar');
  if (label) label.textContent = `${complete} / ${boxes.length}`;
  if (bar) bar.style.width = `${complete / boxes.length * 100}%`;
  const saveButton = $('[data-action="complete-drill"]');
  if (saveButton) { saveButton.disabled = complete === 0; saveButton.textContent = complete === boxes.length ? 'Complete exercise' : 'Save progress'; }
}
function completeDrill(id) {
  const d = DRILLS.find(x => x.id === id); if (!d) return;
  const checkedTasks = $$('.drill-task-checkbox').filter(box => box.checked).length;
  const totalTasks = d.tasks.length;
  if (!checkedTasks) return toast('Check at least one step before saving progress.');
  const completedAt = new Date().toISOString();
  data.exerciseSessions.push({
    name: d.name, step: d.step, drillId: d.id, methodGroup: d.methodGroup,
    minutes: Math.max(0, Math.round(d.minutes * checkedTasks / totalTasks)), completed: checkedTasks === totalTasks,
    checkedTasks, totalTasks, date: completedAt
  });
  const previous = data.trainingDrillStats[d.id] || { completions: 0, checkedTasks: 0, totalTasks: 0 };
  data.trainingDrillStats[d.id] = {
    completions: previous.completions + 1,
    checkedTasks: previous.checkedTasks + checkedTasks,
    totalTasks: previous.totalTasks + totalTasks,
    lastCompleted: completedAt
  };
  save(); closeModal(); showTab('Practice');
  toast(checkedTasks === totalTasks ? `Completed ${d.name}. Progress saved.` : `Saved ${checkedTasks}/${totalTasks} steps for ${d.name}.`);
}

// 2-gen subsets use only R/U or L/U turns; same-face consecutive moves are avoided.
function generate2GenScramble(kind = 'ru', length = 20) {
  const faces = kind === 'lu' ? ['L', 'U'] : ['R', 'U'];
  const suffixes = ['', "'", '2'];
  const moves = [];
  let previous = '';
  while (moves.length < length) {
    const face = faces[Math.floor(Math.random() * faces.length)];
    if (face === previous) continue;
    moves.push(face + suffixes[Math.floor(Math.random() * suffixes.length)]);
    previous = face;
  }
  return moves.join(' ');
}
function refreshTrainingScramble(kind) {
  activeTrainingScramble = generate2GenScramble(kind);
  const output = $('#trainingScrambleText');
  if (output) output.textContent = activeTrainingScramble;
}
function metronomeTone(accent = false) {
  if (!metronomeContext) return;
  const oscillator = metronomeContext.createOscillator();
  const gain = metronomeContext.createGain();
  oscillator.type = 'sine'; oscillator.frequency.value = accent ? 1150 : 850;
  gain.gain.setValueAtTime(0.0001, metronomeContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.045, metronomeContext.currentTime + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, metronomeContext.currentTime + 0.055);
  oscillator.connect(gain); gain.connect(metronomeContext.destination);
  oscillator.start(); oscillator.stop(metronomeContext.currentTime + 0.06);
}
async function startMetronome() {
  if (metronomeTimer || metronomeStarting) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return toast('Audio metronome is not supported in this browser.');
  const startToken = ++metronomeStartToken;
  metronomeStarting = true;
  updateMetronomeControls();
  try {
    metronomeContext = metronomeContext || new AudioContextClass();
    await metronomeContext.resume();
    // A route change or explicit stop may happen while AudioContext.resume() is pending.
    if (startToken !== metronomeStartToken || PAGE_NAME !== 'Practice') return;
    metronomeTone(true);
    let beat = 1;
    metronomeTimer = setInterval(() => { metronomeTone(beat % 4 === 0); beat++; }, 60000 / metronomeBpm);
    updateMetronomeControls();
  } catch {
    if (startToken === metronomeStartToken) toast('Could not start audio. Check that this site is allowed to play sound.');
  } finally {
    if (startToken === metronomeStartToken) {
      metronomeStarting = false;
      updateMetronomeControls();
    }
  }
}
function stopMetronome() {
  metronomeStartToken++;
  metronomeStarting = false;
  if (metronomeTimer) clearInterval(metronomeTimer);
  metronomeTimer = null; updateMetronomeControls();
}
function updateMetronomeControls() {
  $$('[data-action="metronome-toggle"]').forEach(button => { button.textContent = (metronomeTimer || metronomeStarting) ? 'Stop metronome' : 'Start metronome'; });
  $$('[id$="metronomeBpmValue"]').forEach(value => { value.textContent = `${metronomeBpm} BPM`; });
  $$('[id$="metronomeBpm"]').forEach(input => { if (Number(input.value) !== metronomeBpm) input.value = metronomeBpm; });
}
function setMetronomeBpm(value) {
  metronomeBpm = Math.max(40, Math.min(180, Number(value) || 80));
  updateMetronomeControls();
  if (metronomeTimer) { stopMetronome(); startMetronome(); }
}
function tapMetronomeTempo() {
  const now = Date.now();
  trainingTapTimes = [...trainingTapTimes.filter(time => now - time <= 4000), now].slice(-5);
  const hints = $$('[id$="metronomeHint"]');
  hints.forEach(hint => { hint.hidden = false; });
  if (trainingTapTimes.length >= 3) {
    const intervals = trainingTapTimes.slice(1).map((time, index) => time - trainingTapTimes[index])
      .filter(interval => interval >= 250 && interval <= 3000)
      .sort((a, b) => a - b);
    if (intervals.length < 2) {
      trainingTapTimes = [now];
      hints.forEach(hint => { hint.textContent = 'Tap at a steady pace a few more times.'; });
      return;
    }
    const middle = Math.floor(intervals.length / 2);
    const medianInterval = intervals.length % 2 ? intervals[middle] : (intervals[middle - 1] + intervals[middle]) / 2;
    const detectedBpm = Math.round((60000 / medianInterval) / 2) * 2;
    setMetronomeBpm(detectedBpm);
    hints.forEach(hint => { hint.textContent = `Tempo set to ${metronomeBpm} BPM.`; });
  } else {
    hints.forEach(hint => { hint.textContent = 'Tap at least two more times at a steady beat.'; });
  }
}
window.addEventListener('cubely:pagechange', event => {
  if (event.detail?.name !== 'Practice') stopMetronome();
});
window.addEventListener('pagehide', stopMetronome);

;
/* 05-algorithms */
// PAGE: ALGORITHMS — algorithm library, case filtering, favourites and flat case diagrams.
'use strict';

// ALGORITHMS — algorithm database, case lists and flat case diagrams.
// ----- Algorithm data and library -------------------------------------------
// The J Perm 3x3 OLL/PLL lists stay bundled. Extra sets are imported from the
// MIT-licensed Cube Trainer 2.0 data file and then cached in localStorage.
const EXPANDED_ALG_COMMIT = '8127297'; // Verified signed v2.0.0 release commit.
const EXPANDED_ALG_URL = `https://raw.githubusercontent.com/cellonty/cube-trainer/${EXPANDED_ALG_COMMIT}/lib/data/alg_data.dart`;
const EXPANDED_ALG_CACHE = `cubelysource.expanded-algorithms.cube-trainer-${EXPANDED_ALG_COMMIT}`;
const EXPANDED_SET_COUNTS = {
  'F2L': 41,
  '2-Look OLL': 10,
  '2-Look PLL': 6,
  'COLL': 40,
  'ELL': 25,
  'CMLL': 42,
  'LSE': 15,
  'Ortega OLL': 7,
  'Ortega PBL': 6,
  'CLL': 40,
  'EG-1': 40,
  'EG-2': 40
};

function algorithmSets() {
  return ['PLL', 'OLL', 'F2L', '2-Look CFOP', 'CFOP', 'Roux', 'Ortega', 'COLL / ELL', 'CLL / EG'];
}

function validCase(x) {
  return Boolean(x && x.id && x.title && Array.isArray(x.algs) && x.algs.length &&
    (x.sourceSet || ['f2l', 'oll', 'pll', 'coll', 'ell', 'cmll', 'lseEo', 'lseEp', 'ortegaOll', 'pbl', 'cll', 'eg1', 'eg2'].includes(x.goal) ||
    x.id.startsWith('2LOLL') || x.id.startsWith('2LPLL')));
}
function caseGroup(x) {
  if (x.group) return x.group;
  return ({ f2l: 'F2L', oll: 'OLL', pll: 'PLL', coll: 'COLL', ell: 'ELL', cmll: 'CMLL', lseEo: 'LSE', lseEp: 'LSE', ortegaOll: 'Ortega OLL', pbl: 'PBL', cll: 'CLL', eg1: 'EG-1', eg2: 'EG-2', custom: 'Custom' })[x.goal] || x.setTitle || x.goal;
}
function casesFor(set) {
  const isImported = x => Boolean(x.sourceSet);
  const filters = {
    'PLL': x => x.goal === 'pll' && !isImported(x),
    'OLL': x => x.goal === 'oll' && !isImported(x),
    'F2L': x => x.sourceSet === 'F2L',
    '2-Look CFOP': x => ['2-Look OLL', '2-Look PLL'].includes(x.sourceSet) || x.id.startsWith('2LOLL') || x.id.startsWith('2LPLL'),
    CFOP: x => ['f2l', 'oll', 'pll'].includes(x.goal) && (!isImported(x) || x.sourceSet === 'F2L'),
    Roux: x => ['CMLL', 'LSE'].includes(x.sourceSet) || ['cmll', 'lseEo', 'lseEp'].includes(x.goal),
    Ortega: x => ['Ortega OLL', 'Ortega PBL'].includes(x.sourceSet) || ['ortegaOll', 'pbl'].includes(x.goal),
    'COLL / ELL': x => ['COLL', 'ELL'].includes(x.sourceSet) || ['coll', 'ell'].includes(x.goal),
    'CLL / EG': x => ['CLL', 'EG-1', 'EG-2'].includes(x.sourceSet) || ['cll', 'eg1', 'eg2'].includes(x.goal)
  };
  const builtIn = algCases.filter(validCase).filter(filters[set] || (() => false));
  const custom = data.customAlgs.filter(x => x.set === set).map(x => ({ ...x, group: 'Custom', algs: [x.alg], goal: 'custom' }));
  return [...builtIn, ...custom];
}
function countAlgorithms(cases) {
  return cases.reduce((total, item) => total + (Array.isArray(item.algs) ? item.algs.length : 0), 0);
}
function setAlgorithmDatabase(cases, source, cached = false) {
  algCases = cases;
  algAlgorithmCount = countAlgorithms(cases);
  algLoadSource = source;
  algIsCached = cached;
  algLoading = false;
  algFailed = false;
}

// Read a Dart/JSON-style quoted string field without treating move notation as code.
function dartStringField(block, field) {
  const match = block.match(new RegExp('(?:^|[,(\\s])' + field + ':\\s*"((?:\\\\.|[^"\\\\])*)"'));
  if (!match) return '';
  try { return JSON.parse('"' + match[1] + '"'); } catch { return match[1]; }
}
function extractBalanced(source, openAt, openChar, closeChar) {
  if (source[openAt] !== openChar) return '';
  let depth = 0, quote = '', escaped = false;
  for (let i = openAt; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === quote) quote = '';
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === openChar) depth++;
    else if (ch === closeChar && --depth === 0) return source.slice(openAt, i + 1);
  }
  return '';
}
function dartStringList(caseBlock) {
  const marker = caseBlock.indexOf('algs:');
  if (marker < 0) return [];
  const openAt = caseBlock.indexOf('[', marker);
  const listBlock = extractBalanced(caseBlock, openAt, '[', ']');
  if (!listBlock) return [];
  const matches = listBlock.match(/"(?:\\.|[^"\\])*"/g) || [];
  return matches.map(value => {
    try { return JSON.parse(value); } catch { return value.slice(1, -1); }
  }).filter(Boolean);
}
function parseCubeTrainerDatabase(source) {
  const parsed = [];
  const setPattern = /AlgSet\s*\(/g;
  let setMatch;
  while ((setMatch = setPattern.exec(source))) {
    const openAt = setMatch.index + setMatch[0].lastIndexOf('(');
    const setBlock = extractBalanced(source, openAt, '(', ')');
    if (!setBlock) throw new Error('The expanded data file has an incomplete set.');
    const setId = dartStringField(setBlock, 'id');
    const setTitle = dartStringField(setBlock, 'title');
    const sourceName = dartStringField(setBlock, 'source');
    const puzzleMatch = setBlock.match(/puzzle:\s*Puzzle\.(\w+)/);
    if (!setId || !setTitle || !puzzleMatch) throw new Error('The expanded data file has an unrecognised set header.');
    const casesMarker = setBlock.indexOf('cases:');
    const casesOpen = setBlock.indexOf('[', casesMarker);
    const casesBlock = extractBalanced(setBlock, casesOpen, '[', ']');
    if (!casesBlock) throw new Error('The expanded data file has a missing case list.');
    const casePattern = /AlgCase\s*\(/g;
    let caseMatch, caseIndex = 0;
    while ((caseMatch = casePattern.exec(casesBlock))) {
      const caseOpen = caseMatch.index + caseMatch[0].lastIndexOf('(');
      const caseBlock = extractBalanced(casesBlock, caseOpen, '(', ')');
      if (!caseBlock) throw new Error('The expanded data file has an incomplete case.');
      const title = dartStringField(caseBlock, 'title');
      const caseId = dartStringField(caseBlock, 'id') || title || `Case ${caseIndex + 1}`;
      const goalMatch = caseBlock.match(/goal:\s*CaseGoal\.(\w+)/);
      const algs = dartStringList(caseBlock);
      if (title && goalMatch && algs.length) {
        const slug = caseId.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        parsed.push({
          id: `ct2-${setId}-${slug || caseIndex + 1}`,
          title,
          group: dartStringField(caseBlock, 'group'),
          goal: goalMatch[1],
          algs,
          setup: dartStringField(caseBlock, 'setup'),
          puzzle: puzzleMatch[1],
          sourceSet: setTitle,
          sourceName
        });
      }
      caseIndex++;
      casePattern.lastIndex = caseOpen + caseBlock.length;
    }
    setPattern.lastIndex = openAt + setBlock.length;
  }

  // Keep J Perm's existing OLL/PLL lists as CubelySource's main CFOP references.
  const extras = parsed.filter(x => !['OLL', 'PLL'].includes(x.sourceSet));
  const counts = {};
  for (const item of extras) counts[item.sourceSet] = (counts[item.sourceSet] || 0) + 1;
  for (const [name, expected] of Object.entries(EXPANDED_SET_COUNTS)) {
    if (counts[name] !== expected) throw new Error(`${name} cases failed validation (${counts[name] || 0}/${expected}).`);
  }
  if (extras.length !== 312 || extras.some(x => !validCase(x))) {
    throw new Error(`Expanded library validation failed (${extras.length}/312 cases).`);
  }
  return extras;
}
function isValidExpandedCache(items) {
  if (!Array.isArray(items) || items.length !== 312 || items.some(x => !validCase(x) || !x.sourceSet || !x.puzzle)) return false;
  const counts = {};
  for (const item of items) counts[item.sourceSet] = (counts[item.sourceSet] || 0) + 1;
  return Object.entries(EXPANDED_SET_COUNTS).every(([name, count]) => counts[name] === count);
}
function loadAlgorithms() {
  if (algLoading) return;
  const bundled = window.CUBECOACH_JPERM_ALGS;
  const ollCount = Array.isArray(bundled) ? bundled.filter(x => x.goal === 'oll').length : 0;
  const pllCount = Array.isArray(bundled) ? bundled.filter(x => x.goal === 'pll').length : 0;
  const valid = Array.isArray(bundled) && ollCount === 57 && pllCount === 21 &&
    bundled.length === 78 && bundled.every(x => x.id && x.title && x.group && Array.isArray(x.algs) && x.algs.length);
  if (!valid) {
    algFailed = true;
    algLoading = false;
    algCases = [];
    algAlgorithmCount = 0;
    refreshIf('Practice', 'Algorithms');
    console.error('CubelySource: bundled J Perm data failed validation.');
    return;
  }
  let expanded = [];
  try {
    const cached = JSON.parse(localStorage.getItem(EXPANDED_ALG_CACHE) || 'null');
    if (isValidExpandedCache(cached)) expanded = cached;
  } catch (error) {
    console.warn('CubelySource: could not read the expanded algorithm cache.', error);
  }
  algExtendedLoaded = expanded.length > 0;
  setAlgorithmDatabase([...bundled, ...expanded], algExtendedLoaded ? 'J Perm + Cube Trainer 2.0 (saved locally)' : 'J Perm (3×3 OLL + PLL)', true);
  refreshIf('Practice', 'Algorithms');
}
async function importExpandedAlgorithms() {
  if (algExtendedLoading) return;
  algExtendedLoading = true;
  algExtendedError = '';
  render();
  try {
    const response = await fetch(EXPANDED_ALG_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error(`The algorithm source returned ${response.status}.`);
    const source = await response.text();
    const expanded = parseCubeTrainerDatabase(source);
    localStorage.setItem(EXPANDED_ALG_CACHE, JSON.stringify(expanded));
    algExtendedLoaded = true;
    setAlgorithmDatabase([...(window.CUBECOACH_JPERM_ALGS || []), ...expanded], 'J Perm + Cube Trainer 2.0 (saved locally)', true);
    algExtendedError = '';
    toast(`Expanded library imported: ${expanded.length} new cases.`);
  } catch (error) {
    algExtendedError = error?.message || 'Could not import the expanded algorithm library.';
    console.error('CubelySource expanded algorithm import failed:', error);
    toast('Could not import the expanded algorithms. Check your internet connection and try again.');
  } finally {
    algExtendedLoading = false;
    render();
  }
}

function refreshIf(...tabs) { if (tabs.includes(tab)) render(); }
function statusOf(id) { return data.algorithmStatus[id] || 'New'; }
function algorithmList() {
  let list = casesFor(algSet);
  if (algFilter !== 'All cases') list = list.filter(x => caseGroup(x) === algFilter);
  const q = algSearch.toLowerCase().trim();
  if (q) list = list.filter(x => `${x.id} ${x.title} ${x.group || ''} ${x.algs.join(' ')}`.toLowerCase().includes(q));
  return list;
}

// ----- Case state projection for flat 2D diagrams ---------------------------
const FACE_COLORS = { U: '#f4f2e8', D: '#f3d62e', F: '#27a66b', B: '#2876c7', R: '#d94a42', L: '#ef8b32' };
function vecCross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function vecDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function rotateVec(v, axis, quarter) {
  const dot = vecDot(axis, v), cross = vecCross(axis, v);
  if (Math.abs(quarter) === 2) return v.map((n, i) => 2 * axis[i] * dot - n);
  const sign = quarter > 0 ? 1 : -1;
  return v.map((n, i) => axis[i] * dot + sign * cross[i]);
}
function inverseAlg(alg) {
  return alg.trim().split(/\s+/).filter(Boolean).reverse().map(m => m.endsWith('2') ? m : m.endsWith("'") ? m.slice(0, -1) : m + "'").join(' ');
}
// Shows the case that `alg` solves. With steps > 0 it also plays the first `steps` moves of `alg`.
function cubeCaseFaces(alg, steps = 0) {
  const stickers = [];
  const defs = {
    U: (r, c) => [[c - 1, 1, r - 1], [0, 1, 0]], D: (r, c) => [[1 - c, -1, 1 - r], [0, -1, 0]],
    F: (r, c) => [[c - 1, 1 - r, 1], [0, 0, 1]], B: (r, c) => [[1 - c, 1 - r, -1], [0, 0, -1]],
    R: (r, c) => [[1, 1 - r, 1 - c], [1, 0, 0]], L: (r, c) => [[-1, 1 - r, c - 1], [-1, 0, 0]]
  };
  for (const face of Object.keys(defs)) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const [pos, normal] = defs[face](r, c); stickers.push({ pos, normal, color: FACE_COLORS[face] }); }
  const forward = alg.trim().split(/\s+/).filter(Boolean).slice(0, steps);
  const moves = [...inverseAlg(alg).split(/\s+/).filter(Boolean), ...forward];
  for (const token of moves) {
    const m = token.match(/^([URFDLBMESxyzurfdlb])([w]?)(2|')?$/); if (!m) return null;
    const letter = m[1], wide = m[2] === 'w' || letter === letter.toLowerCase(), suffix = m[3] || '';
    const upper = letter.toUpperCase(); let axis, layerMode, quarter;
    if ('URFDLB'.includes(upper)) { axis = ({ U: [0, 1, 0], D: [0, -1, 0], R: [1, 0, 0], L: [-1, 0, 0], F: [0, 0, 1], B: [0, 0, -1] })[upper]; layerMode = wide ? 'wide' : 'outer'; quarter = suffix === '2' ? 2 : suffix === "'" ? 1 : -1; }
    else if (upper === 'M') { axis = [1, 0, 0]; layerMode = 'middle'; quarter = suffix === '2' ? 2 : suffix === "'" ? -1 : 1; }
    else if (upper === 'E') { axis = [0, 1, 0]; layerMode = 'middle'; quarter = suffix === '2' ? 2 : suffix === "'" ? -1 : 1; }
    else if (upper === 'S') { axis = [0, 0, 1]; layerMode = 'middle'; quarter = suffix === '2' ? 2 : suffix === "'" ? 1 : -1; }
    else { axis = ({ X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] })[upper]; layerMode = 'all'; quarter = suffix === '2' ? 2 : suffix === "'" ? 1 : -1; }
    const next = [];
    for (const st of stickers) {
      const depth = vecDot(st.pos, axis);
      const isCentre = st.pos.filter(v => v === 0).length === 2;
      const selected = !(layerMode === 'middle' && isCentre) && (layerMode === 'all' || (layerMode === 'outer' && depth === 1) || (layerMode === 'wide' && depth >= 0) || (layerMode === 'middle' && depth === 0));
      next.push(selected ? { ...st, pos: rotateVec(st.pos, axis, quarter), normal: rotateVec(st.normal, axis, quarter) } : st);
    }
    for (let i = 0; i < stickers.length; i++) stickers[i] = next[i];
  }
  const faces = { U: [], D: [], F: [], B: [], R: [], L: [] };
  for (const st of stickers) {
    const n = st.normal, p = st.pos; let face, r, c;
    if (n[1] === 1) { face = 'U'; r = p[2] + 1; c = p[0] + 1; } else if (n[1] === -1) { face = 'D'; r = 1 - p[2]; c = 1 - p[0]; }
    else if (n[2] === 1) { face = 'F'; r = 1 - p[1]; c = p[0] + 1; } else if (n[2] === -1) { face = 'B'; r = 1 - p[1]; c = 1 - p[0]; }
    else if (n[0] === 1) { face = 'R'; r = 1 - p[1]; c = 1 - p[2]; } else { face = 'L'; r = 1 - p[1]; c = p[2] + 1; }
    faces[face][r * 3 + c] = st.color;
  }
  return faces;
}
// Flat 2D case diagram: keep recognition visual without a rotatable 3D cube.
function caseDiagramMarkup(x) {
  const faces = cubeCaseFaces(x.algs[0]);
  if (!faces) return `<div class="case-unavailable">Case diagram unavailable for this notation.</div>`;
  const is2x2 = x.puzzle === 'cube2';
  const indices = is2x2 ? [0, 2, 6, 8] : Array.from({ length: 9 }, (_, i) => i);
  const face = name => indices.map(i => `<i style="background:${faces[name][i] || '#555'}"></i>`).join('');
  const gridClass = is2x2 ? 'case-face-grid two' : 'case-face-grid';
  return `<div class="case-diagram ${is2x2 ? 'case-diagram-2x2' : ''}" role="img" aria-label="${safe(x.title)} ${is2x2 ? '2x2' : '3x3'} flat case diagram"><div class="case-diagram-face"><span>Top</span><div class="${gridClass}">${face('U')}</div></div><div class="case-diagram-face"><span>Front</span><div class="${gridClass}">${face('F')}</div></div></div>`;
}
function algorithmCard(x) {
  const status = statusOf(x.id), fav = data.favorites.includes(x.id);
  const alternatives = x.algs.slice(1).map((alg, i) => `<div class="alg-variant"><code class="alg-code">${safe(alg)}</code><button class="button small" data-action="copy-alg" data-id="${safe(x.id)}" data-variant="${i + 1}">Copy</button></div>`).join('');
  return `<article class="alg-entry"><div class="alg-entry-head"><strong>${safe(x.title)}</strong><span class="badge ${status === 'Learned' ? 'green' : status === 'Learning' ? 'orange' : 'accent'}">${status}</span></div>
    <div class="alg-meta"><span class="badge">${safe(caseGroup(x))}</span><span class="badge puzzle-badge">${x.puzzle === 'cube2' ? '2×2' : '3×3'}</span><span class="muted tiny">${x.algs.length} version(s)</span></div>${caseDiagramMarkup(x)}<code class="alg-code">${safe(x.algs[0])}</code>
    <div class="alg-actions"><button class="button small" data-action="copy-alg" data-id="${safe(x.id)}">Copy</button><button class="button small" data-action="mark-alg" data-id="${safe(x.id)}">Mark next</button><button class="button small ghost" data-action="favorite" data-id="${safe(x.id)}">${fav ? '★ Saved' : '☆ Save'}</button></div>
    ${alternatives ? `<details class="alg-variants"><summary>Alternative algorithms (${x.algs.length - 1})</summary>${alternatives}</details>` : ''}</article>`;
}
function algorithmsView() {
  if (algOpen && isPlusAlgorithmSet(algSet) && !hasPlusAccess()) return `<section class="panel"><div class="sub-head"><div><div class="eyebrow">CubelySource Plus collection</div><h2>${safe(algSet)}</h2></div><button class="button ghost small" data-action="back-algs">← Back</button></div>${plusGateCard('Specialised algorithm collections', 'Access to specialised COLL / ELL and CLL / EG collections is included with Plus.', 'rare-algorithms')}</section>`;
  if (!algOpen) return `<section class="panel">
      <div class="section-head alg-notebook-head"><div class="alg-notebook-title"><div class="mini-label">Your algorithm notebook</div><div class="alg-notebook-title-line"><h2>Algorithms</h2><button class="info-dot" type="button" data-action="context-info" data-title="Algorithm library" data-info="Browse 2×2 and 3×3 cases, save favourites and track what you have learned." aria-label="About the algorithm library" title="About the algorithm library">i</button></div></div><span class="badge accent">${algCases.length ? `${algCases.length} cases` : 'Not imported'}</span></div>
      <div class="algorithm-import-status ${algExtendedLoaded ? 'ready' : ''}"><span class="import-status-icon">${algExtendedLoaded ? '✓' : '↗'}</span><div><strong>${algExtendedLoaded ? `${algCases.length} cases · ${algAlgorithmCount} algorithms ready` : '78 core 3×3 cases ready'}</strong><p class="tiny muted">${algExtendedLoaded ? 'Expanded methods are saved on this device and work offline.' : 'J Perm OLL + PLL are bundled. Import the extended library once to unlock 312 more cases.'}</p></div></div>
      <div class="expanded-alg-import"><div><strong>${algExtendedLoaded ? 'Expanded library installed' : 'More methods, one import'}</strong><p class="tiny muted">F2L · 2-Look CFOP · Roux · Ortega · COLL · ELL · CLL · EG-1 · EG-2</p></div><button class="button primary small" data-action="import-expanded-algs" ${algExtendedLoading ? 'disabled' : ''}>${algExtendedLoading ? 'Importing…' : algExtendedLoaded ? 'Check / update library' : 'Import 312 extra cases'}</button></div>
      ${algExtendedLoading ? `<div class="algorithm-import-status" role="status"><span class="loading-dot"></span><div><strong>Downloading and checking the expanded database…</strong><p class="tiny muted">Every set is checked against its expected case count before it is saved.</p></div></div>` : ''}
      ${algExtendedError ? `<div class="algorithm-import-error"><strong>Expanded library was not imported.</strong><p class="tiny muted">${safe(algExtendedError)}. Your existing J Perm algorithms are still available.</p><button class="button primary small" data-action="import-expanded-algs">Try again</button></div>` : ''}
      <p class="tiny muted source-credit">Data source: <a href="https://github.com/cellonty/cube-trainer" target="_blank" rel="noopener">Cube Trainer 2.0</a> · MIT</p>
      ${algFailed ? `<div class="algorithm-import-error"><strong>The bundled J Perm algorithm data could not be verified.</strong><p class="tiny muted">Check that js/00-jperm-algorithms.js is present. The rest of CubelySource still works.</p><button class="button primary small" data-action="retry-alg-import">Retry check</button></div>` : ''}
      </section>
      <div class="alg-grid">${algorithmSets().map(set => { const count = casesFor(set).length; const locked = isPlusAlgorithmSet(set) && !hasPlusAccess(); return `<button class="alg-choice ${locked ? 'plus-locked-choice' : ''}" data-action="open-set" data-set="${set}" ${!count && !locked ? 'disabled' : ''}><strong>${set}</strong><span class="sub">${locked ? 'Specialist collection · Plus' : count ? `${count} cases available` : 'Import library to unlock'}</span><span class="badge ${locked ? 'plus-badge' : ''}">${locked ? '★ PLUS' : count ? 'Open library →' : 'Locked'}</span></button>`; }).join('')}</div>`;
  if (!algCases.length) {
    return `<section class="panel"><div class="sub-head"><div><div class="eyebrow">Algorithm notebook</div><h2>${safe(algSet || 'Algorithm library')}</h2></div><button class="button ghost small" data-action="back-algs">← Back</button></div>
      ${algLoading ? '<div class="algorithm-import-status" role="status"><span class="loading-dot"></span><div><strong>Importing the algorithm library…</strong><p class="tiny muted">Your selected set will open as soon as the import is complete.</p></div></div>' : ''}
      ${algFailed ? '<div class="algorithm-import-error"><strong>J Perm data is unavailable.</strong><p class="tiny muted">Make sure the bundled algorithm data file is included in the project.</p><button class="button primary small" data-action="retry-alg-import">Retry check</button></div>' : ''}
    </section>`;
  }
  const list = algorithmList(), groups = ['All cases', ...new Set(casesFor(algSet).map(caseGroup))];
  return `<div class="sub-head"><div><div class="eyebrow">Algorithm notebook</div><h2>${safe(algSet)}</h2><p class="sub">${list.length} matching cases.</p></div><div class="toolbar"><button class="button ghost small" data-action="back-algs">← Back</button><button class="button primary small" data-action="add-alg">+ Add</button></div></div>
    <div class="toolbar"><input id="algSearch" type="search" placeholder="Search case or moves…" value="${safe(algSearch)}"><select id="algFilter">${groups.map(g => `<option ${g === algFilter ? 'selected' : ''}>${safe(g)}</option>`).join('')}</select></div>
    <div class="algorithm-list">${list.length ? list.map(algorithmCard).join('') : '<div class="empty">No matching cases found.</div>'}</div>`;
}
function algorithmsPage() {
  const subnav = `<nav class="practice-subnav section-subnav" aria-label="Practice sections"><a href="practice.html">Train</a><a href="learn.html">Learn</a><a href="algorithms.html" class="active" aria-current="page">Algorithms</a></nav>`;
  return `<div class="page-head practice-page-head section-page-head"><div class="section-heading-lockup"><span class="section-heading-mark" aria-hidden="true">≋</span><div><span class="section-heading-kicker">ALGORITHM LIBRARY</span><h1>Algorithms</h1><p class="sub">Browse cases, learn recognition and track mastery.</p></div></div></div>${subnav}${algorithmsView()}`;
}
function openSet(set) {
  if (isPlusAlgorithmSet(set) && !hasPlusAccess()) { openPlusDialog('Specialised algorithm collections'); return; }
  algSet = set; algOpen = true; algSearch = ''; algFilter = 'All cases';
  const route = `${PAGE_FILES.Algorithms}?set=${encodeURIComponent(set)}`;
  if (typeof window.CubelySourceNavigate === 'function') window.CubelySourceNavigate('Algorithms', route);
  else location.href = route;
}
function changeStatus(id) {
  const levels = ['New', 'Learning', 'Learned'], current = statusOf(id);
  data.algorithmStatus[id] = levels[(levels.indexOf(current) + 1) % levels.length]; save(); render();
}
function favorite(id) {
  data.favorites = data.favorites.includes(id) ? data.favorites.filter(x => x !== id) : [...data.favorites, id]; save(); render();
}
function nextCase() {
  if (isPlusAlgorithmSet(practiceSet) && !hasPlusAccess()) { openPlusDialog('Specialised algorithm training'); return; }
  const pool = casesFor(practiceSet), now = Date.now();
  const due = pool.filter(x => data.reviewDates[x.id] && data.reviewDates[x.id] <= now);
  const fresh = pool.filter(x => statusOf(x.id) === 'New' && !data.reviewDates[x.id]);
  const learning = pool.filter(x => statusOf(x.id) === 'Learning');
  const choices = due.length ? due : fresh.length ? fresh : learning.length ? learning : pool;
  if (!choices.length) return toast('The algorithm library is not ready yet.');
  practiceCase = choices[Math.floor(Math.random() * choices.length)]; showAnswer = false; render();
}
function rateCase(rate) {
  if (!practiceCase) return;
  const days = { Again: 0, Hard: 1, Good: 3, Easy: 7 };
  data.reviewDates[practiceCase.id] = Date.now() + days[rate] * 86400000;
  data.algorithmStatus[practiceCase.id] = ['Good', 'Easy'].includes(rate) ? 'Learned' : 'Learning';
  save(); practiceCase = null; nextCase();
}
function copyText(text) {
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => toast('Copied.')).catch(() => copyFallback(text));
  else copyFallback(text);
}
function copyFallback(text) {
  const field = document.createElement('textarea'); field.value = text; document.body.append(field); field.select();
  try { document.execCommand('copy'); toast('Copied.'); } catch { toast('Copy failed.'); }
  field.remove();
}
function addAlgorithm() {
  const sets = algorithmSets().map(s => `<option ${s === algSet ? 'selected' : ''}>${s}</option>`).join('');
  modal('Add your algorithm', `<div class="field"><label for="customSet">Method</label><select id="customSet">${sets}</select></div><div class="field"><label for="customName">Case name</label><input id="customName" placeholder="e.g. T-perm"></div><div class="field"><label for="customMoves">Moves</label><textarea id="customMoves" placeholder="R U R' U'…"></textarea></div>`,
    '<button class="button ghost" data-action="close">Cancel</button><button class="button primary" data-action="save-alg">Save algorithm</button>');
}
function saveAlgorithm() {
  const set = $('#customSet').value, title = $('#customName').value.trim(), alg = $('#customMoves').value.trim();
  if (!title || !alg) return toast('Enter a case name and moves.');
  data.customAlgs.push({ id: `custom-${Date.now()}`, title, alg, set, goal: 'custom' });
  save(); closeModal(); openSet(set); toast('Algorithm saved.');
}

;
/* 06-learning */
// PAGE: LEARN — Beginner Method and CFOP lessons, learning progress and trainer.
'use strict';

// LEARNING — lesson content, lesson progress and algorithm trainer.
// ----- Learn and Algorithm Trainer -------------------------------------------
const LEARN_TRACKS = {
  'Beginner Method': [
    ['White Cross', 'Build a cross on the white face. Match each edge side colour with its centre before inserting it.', 'Start by finding the four white edge pieces. Plan where each one belongs, then solve them one at a time while keeping the centres aligned.'],
    ['White Corners', "Place each white corner into the matching slot to finish the first layer.", "Keep the white cross on the bottom. Use U turns to bring the correct white corner directly above its home at the upper-front-right (UFR) position. Repeat the right-hand trigger R U R' U' until that corner is inserted, its white sticker faces down, and both side colours match their centres."],
    ['Second Layer', 'Insert the four middle-layer edges without disturbing the first layer.', 'Find a top-layer edge with no yellow. Turn the top until one edge colour matches the front centre. If the other colour matches the right centre, use the Right Insert. If it matches the left centre, use the mirrored Left Insert. The diagrams below show both algorithms and exactly when to choose them.'],
    ['Yellow Cross', 'Make a yellow cross on the top face.', "Look for the dot, L-shape or line. Apply the standard F R U R' U' F' sequence as needed, holding the pattern in the correct orientation."],
    ['Yellow Face', 'Turn all yellow stickers upward.', 'Use the beginner corner-orientation sequence and repeat with the correct corner position until the top face is yellow.'],
    ['Position Yellow Corners', 'Move the yellow corners to their correct locations.', 'Identify a corner that is already in the right location. Keep it in the reference position and cycle the remaining corners.'],
    ['Position Yellow Edges', 'Finish by placing the last-layer edges.', 'Recognise whether the edges need a clockwise or counter-clockwise cycle, then apply the matching beginner sequence.']
  ],
  'CFOP': [
    ['Cross', 'Solve the four cross edges, usually on the bottom.', 'Plan the cross during inspection. Aim to solve it in a small number of moves and finish with the side colours matched.'],
    ['F2L', 'Solve four corner-edge pairs to complete the first two layers.', 'Pair a corner with its matching edge, then insert the pair into its slot. Learn intuitive cases before memorising advanced solutions.'],
    ['OLL', 'Orient all last-layer pieces so the top face is one colour.', 'Start with 2-Look OLL, then learn the full 57 OLL cases. Recognition comes before execution.'],
    ['PLL', 'Permute the last-layer pieces while keeping the top face oriented.', 'Start with 2-Look PLL, then learn the full 21 PLL cases. Learn to recognise the case from the side colours.']
  ]
};
// Lesson pictures: [algorithm that solves the example, yellow-on-top view?, caption].
// The cube shown is the *case that algorithm solves*, so it is never a solved cube.
const LESSON_VISUALS = {
  'Beginner Method:White Cross': ["F R' U B' L2 D R2 U' F2", false, 'Example: the white face is mixed up. The goal is a white cross (white face shown on top for clarity).'],
  'Beginner Method:White Corners': ["R U R' U'", true, 'Example: a white corner is loose in the top layer, waiting to be inserted into its slot.'],
  'Beginner Method:Second Layer': ["U R U' R' U' F' U F", true, 'Example: a middle-layer edge is out of its slot, in the top layer.'],
  'Beginner Method:Yellow Cross': ["F R U R' U' F'", true, 'Example: the yellow face does not have a complete cross yet.'],
  'Beginner Method:Yellow Face': ["R U R' U R U2 R'", true, 'Example: the yellow cross is done, but the corners still point sideways.'],
  'Beginner Method:Position Yellow Corners': ["R' F R' B2 R F' R' B2 R2", true, 'Example: the yellow face is complete, but the corners sit in the wrong places.'],
  'Beginner Method:Position Yellow Edges': ["R U' R U R U R U' R' U' R2", true, 'Example: the corners are solved, but three edges need to cycle.'],
  'CFOP:Cross': ["F R' U B' L2 D R2 U' F2", false, 'Example: a scrambled cube — no cross yet (white face shown on top for clarity).'],
  'CFOP:F2L': ["R U R'", true, 'Example: a corner and an edge are out of their slot, not yet paired and inserted.'],
  'CFOP:OLL': ["R U R' U R U' R' U R U2 R'", true, 'Example: yellow stickers point in different directions. OLL turns them all up.'],
  'CFOP:PLL': ["R U R' U' R' F R2 U' R' U' R U R' F'", true, 'Example: the top face is yellow, but pieces are in the wrong places. PLL moves them home.']
};
function lessonVisual(name) {
  const v = LESSON_VISUALS[`${learnTrack}:${name}`]; if (!v) return '';
  const demo = { algs: [v[0] + (v[1] ? ' x2' : '')], title: name };
  return `<div class="learn-case-wrap">${caseDiagramMarkup(demo)}<p class="lesson-caption">${safe(v[2])}</p></div>`;
}
function lessonTeachingGuide() {
  const templateId = learnTrack === 'Beginner Method' && learnLesson === 'White Corners' ? 'lesson-corner-right-insert'
    : learnTrack === 'Beginner Method' && learnLesson === 'Second Layer' ? 'lesson-second-layer-inserts' : '';
  const template = templateId ? document.getElementById(templateId) : null;
  return template ? template.innerHTML : '';
}
function learnView() {
  const lessons = LEARN_TRACKS[learnTrack], done = data.learnProgress || {};
  const completed = lessons.filter(x => done[`${learnTrack}:${x[0]}`]).length;
  const lesson = learnLesson ? lessons.find(x => x[0] === learnLesson) : null;
  if (lesson) {
    const i = lessons.indexOf(lesson), isDone = done[`${learnTrack}:${lesson[0]}`];
    return `<div class="sub-head"><div><div class="eyebrow">${safe(learnTrack)}</div><h2>${safe(lesson[0])}</h2><p class="sub">Lesson ${i + 1} of ${lessons.length}</p></div><button class="button ghost small" data-action="learn-back">← Lessons</button></div>
    <section class="panel learn-lesson">${lessonVisual(lesson[0])}
    <div class="lesson-text"><h3>Goal</h3><p>${safe(lesson[1])}</p></div><div class="lesson-text"><h3>How to learn it</h3><p class="sub">${safe(lesson[2])}</p></div>${lessonTeachingGuide()}
    <div class="learn-note"><strong>Tip</strong><span>Practise slowly and focus on understanding the piece movement before trying to increase speed.</span></div>
    <div class="toolbar"><button class="button" data-action="learn-prev" ${i === 0 ? 'disabled' : ''}>Previous</button><button class="button primary" data-action="learn-done" data-lesson="${safe(lesson[0])}">${isDone ? 'Completed ✓' : 'Mark complete'}</button><button class="button" data-action="learn-next" ${i === lessons.length - 1 ? 'disabled' : ''}>Next</button></div></section>`;
  }
  return `<div class="seg" data-motion-key="learn-track"><button class="${learnTrack === 'Beginner Method' ? 'active' : ''}" data-action="learn-track" data-track="Beginner Method">Beginner Method</button><button class="${learnTrack === 'CFOP' ? 'active' : ''}" data-action="learn-track" data-track="CFOP">CFOP</button></div>
    <section class="panel"><div class="section-head"><div><div class="mini-label">Your learning path</div><h2>${safe(learnTrack)}</h2></div><span class="badge accent">${completed}/${lessons.length} · ${Math.round(completed / lessons.length * 100)}%</span></div><div class="progress"><span style="width:${completed / lessons.length * 100}%"></span></div><div class="learn-list">${lessons.map((x, i) => { const isDone = !!done[`${learnTrack}:${x[0]}`]; return `<button class="learn-row" data-action="learn-open" data-lesson="${safe(x[0])}"><span class="learn-number">${isDone ? '✓' : i + 1}</span><span><strong>${safe(x[0])}</strong><small>${safe(x[1])}</small></span><span class="learn-arrow">›</span></button>`; }).join('')}</div></section>
    <section class="panel"><div><div class="mini-label">Continue learning algorithms</div><h2>PLL & OLL library</h2></div><p class="sub">Browse case diagrams and algorithm notation, then practise recognition and recall.</p><div class="toolbar"><button class="button" data-action="open-set" data-set="PLL">Open PLL</button><button class="button" data-action="open-set" data-set="OLL">Open OLL</button><button class="button primary" data-action="practice-view" data-view="Train">Go to drills</button></div></section>`;
}
function trainerPool() {
  const pool = casesFor(trainerSet), now = Date.now();
  if (trainerFilter === 'Due now') return pool.filter(item => data.reviewDates[item.id] && data.reviewDates[item.id] <= now);
  if (trainerFilter === 'New') return pool.filter(item => statusOf(item.id) === 'New' && !data.reviewDates[item.id]);
  if (trainerFilter === 'Learning') return pool.filter(item => statusOf(item.id) === 'Learning');
  if (trainerFilter === 'Learned') return pool.filter(item => statusOf(item.id) === 'Learned');
  if (trainerFilter === 'Favourites') return pool.filter(item => data.favorites.includes(item.id));
  if (trainerFilter === 'All cases') return pool;
  const due = pool.filter(item => data.reviewDates[item.id] && data.reviewDates[item.id] <= now);
  const fresh = pool.filter(item => statusOf(item.id) === 'New' && !data.reviewDates[item.id]);
  const learning = pool.filter(item => statusOf(item.id) === 'Learning');
  const scheduled = pool.filter(item => Number.isFinite(Number(data.reviewDates[item.id])))
    .sort((a, b) => Number(data.reviewDates[a.id]) - Number(data.reviewDates[b.id]));
  return due.length ? due : fresh.length ? fresh : learning.length ? learning : scheduled.length ? scheduled.slice(0, 1) : pool;
}
function recordTrainerAttempt(item, correct, modeName) {
  if (!item) return;
  data.algorithmAttempts.push({ caseId: item.id, caseTitle: item.title, set: trainerSet, correct: !!correct, mode: modeName || trainerMode, date: new Date().toISOString() });
  data.algorithmAttempts = data.algorithmAttempts.slice(-1000);
  save();
}
function rateTrainerCase(rate) {
  if (!trainerCase) return;
  const days = { Again: 0, Hard: 1, Good: 3, Easy: 7 };
  const success = ['Hard', 'Good', 'Easy'].includes(rate);
  recordTrainerAttempt(trainerCase, success, 'Recall');
  data.reviewDates[trainerCase.id] = Date.now() + days[rate] * 86400000;
  data.algorithmStatus[trainerCase.id] = success ? 'Learned' : 'Learning';
  save(); trainerCase = null; render(); toast(`Review saved: ${rate}.`);
}
function startTrainer() {
  const pool = trainerPool();
  if (!pool.length) {
    const allCases = casesFor(trainerSet);
    if (!allCases.length) return toast('Load the algorithm collection while online once first.');
    if (trainerFilter === 'Due now') return toast('No cases are due yet. Try Smart review or All cases.');
    if (trainerFilter === 'Favourites') return toast('You have no favourites in this collection yet.');
    return toast('No cases match this filter. Try another filter.');
  }
  trainerCase = pool[Math.floor(Math.random() * pool.length)]; trainerRevealed = false; trainerChoice = '';
  const fullPool = casesFor(trainerSet);
  const options = [trainerCase, ...shuffle(fullPool.filter(x => x.id !== trainerCase.id)).slice(0, 3)];
  trainerOptions = trainerMode === 'Recognition' ? options.sort((a, b) => a.title.localeCompare(b.title)) : shuffle(options);
  render();
}
function trainerPanel() {
  if (!trainerCase) return `<div class="empty">Choose a method, case filter and training mode, then start a round.</div>`;
  const isQuiz = trainerMode === 'Quiz', isRecognition = trainerMode === 'Recognition';
  const prompt = isRecognition ? 'Which case is shown?' : isQuiz ? 'Choose the correct algorithm' : 'Try to recall the algorithm before revealing it.';
  const optionButtons = label => trainerOptions.map(x => `<button class="trainer-option ${trainerChoice === x.id ? (x.id === trainerCase.id ? 'correct' : 'wrong') : ''}" data-action="trainer-answer" data-id="${safe(x.id)}">${safe(label(x))}</button>`).join('');
  const verdict = ok => trainerChoice ? `<p class="${trainerChoice === trainerCase.id ? 'correct-text' : 'wrong-text'}">${trainerChoice === trainerCase.id ? 'Correct!' : ok}</p>` : '';
  const last30 = (data.algorithmAttempts || []).slice(-30);
  const accuracy = last30.length ? Math.round(last30.filter(x => x.correct).length / last30.length * 100) : null;
  let body;
  if (isQuiz) body = `<div class="trainer-options">${optionButtons(x => x.algs[0])}</div>${verdict('Not quite. The correct algorithm is:')}${trainerChoice ? `<code class="alg-code">${safe(trainerCase.algs[0])}</code>` : ''}`;
  else if (isRecognition) body = `<div class="trainer-options">${optionButtons(x => x.title)}</div>${verdict(`Not quite — it was ${safe(trainerCase.title)}.`)}`;
  else body = `${trainerRevealed ? `<code class="alg-code">${safe(trainerCase.algs[0])}</code><button class="button small" data-action="copy-trainer">Copy algorithm</button><div class="trainer-rating-row">${['Again', 'Hard', 'Good', 'Easy'].map(rate => `<button class="button small ${rate === 'Good' ? 'primary' : ''}" data-action="trainer-rate" data-rate="${rate}">${rate}</button>`).join('')}</div>` : '<p class="sub">Try to recall the algorithm, then reveal it and rate how well you remembered it.</p>'}<button class="button primary" data-action="trainer-reveal" ${trainerRevealed ? 'disabled' : ''}>${trainerRevealed ? 'Answer revealed' : 'Reveal algorithm'}</button>`;
  return `<div class="trainer-case"><div class="mini-label">${safe(trainerMode)} training · ${trainerFilter}</div><div class="trainer-progress-line"><span>${last30.length} recent attempts</span><strong>${accuracy == null ? 'No score yet' : accuracy + '% accuracy'}</strong></div>${caseDiagramMarkup(trainerCase)}${isRecognition ? '' : `<h3>${safe(trainerCase.title)}</h3>`}<p class="sub">${safe(caseGroup(trainerCase))} · ${safe(prompt)}</p>${body}
    <div class="toolbar"><button class="button" data-action="trainer-next">Next case</button></div></div>`;
}

;
/* 07-history */
// PAGE: HISTORY — solve history, search, penalties, splits and backup tools.
'use strict';

// HISTORY — solve history, editing and backup import/export.
// ----- History, editing and backup ------------------------------------------
let historyVisibleCount = 100;
let retryVisibleCount = 5;
let trashVisibleCount = 30;
let historyTrashOpen = false;

function historyDate(value) {
  const date = value ? new Date(value) : null;
  return date && Number.isFinite(date.getTime()) ? date.toLocaleDateString() : 'Date unavailable';
}
function historyEventLabel(solve) {
  const event = allPuzzleEvents().find(item => item.id === (solve.puzzle || '3x3'));
  return safe(solve.puzzleLabel || event?.label || solve.puzzle || 'Unknown event');
}
function historyResultText(solve) {
  const value = solveText(solve);
  return value === 'DNF' ? 'DNF' : value;
}
function solveRetryEligible(solve, index) {
  if (!solve || !String(solve.scramble || '').trim()) return false;
  const baseline = Number.isSafeInteger(solve.retryLastSolveCount) && solve.retryLastSolveCount >= 0
    ? solve.retryLastSolveCount
    : (Number.isSafeInteger(solve.sequence) && solve.sequence > 0 ? solve.sequence : index + 1);
  const currentCount = Number.isSafeInteger(data.practiceSolveCounter)
    ? data.practiceSolveCounter
    : (Number(data.solveCounter) || data.solves.length);
  return currentCount - baseline >= 100;
}

function retrySolve(index) {
  const source = data.solves[index];
  if (!source || !solveRetryEligible(source, index)) return toast('This scramble is not ready to retry yet.');
  if (!String(source.scramble || '').trim()) return toast('This solve has no saved scramble to retry.');
  const puzzle = source.puzzle || '3x3';
  if (!allPuzzleEvents().some(event => event.id === puzzle)) return toast('The original event is no longer available.');
  try {
    source.id = source.id || `solve-${Date.now()}-${index}`;
    sessionStorage.setItem('cubelysource_pending_solve_retry', JSON.stringify({
      puzzle,
      scramble: String(source.scramble).slice(0, 500),
      sourceId: source.id,
      originalTime: Number(source.time) || 0,
      originalPenalty: source.penalty || '',
      originalDate: source.date || ''
    }));
    data.puzzle = puzzle;
    save();
    if (typeof window.CubelySourceNavigate === 'function') window.CubelySourceNavigate('Timer', PAGE_FILES.Timer);
    else location.href = PAGE_FILES.Timer;
  } catch (error) {
    console.error('Could not open the old scramble for retry.', error);
    toast('Could not prepare this retry. Check that browser storage is enabled.');
  }
}

function historySolveResultsMarkup() {
  const info = puzzleInfo();
  const query = historySearch.trim().toLocaleLowerCase();
  const current = [];
  let validCount = 0;
  let dnfCount = 0;
  for (let index = data.solves.length - 1; index >= 0; index--) {
    const solve = data.solves[index];
    if ((solve.puzzle || '3x3') !== data.puzzle) continue;
    const searchable = [
      solve.scramble, solve.note, solve.date, solve.puzzleLabel, historyEventLabel(solve), solve.penalty,
      solve.time, solveText(solve)
    ].join(' ').toLocaleLowerCase();
    if (!query || searchable.includes(query)) {
      current.push(index);
      if (solve.penalty === 'DNF') dnfCount++;
      else validCount++;
    }
  }
  const visible = current.slice(0, historyVisibleCount);
  const rows = visible.map(index => {
    const solve = data.solves[index];
    const badges = [
      solve.challengeId ? '<span class="badge accent">DAILY</span>' : '',
      solve.retryOf ? '<span class="badge accent">RETRY</span>' : '',
      info.splits ? `<span class="badge">${Object.keys(solve.splits || {}).length}/4 splits</span>` : '',
      solve.penalty === '+2' ? '<span class="badge">+2</span>' : '',
      solve.penalty === 'DNF' ? '<span class="badge danger">DNF</span>' : ''
    ].filter(Boolean).join('');
    const moreActions = `<details class="history-row-more"><summary aria-label="More actions for solve ${historyResultText(solve)}" title="More actions">···</summary><div class="history-row-more-menu"><button class="button small ghost" data-action="edit-solve" data-index="${index}">Edit details</button><button class="button small ghost" data-action="history-penalty" data-index="${index}" data-pen="+2">${solve.penalty === '+2' ? 'Remove +2' : 'Add +2'}</button><button class="button small ghost" data-action="history-penalty" data-index="${index}" data-pen="DNF">${solve.penalty === 'DNF' ? 'Remove DNF' : 'Mark DNF'}</button>${solveRetryEligible(solve,index) ? `<button class="button small ghost" data-action="retry-solve" data-index="${index}">Retry scramble</button>` : ''}<button class="button small danger" data-action="delete-solve" data-index="${index}">Delete</button></div></details>`;
    return `<article class="history-row"><div class="history-row-main"><strong>${historyResultText(solve)}</strong><small>${historyEventLabel(solve)} · ${historyDate(solve.date)}${solve.note ? ` · <span class="user-generated-text" data-no-translate>${safe(solve.note)}</span>` : ''}</small></div><div class="toolbar history-row-tools">${badges}${moreActions}</div></article>`;
  }).join('');
  return `<div class="history-summary" aria-live="polite"><span><strong>${current.length.toLocaleString()}</strong> matching</span><span>${validCount.toLocaleString()} valid · ${dnfCount.toLocaleString()} DNF</span></div>
    ${rows ? `<div class="history-list">${rows}</div>${current.length > visible.length ? `<div class="history-load-more"><button class="button" data-action="history-load-more">Load 100 more (${(current.length-visible.length).toLocaleString()} remaining)</button></div>` : ''}` : `<div class="empty">${query ? 'No solves match this search.' : 'No solves saved for this event yet.'}</div>`}`;
}

function historyTrashMarkup() {
  const deleted = data.deletedSolves || [];
  const indices = [];
  for (let index = deleted.length - 1; index >= 0 && indices.length < trashVisibleCount; index--) indices.push(index);
  const rows = indices.map(index => {
    const solve = deleted[index];
    return `<article class="history-row"><div class="history-row-main"><strong>${historyResultText(solve)}</strong><small>${historyEventLabel(solve)} · Deleted ${historyDate(solve.deletedAt || solve.date)}</small></div><div class="toolbar history-row-tools"><button class="button small" data-action="restore-solve" data-trash-index="${index}">Restore</button></div></article>`;
  }).join('');
  return `<details class="section history-trash"${historyTrashOpen ? ' open' : ''}><summary class="section-head"><h2>Recently deleted</h2><span class="badge">${deleted.length.toLocaleString()} recoverable</span></summary>
    ${rows ? `<div class="history-list">${rows}</div>${deleted.length > indices.length ? `<button class="button small" data-action="trash-load-more">Load 30 more</button>` : ''}<button class="button danger small" data-action="empty-trash">Empty trash</button>` : '<div class="empty">Deleted solves will appear here for recovery.</div>'}</details>`;
}

function historyPage() {
  const retryChallenges = [];
  let retryAvailableCount = 0;
  for (let index = data.solves.length - 1; index >= 0; index--) {
    const solve = data.solves[index];
    if ((solve.puzzle || '3x3') === data.puzzle && solveRetryEligible(solve, index)) {
      retryAvailableCount++;
      if (retryChallenges.length < retryVisibleCount) retryChallenges.push(index);
    }
  }
  const retryPanel = retryAvailableCount ? `<section class="retry-unlock-card">
      <div class="retry-unlock-heading"><div><span class="retry-unlock-label">100-SOLVE CHECKPOINT</span><h2>Old scrambles ready to retry</h2></div><div class="retry-unlock-tools"><button class="info-dot" type="button" data-action="context-info" data-title="Retry old scrambles" data-info="An old scramble becomes available after 100 new solves recorded in CubelySource. Imported solves do not advance the checkpoint. A retry is saved separately, so the original result is never overwritten.">i</button><span class="retry-unlock-count">${retryAvailableCount} ready</span></div></div>
      <div class="retry-challenge-list">${retryChallenges.map(index => { const solve = data.solves[index]; return `<article class="retry-challenge-row"><div><strong>${historyResultText(solve)}</strong><small>${historyEventLabel(solve)} · ${historyDate(solve.date)}</small></div><button class="button small primary" data-action="retry-solve" data-index="${index}">Try again</button></article>`; }).join('')}</div>
      ${retryAvailableCount > retryChallenges.length ? `<div class="retry-more-row"><p class="tiny muted">Showing ${retryChallenges.length} of ${retryAvailableCount} available scrambles.</p><button class="button small" data-action="retry-load-more">Load 5 more</button></div>` : ''}
    </section>` : '';
  const info = puzzleInfo();
  const historyActions = `<div class="event-switcher-actions-inner history-toolbar"><button class="button small ghost" data-action="import-cstimer">Import solves</button><button class="button small ghost" data-action="export-csv">Export CSV</button><details class="history-manage-menu"><summary class="button small ghost">Manage</summary><div><button class="button small danger" data-action="clear-history">Clear ${safe(info.label)}</button></div></details></div>`;
  return `<div class="page-head history-page-head section-page-head"><div class="section-heading-lockup"><span class="section-heading-mark" aria-hidden="true">↶</span><div><span class="section-heading-kicker">SOLVE ARCHIVE</span><h1>History</h1><p class="sub">Review, compare, replay and retry saved solves.</p></div></div><button class="info-dot" type="button" data-action="context-info" data-title="Solve history" data-info="History keeps the newest 1,000 solves across all events on this device. Export a CSV or full backup regularly if you want a separate archive.">i</button></div>
    ${puzzleBar(historyActions)}
    ${retryPanel}
    <div class="field history-search-field"><input id="historySearch" type="search" autocomplete="off" placeholder="Search times, notes or scrambles…" value="${safe(historySearch)}" aria-label="Search solve history"></div>
    <div id="historyResults">${historySolveResultsMarkup()}</div>
    ${historyTrashMarkup()}`;
}

function renderHistoryResults() {
  const container = $('#historyResults');
  if (container) container.innerHTML = historySolveResultsMarkup();
}

function editSolve(index) {
  const s = data.solves[index]; if (!s) return;
  const hasSplits = puzzleInfo(s.puzzle || '3x3').splits;
  const fields = STEPS.map(step => `<div class="field"><label for="edit-${step}">${step} split (seconds)</label><input id="edit-${step}" type="number" min=".01" step=".01" value="${s.splits?.[step] ?? ''}"></div>`).join('');
  modal('Solve details', `<div class="goal-time">${solveText(s)}</div><p class="sub">${safe(s.puzzleLabel || puzzleInfo(s.puzzle || '3x3').label)} · ${historyDate(s.date)}</p>
    <div class="field"><label for="editTime">Raw time (seconds)</label><input id="editTime" type="number" min=".01" step=".01" value="${Number(s.time).toFixed(2)}"></div>
    <div class="field"><label for="editPenalty">Penalty</label><select id="editPenalty"><option value="" ${!s.penalty ? 'selected' : ''}>None</option><option value="+2" ${s.penalty === '+2' ? 'selected' : ''}>+2</option><option value="DNF" ${s.penalty === 'DNF' ? 'selected' : ''}>DNF</option></select></div>
    <div class="field"><label for="editNote">Solve comment / note</label><input id="editNote" value="${safe(s.note || '')}"></div><div class="section"><div class="mini-label">Scramble</div><p class="sub">${safe(s.scramble)}</p>${hasSplits ? `<div class="mini-label">Splits</div><div class="grid-2">${fields}</div>` : ''}</div>`,
    `<button class="button danger" data-action="delete-solve" data-index="${index}">Delete</button><button class="button ghost" data-action="close">Cancel</button><button class="button primary" data-action="update-solve" data-index="${index}">Save changes</button>`);
}
function updateSolve(index) {
  const s = data.solves[index];
  const time = Number($('#editTime')?.value);
  if (!s || !Number.isFinite(time) || time <= 0 || time > 100000) return toast('Enter a valid time greater than 0 seconds.');
  const penalty = $('#editPenalty')?.value || '';
  if (!['', '+2', 'DNF'].includes(penalty)) return toast('Choose a valid penalty.');
  let nextSplits = s.splits || {};
  if (puzzleInfo(s.puzzle || '3x3').splits) {
    nextSplits = {};
    for (const step of STEPS) {
      const raw = $(`#edit-${step}`)?.value.trim() || '';
      if (!raw) continue;
      const value = Number(raw);
      if (!Number.isFinite(value) || value <= 0 || value > 100000) return toast(`Enter a valid ${step} split.`);
      nextSplits[step] = value;
    }
  }
  s.time = time;
  s.penalty = penalty;
  s.note = ($('#editNote')?.value || '').trim().slice(0, 500);
  s.splits = nextSplits;
  save();
  closeModal();
  if (!running) clearTimerState();
  render();
  toast('Solve updated.');
}
function deleteSolve(index) {
  if (!Number.isInteger(index) || index < 0 || index >= data.solves.length) return;
  if (!confirm('Move this solve to Recently deleted?')) return;
  const [removed] = data.solves.splice(index, 1);
  if (removed) {
    data.deletedSolves = data.deletedSolves || [];
    data.deletedSolves.push({ ...removed, deletedAt: new Date().toISOString() });
    data.deletedSolves = data.deletedSolves.slice(-2000);
  }
  save();
  closeModal();
  if (!running) clearTimerState();
  render();
  toast('Solve moved to Recently deleted.');
}
function clearHistory() {
  const label = puzzleInfo().label;
  const count = solveList(data.puzzle).length;
  if (!count) return toast(`There are no ${label} solves to clear.`);
  if (!confirm(`Move all ${count.toLocaleString()} ${label} solves to Recently deleted?`)) return;
  const removed = data.solves.filter(s => (s.puzzle || '3x3') === data.puzzle);
  data.deletedSolves = [...(data.deletedSolves || []), ...removed.map(s => ({ ...s, deletedAt: new Date().toISOString() }))].slice(-2000);
  data.solves = data.solves.filter(s => (s.puzzle || '3x3') !== data.puzzle);
  historyVisibleCount = 100;
  save();
  if (!running) clearTimerState();
  render();
  toast(`${removed.length.toLocaleString()} solves moved to Recently deleted.`);
}
function restoreSolve(index) {
  if (!Number.isInteger(index) || index < 0 || index >= (data.deletedSolves || []).length) return;
  const item = data.deletedSolves[index];
  if (!item) return;
  if (data.solves.some(solve => solve.id && solve.id === item.id)) {
    data.deletedSolves.splice(index, 1);
    save(); render();
    return toast('That solve is already in History.');
  }
  const { deletedAt, ...solve } = item;
  data.solves.push(solve);
  data.solves.sort((a, b) => (Number(a.sequence) || 0) - (Number(b.sequence) || 0) || Date.parse(a.date || 0) - Date.parse(b.date || 0));
  data.deletedSolves.splice(index, 1);
  let evicted = false;
  if (data.solves.length > SOLVE_HISTORY_LIMIT) {
    const evictIndex = data.solves.findIndex(candidate => candidate.id !== solve.id);
    if (evictIndex >= 0) { data.solves.splice(evictIndex, 1); evicted = true; }
  }
  historyVisibleCount = Math.max(historyVisibleCount, 100);
  save();
  if (!running) clearTimerState();
  render();
  toast(evicted ? 'Solve restored. The oldest other solve was removed to keep the 1,000-solve limit.' : 'Solve restored to History.');
}
function emptyTrash() {
  if (!data.deletedSolves?.length || !confirm(`Permanently delete ${data.deletedSolves.length.toLocaleString()} recoverable solves? This cannot be undone.`)) return;
  data.deletedSolves = [];
  trashVisibleCount = 30; historyTrashOpen = false;
  save(); render(); toast('Recently deleted is now empty.');
}
function parseCsTimerTimestamp(value) {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    const milliseconds = value > 1e12 ? value : value * 1000;
    const date = new Date(milliseconds);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  if (typeof value === 'string' && value.trim()) {
    const text = value.trim();
    if (/^\d{10,13}$/.test(text)) {
      const numeric = Number(text);
      const date = new Date(numeric > 1e12 ? numeric : numeric * 1000);
      if (!Number.isNaN(date.getTime())) return date.toISOString();
    }
    const date = new Date(text);
    if (!Number.isNaN(date.getTime())) return date.toISOString();
  }
  return null;
}

function puzzleIdFromScrambleType(type) {
  const key = String(type || '').trim().toLowerCase();
  if (!key) return '';
  // csTimer uses WCA-style event codes while CubelySource stores its own event IDs.
  const codeToId = {
    '222': '2x2', '333': '3x3', '444': '4x4', '555': '5x5', '666': '6x6', '777': '7x7',
    '333oh': 'oh', '333bf': 'bld', '333fm': 'fm', '333mbf': 'mbf',
    '444bf': '444bf', '555bf': '555bf', 'clock': 'clock', 'minx': 'minx',
    'pyram': 'pyram', 'skewb': 'skewb', 'sq1': 'sq1'
  };
  const mappedId = codeToId[key] || key;
  const events = allPuzzleEvents();
  const byId = events.find(item => String(item.id).toLowerCase() === mappedId);
  if (byId) return byId.id;
  const byCode = events.find(item => String(item.scrambleType || '').toLowerCase() === key);
  return byCode?.id || '';
}

function parseCsTimerSolveRecord(record, metadata = {}) {
  if (Array.isArray(record)) {
    const raw = record[0];
    let time = NaN, penalty = '', splits = {};
    if (Array.isArray(raw) && raw.length >= 2) {
      const status = Number(raw[0]);
      const centiseconds = Number(raw[1]);
      if (!Number.isFinite(centiseconds) || centiseconds <= 0) return null;
      time = centiseconds / 100;
      penalty = status === -1 ? 'DNF' : (status > 0 ? '+2' : '');
      if (raw.length === 5) {
        const boundaries = raw.slice(1).map(Number);
        if (boundaries.every(Number.isFinite)) {
          const durations = [boundaries[boundaries.length - 1] / 100];
          for (let i = boundaries.length - 2; i >= 0; i--) durations.push((boundaries[i] - boundaries[i + 1]) / 100);
          if (durations.length === 4 && durations.every(n => Number.isFinite(n) && n > 0)) {
            splits = { Cross: durations[0], F2L: durations[1], OLL: durations[2], PLL: durations[3] };
          }
        }
      }
    } else {
      const numeric = Number(raw);
      if (!Number.isFinite(numeric) || numeric <= 0) return null;
      time = numeric > 1000 ? numeric / 1000 : numeric;
    }
    return {
      time, penalty,
      scramble: typeof record[1] === 'string' ? record[1].trim().slice(0, 500) : '',
      note: typeof record[2] === 'string' ? record[2].trim().slice(0, 500) : '',
      date: parseCsTimerTimestamp(record[3]),
      splits,
      event: metadata.event || '',
      eventId: metadata.eventId || '',
      sourceKey: metadata.sourceKey || ''
    };
  }
  if (record && typeof record === 'object') {
    const rawValue = record.time ?? record.result;
    const parsedTime = parseImportedTime(rawValue, ',');
    if (!parsedTime) return null;
    // Some timer JSON exports store milliseconds as a number rather than seconds.
    if (typeof rawValue === 'number' && rawValue > 1000 && rawValue <= 100000000) parsedTime.time = rawValue / 1000;
    const rawPenalty = String(record.penalty || '').trim().toUpperCase();
    const penalty = rawPenalty === 'DNF' || rawPenalty === 'DNS' ? 'DNF' : (rawPenalty === '+2' ? '+2' : parsedTime.penalty);
    return {
      time: parsedTime.time,
      penalty,
      scramble: String(record.scramble || '').slice(0, 500),
      note: String(record.comment || record.note || '').slice(0, 500),
      date: parseCsTimerTimestamp(record.date ?? record.timestamp),
      splits: record.splits && typeof record.splits === 'object' ? record.splits : {},
      event: String(record.event || record.eventName || '').slice(0, 64),
      eventId: String(record.eventId || record.puzzle || '').slice(0, 100),
      sourceKey: metadata.sourceKey || ''
    };
  }
  return null;
}

function parseCsTimerJsonImport(parsed) {
  if (!parsed || typeof parsed !== 'object') return [];
  const sessionKeys = Object.keys(parsed)
    .filter(key => /^session\d+$/i.test(key))
    .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));
  const sessionData = parsed.sessionData && typeof parsed.sessionData === 'object' ? parsed.sessionData : {};
  const records = [];
  if (sessionKeys.length) {
    for (const key of sessionKeys) {
      let session = parsed[key];
      if (typeof session === 'string') {
        try { session = JSON.parse(session); } catch (_) { continue; }
      }
      if (!Array.isArray(session)) continue;
      const number = key.match(/\d+/)?.[0] || '';
      let metadata = sessionData[number] || sessionData[key] || {};
      if (typeof metadata === 'string') { try { metadata = JSON.parse(metadata); } catch (_) { metadata = {}; } }
      const options = metadata?.opt || metadata?.options || {};
      const scrambleType = options.scrType || metadata.scrType || metadata.scrambleType || '';
      const eventId = puzzleIdFromScrambleType(scrambleType);
      const event = metadata.name || metadata.label || '';
      session.forEach((record, recordIndex) => records.push(parseCsTimerSolveRecord(record, { event, eventId, sourceKey: `cstimer:${key}:${recordIndex}` })));
    }
  } else if (Array.isArray(parsed.solves)) {
    records.push(...parsed.solves.map((record, index) => parseCsTimerSolveRecord(record, { sourceKey: `json-solves:${index}` })));
  } else if (Array.isArray(parsed.times)) {
    records.push(...parsed.times.map((record, index) => parseCsTimerSolveRecord(record, { sourceKey: `json-times:${index}` })));
  } else if (Array.isArray(parsed)) {
    records.push(...parsed.map((record, index) => parseCsTimerSolveRecord(record, { sourceKey: `json-array:${index}` })));
  }
  return records.filter(Boolean);
}

function detectCsvDelimiter(text) {
  const firstLine = String(text || '').split(/\r?\n/, 1)[0] || '';
  const counts = { ',': 0, ';': 0, '\t': 0 };
  let quoted = false;
  for (let i = 0; i < firstLine.length; i++) {
    const char = firstLine[i];
    if (char === '"' && firstLine[i + 1] === '"' && quoted) { i++; continue; }
    if (char === '"') quoted = !quoted;
    else if (!quoted && Object.prototype.hasOwnProperty.call(counts, char)) counts[char]++;
  }
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function parseDelimitedRows(text, delimiter) {
  const rows = [];
  let row = [], field = '', quoted = false;
  const source = String(text || '').replace(/^\uFEFF/, '');
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (char === '"') {
      if (quoted && source[i + 1] === '"') { field += '"'; i++; }
      else quoted = !quoted;
    } else if (char === delimiter && !quoted) {
      row.push(field); field = '';
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && source[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some(cell => String(cell).trim())) rows.push(row);
      row = [];
    } else field += char;
  }
  if (quoted) throw new Error('The CSV file contains an unfinished quoted field.');
  row.push(field);
  if (row.some(cell => String(cell).trim())) rows.push(row);
  return rows;
}

function parseImportedTime(raw, delimiter = ',') {
  let value = String(raw ?? '').trim().replace(/^\[|\]$/g, '');
  if (!value) return null;
  if (/^(DNF|DNS)$/i.test(value)) return { time: 0.001, penalty: 'DNF' };
  if (delimiter !== ',' && /^\+?\d+(?:,\d+)?$/.test(value)) value = value.replace(',', '.');
  const match = value.match(/^(\+)?(?:(\d+):)?(\d+(?:\.\d+)?)$/);
  if (!match) return null;
  const seconds = Number(match[3]) + (match[2] ? Number(match[2]) * 60 : 0);
  if (!Number.isFinite(seconds) || seconds <= 0 || seconds > 100000) return null;
  return { time: seconds, penalty: match[1] ? '+2' : '' };
}

function parseCsTimerImport(text) {
  const rawText = String(text || '').replace(/^\uFEFF/, '');
  try {
    const parsed = JSON.parse(rawText);
    const jsonSolves = parseCsTimerJsonImport(parsed);
    if (jsonSolves.length) return jsonSolves;
  } catch (_) { /* Continue with CSV or plain-text formats. */ }

  const delimiter = detectCsvDelimiter(rawText);
  const rows = parseDelimitedRows(rawText, delimiter);
  if (!rows.length) return [];
  const header = rows[0].map(cell => String(cell).trim().toLowerCase().replace(/^\uFEFF/, ''));
  const findColumn = patterns => header.findIndex(name => patterns.some(pattern => pattern.test(name)));
  const timeCol = findColumn([/^time$/, /^result$/, /^solve time$/, /^time \(s\)$/, /^time \(seconds\)$/]);
  if (timeCol >= 0) {
    const eventIdCol = findColumn([/^event id$/, /^puzzle id$/, /^event_id$/, /^puzzle$/]);
    const eventCol = findColumn([/^event$/, /^event name$/, /^session$/, /^session name$/]);
    const penaltyCol = findColumn([/^penalty$/, /^status$/]);
    const scrambleCol = findColumn([/^scramble$/, /^scramble text$/]);
    const noteCol = findColumn([/^comment$/, /^note$/, /^comments$/]);
    const dateCol = findColumn([/^date$/, /^timestamp$/, /^datetime$/]);
    const splitCols = STEPS.map(step => findColumn([new RegExp(`^${step.toLowerCase()}(?: split)?$`)]));
    const out = [];
    for (const [rowIndex, row] of rows.slice(1).entries()) {
      const parsedTime = parseImportedTime(row[timeCol], delimiter);
      if (!parsedTime) continue;
      const rawPenalty = String(penaltyCol >= 0 ? row[penaltyCol] || '' : '').trim().toUpperCase();
      const penalty = rawPenalty === 'DNF' || rawPenalty === 'DNS' ? 'DNF' : (rawPenalty === '+2' ? '+2' : parsedTime.penalty);
      const splits = {};
      STEPS.forEach((step, i) => {
        if (splitCols[i] < 0) return;
        const raw = String(row[splitCols[i]] ?? '').trim();
        const numeric = Number(delimiter !== ',' ? raw.replace(',', '.') : raw);
        if (raw && Number.isFinite(numeric) && numeric > 0 && numeric <= 100000) splits[step] = numeric;
      });
      out.push({
        ...parsedTime, penalty,
        scramble: String(scrambleCol >= 0 ? row[scrambleCol] || '' : '').slice(0, 500),
        note: String(noteCol >= 0 ? row[noteCol] || '' : '').slice(0, 500),
        date: dateCol >= 0 ? parseCsTimerTimestamp(row[dateCol]) : null,
        splits,
        sourceKey: `csv:${rowIndex}`,
        event: String(eventCol >= 0 ? row[eventCol] || '' : '').slice(0, 64),
        eventId: String(eventIdCol >= 0 ? row[eventIdCol] || '' : '').slice(0, 100)
      });
    }
    return out;
  }

  const out = [];
  for (const [lineIndex, line] of rawText.split(/\r?\n/).entries()) {
    const match = line.match(/^\s*(\+?(?:\d+:)?\d+(?:\.\d+)?|DNF|DNS)\s+(.*)$/i);
    if (!match) continue;
    const parsedTime = parseImportedTime(match[1], ',');
    if (!parsedTime) continue;
    const parts = match[2].trim().split(/\s{2,}|\s+\|\s+/);
    out.push({ ...parsedTime, scramble: (parts[0] || '').slice(0, 500), note: parts.slice(1).join(' ').slice(0, 500), date: null, splits: {}, sourceKey: `text:${lineIndex}`, event: '', eventId: '' });
  }
  return out;
}

function historyImportFingerprint(eventId, record) {
  if (record.date) return '';
  const source = JSON.stringify([eventId, record.sourceKey || '', Number(record.time).toFixed(3), record.penalty || '', record.scramble || '', record.note || '']);
  let hash = 2166136261;
  for (let index = 0; index < source.length; index++) hash = Math.imul(hash ^ source.charCodeAt(index), 16777619);
  return `undated-${(hash >>> 0).toString(16)}`;
}

function resolveImportedEvent(record) {
  const events = allPuzzleEvents();
  const id = String(record.eventId || '').trim();
  if (id) {
    const byId = events.find(event => event.id.toLowerCase() === id.toLowerCase());
    if (byId) return { event: byId, mapped: true };
    const byType = events.find(event => event.scrambleType?.toLowerCase() === id.toLowerCase());
    if (byType) return { event: byType, mapped: true };
  }
  const label = String(record.event || '').trim().toLocaleLowerCase();
  if (label) {
    const byLabel = events.find(event => event.label.toLocaleLowerCase() === label || event.id.toLocaleLowerCase() === label);
    if (byLabel) return { event: byLabel, mapped: true };
    const byType = events.find(event => event.scrambleType?.toLowerCase() === label);
    if (byType) return { event: byType, mapped: true };
  }
  return { event: puzzleInfo(), mapped: false };
}

function openImportMenu() {
  modal('Import data', `<p class="sub">Choose what you want to bring into CubelySource. Each option explains which file or data it needs.</p>
    <div class="import-choice-list">
      <button class="import-choice" type="button" data-action="import-choose-cstimer"><span class="import-choice-icon">⏱</span><span><strong>csTimer solve data</strong><small>Import your solve history, times, scrambles and comments from a csTimer export (.csv, .txt or .json).</small></span><span class="import-choice-arrow">›</span></button>
      <button class="import-choice" type="button" data-action="import-choose-scrambles"><span class="import-choice-icon">↻</span><span><strong>Scramble list</strong><small>Import a .txt or .csv file with one scramble per line, or paste a list on the Timer page.</small></span><span class="import-choice-arrow">›</span></button>
      <button class="import-choice" type="button" data-action="import-choose-backup"><span class="import-choice-icon">▣</span><span><strong>CubelySource backup</strong><small>Restore a complete backup made with CubelySource. This replaces the data currently saved in this browser.</small></span><span class="import-choice-arrow">›</span></button>
    </div>`, '<button class="button ghost" data-action="close">Cancel</button>');
}

function importCsTimerFile(file) {
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) return toast('Import file is too large (10 MB maximum).');
  const reader = new FileReader();
  reader.onerror = () => toast('Could not read that file.');
  reader.onload = () => {
    try {
      const imported = parseCsTimerImport(String(reader.result || ''));
      if (!imported.length) return toast('No solves were found. Export solve data from your timer and choose the .txt, .csv or .json file.');
      const resolved = imported.map(record => ({ record, ...resolveImportedEvent(record) }));
      const eventNames = [...new Set(resolved.map(item => item.event.label))];
      const unmapped = resolved.filter(item => !item.mapped).length;
      const targetDescription = eventNames.length > 1
        ? `${eventNames.length} recognised events (${eventNames.join(', ')})`
        : `event ${eventNames[0] || puzzleInfo().label}`;
      const fallbackMessage = unmapped ? ` ${unmapped} rows did not identify an event and will go into ${puzzleInfo().label}.` : '';
      if (!confirm(`Import ${imported.length.toLocaleString()} solves across ${targetDescription}? Existing solves will be kept.${fallbackMessage}`)) return;

      const existing = new Set(data.solves.flatMap(solve => [[solve.puzzle || '3x3', solve.date, Number(solve.time).toFixed(3), solve.penalty || '', solve.scramble || ''].join('|'), solve.importFingerprint || ''].filter(Boolean)));
      let nextSequence = Math.max(Number(data.solveCounter) || 0, ...data.solves.map(solve => Number(solve.sequence) || 0));
      const importedBaseline = Number(data.practiceSolveCounter) || 0;
      const fresh = [];
      let duplicates = 0;
      for (const item of resolved) {
        const record = item.record;
        const event = item.event;
        const fingerprint = historyImportFingerprint(event.id, record);
        const key = record.date
          ? [event.id, record.date, Number(record.time).toFixed(3), record.penalty || '', record.scramble || ''].join('|')
          : fingerprint;
        if (existing.has(key)) { duplicates++; continue; }
        existing.add(key);
        const splits = {};
        for (const step of STEPS) {
          const value = Number(record.splits?.[step]);
          if (Number.isFinite(value) && value > 0 && value <= 100000) splits[step] = value;
        }
        nextSequence++;
        fresh.push({
          id: `import-${Date.now()}-${nextSequence}`,
          sequence: nextSequence,
          puzzle: event.id,
          puzzleLabel: event.label,
          puzzleType: event.scrambleType,
          time: Number(record.time),
          penalty: ['+2', 'DNF'].includes(record.penalty) ? record.penalty : '',
          note: String(record.note || '').slice(0, 500),
          scramble: String(record.scramble || '').slice(0, 500),
          splits,
          date: record.date || new Date().toISOString(),
          importFingerprint: fingerprint,
          retryLastSolveCount: importedBaseline,
          retryOf: '', retryOriginalTime: null, retryOriginalPenalty: ''
        });
      }
      if (!fresh.length) return toast(`No new solves imported. ${duplicates.toLocaleString()} duplicates were skipped.`);
      data.solveCounter = nextSequence;
      const combined = [...data.solves, ...fresh].sort((a, b) => (Number(a.sequence) || 0) - (Number(b.sequence) || 0));
      const removed = Math.max(0, combined.length - SOLVE_HISTORY_LIMIT);
      data.solves = combined.slice(-SOLVE_HISTORY_LIMIT);
      save();
      if (!running) clearTimerState();
      render();
      const limitNote = removed ? ` The 1,000-solve limit kept the newest 1,000; ${removed} older records were not retained.` : '';
      toast(`Imported ${fresh.length.toLocaleString()} solves (${duplicates.toLocaleString()} duplicates skipped).${limitNote}${unmapped ? ` ${unmapped} rows used the selected event.` : ''}`);
    } catch (error) {
      console.error('Solve import failed', error);
      toast('Could not read this export. Your existing solves were not changed.');
    }
  };
  try { reader.readAsText(file); }
  catch (error) { console.error('Could not open solve file.', error); toast('Could not open the selected file.'); }
}

function modal(title, body, actions = '') {
  $('#modal').innerHTML = `<div class="modal-head"><div><div class="eyebrow">CubelySource</div><h2 id="modalTitle">${safe(title)}</h2></div><button class="modal-close" data-action="close" aria-label="Close">×</button></div>${body}<div class="modal-actions">${actions}</div>`;
  $('#modalBackdrop').classList.add('show');
}
function closeModal() {
  const wasSettingsDialog = $('#modal').classList.contains('settings-modal');
  $('#modalBackdrop').classList.remove('show');
  $('#modal').classList.remove('settings-modal', 'plus-info-modal', 'auth-modal');
  $('#settingsBtn')?.setAttribute('aria-expanded', 'false');
  if (wasSettingsDialog) focusAppWorkspace();
}

function exportSolvesCSV() {
  // Stop spreadsheet programs from running free text as a formula.
  const csvText = value => /^[=+\-@\t\r]/.test(String(value)) ? `'${value}` : value;
  const rows = [['Date', 'Event', 'Event ID', 'Time (seconds)', 'Penalty', 'Result (seconds)', 'Note', 'Scramble', 'Cross', 'F2L', 'OLL', 'PLL']];
  for (const solve of data.solves) {
    const event = allPuzzleEvents().find(item => item.id === (solve.puzzle || '3x3'));
    const result = solve.penalty === 'DNF' ? 'DNF' : Number(solve.time) + (solve.penalty === '+2' ? 2 : 0);
    rows.push([
      solve.date, csvText(solve.puzzleLabel || event?.label || solve.puzzle), solve.puzzle || '3x3',
      solve.time, solve.penalty || '', result, csvText(solve.note || ''), solve.scramble || '',
      ...STEPS.map(step => solve.splits?.[step] ?? '')
    ]);
  }
  const csv = rows.map(row => row.map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob), link = document.createElement('a');
  link.href = url; link.download = `cubelysource-solves-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.append(link); link.click(); link.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`Exported ${data.solves.length.toLocaleString()} solves as CSV.`);
}

function exportBackup() {
  try {
    const payload = JSON.stringify({ app: 'CubelySource', version: '1.1.7', exportedAt: new Date().toISOString(), data }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    if (!window.URL?.createObjectURL) throw new Error('File downloads are not supported in this browser.');
    const url = URL.createObjectURL(blob), link = document.createElement('a');
    link.href = url;
    link.download = `cubelysource-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.style.display = 'none';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Backup exported. Keep the file somewhere safe.');
  } catch (error) {
    console.error('CubelySource backup export failed:', error);
    toast('Could not export a backup in this browser.');
  }
}
function importBackup(file) {
  if (!file || typeof file.size !== 'number' || file.size <= 0) return toast('Choose a valid backup file.');
  if (file.size > 20 * 1024 * 1024) return toast('Backup is too large. Maximum file size is 20 MB.');
  if (!confirm('Importing a backup replaces the data currently saved in this browser. Export your current data first if you may need it. Continue?')) return;

  const reader = new FileReader();
  reader.onerror = () => toast('Could not read the selected backup file.');
  reader.onload = () => {
    const previousData = data;
    const previousMode = mode;
    const previousScramble = scramble;
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Backup root must be an object.');
      if (parsed.app && !['CubelySource', 'CubeCoach'].includes(parsed.app)) throw new Error('Backup belongs to another app.');
      const incoming = parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data) ? parsed.data : parsed;
      if (!Array.isArray(incoming.solves) || !incoming.goals || typeof incoming.goals !== 'object' || Array.isArray(incoming.goals)) {
        throw new Error('Backup is missing its solve history or goals.');
      }

      const nextData = normalize(incoming);
      if (!Array.isArray(nextData.solves) || !nextData.goals || typeof nextData.goals !== 'object') throw new Error('Backup data could not be normalized.');
      data = nextData;
      const nextMode = puzzleInfo().splits ? previousMode : 'Normal';
      mode = nextMode;
      scramble = makeScramble();
      clearTimerState();
      if (!save()) {
        data = previousData;
        mode = previousMode;
        scramble = previousScramble;
        toast('Backup was read, but could not be saved. Your previous data remains in memory.');
        return;
      }
      render();
      const warning = window.CubelySourceDataWarning;
      if (warning?.type === 'solve-limit') {
        toast(`Backup imported with ${data.solves.length.toLocaleString()} solves. ${warning.sourceCount.toLocaleString()} were present; only the newest ${warning.retainedCount.toLocaleString()} were loaded. Keep your original backup.`);
      } else {
        toast(`Backup imported. ${data.solves.length} solves restored.`);
      }
      window.CubelySourceDataWarning = null;
    } catch (error) {
      data = previousData;
      mode = previousMode;
      scramble = previousScramble;
      console.error('CubelySource backup import failed:', error);
      toast('Could not import this backup. Your existing data was not replaced.');
    }
  };
  try { reader.readAsText(file); }
  catch (error) {
    console.error('CubelySource could not open the backup file:', error);
    toast('Could not open the selected backup file.');
  }
}

;
/* 09-settings */
// COMMON: SETTINGS — csTimer-inspired controls, saved locally and applied across pages.
'use strict';

// Plus availability is confirmed by the Supabase access RPC for signed-in accounts.
// This client-side check is only a display gate; server-side resources still verify access.
function hasPermanentPlusAccess() {
  return window.CubelySourceAccess?.permanent === true || window.CubelySourceAccount?.entitlements?.plus === true;
}
// Server-owned access snapshot. Client markup is never the entitlement source.
function hasVerifiedPlusAccess() { return hasPermanentPlusAccess(); }
function hasPlusAccess() {
  return window.CubelySourceAccess?.ready === true
    ? window.CubelySourceAccess.plus === true
    : hasPermanentPlusAccess();
}

window.addEventListener('cubelysource-access-changed', () => {
  // Appearance controls are Plus-gated. On a fresh page load the first
  // applySettings() can run before the async entitlement check finishes,
  // temporarily applying the default accent/radius/typeface. Reapply the
  // saved local preferences as soon as Supabase confirms the account access.
  if (typeof applySettings === 'function' && typeof data !== 'undefined' && data?.settings) {
    applySettings();
  }
  updateMembershipStatus();
  if (typeof render === 'function' && typeof running !== 'undefined' && typeof inspecting !== 'undefined' && !running && !inspecting) {
    render();
  }
});
function updateMembershipStatus() {
  const isPlus = hasPlusAccess();
  document.querySelectorAll('[data-membership-status]').forEach(badge => {
    badge.classList.toggle('is-plus', isPlus);
    badge.classList.toggle('is-offer', !isPlus);
    const label = badge.querySelector('.membership-status-label');
    const statusText = isPlus ? 'PLUS' : 'PLUS INCLUDED';
    if (label) label.textContent = window.CubelyI18n?.translate(statusText) || statusText;
    const description = isPlus
      ? 'Plus is active and included with this signed-in account.'
      : 'Plus features are included with every signed-in account.';
    badge.setAttribute('aria-label', description);
    badge.title = description;
  });
}

let settingsSection = 'General';
const SETTINGS_SECTIONS = ['General', 'Timer', 'Appearance', 'Data', 'Bug support'];

const DEFAULT_ACCENT = { hue: 325, saturation: 49, lightness: 71 };

function clampAppearanceValue(value, min, max, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.round(Math.max(min, Math.min(max, number))) : fallback;
}
function currentAccent() {
  return {
    hue: clampAppearanceValue(data.settings.accentHue, 0, 360, DEFAULT_ACCENT.hue),
    saturation: clampAppearanceValue(data.settings.accentSaturation, 0, 100, DEFAULT_ACCENT.saturation),
    lightness: clampAppearanceValue(data.settings.accentLightness, 0, 100, DEFAULT_ACCENT.lightness)
  };
}
function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const channel = n => {
    const value = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(255 * value).toString(16).padStart(2, '0');
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`.toUpperCase();
}
function readableAccentText(hex) {
  const value = String(hex).replace('#', '');
  const channels = [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16) / 255);
  const linear = channels.map(channel => channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4));
  const luminance = 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  const darkContrast = (luminance + 0.05) / (0.012 + 0.05);
  const lightContrast = 1.05 / (luminance + 0.05);
  return darkContrast >= lightContrast ? '#241923' : '#FFFFFF';
}
function hexToHsl(value) {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(value || '').trim());
  if (!match) return null;
  const hex = match[1];
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const delta = max - min;
  let hue = 0;
  const lightness = (max + min) / 2;
  let saturation = 0;
  if (delta !== 0) {
    saturation = delta / (1 - Math.abs(2 * lightness - 1));
    if (max === r) hue = 60 * (((g - b) / delta) % 6);
    else if (max === g) hue = 60 * ((b - r) / delta + 2);
    else hue = 60 * ((r - g) / delta + 4);
  }
  return {
    hue: Math.round((hue + 360) % 360),
    saturation: Math.round(saturation * 100),
    lightness: Math.round(lightness * 100)
  };
}
function appearanceSlider(key, label, value, min, max, startLabel, endLabel, track = '') {
  return `<div class="appearance-control-group">
    <div class="appearance-control-heading"><label for="appearance-${key}">${label}</label><output data-range-value="${key}" for="appearance-${key}">${value}${key === 'cornerRadius' ? ' px' : key === 'generalFontSize' ? '%' : ''}</output></div>
    <input id="appearance-${key}" class="appearance-range" type="range" min="${min}" max="${max}" step="1" value="${value}" data-setting-range="${key}" aria-label="${label}" ${track ? `style="--range-track:${track}"` : ''}>
    <div class="appearance-range-labels"><span>${startLabel}</span><span>${endLabel}</span></div>
  </div>`;
}
function refreshAppearanceControls() {
  const accent = currentAccent();
  const radius = clampAppearanceValue(data.settings.cornerRadius, 0, 28, 5);
  document.querySelectorAll('[data-setting-range]').forEach(control => {
    const key = control.dataset.settingRange;
    if (key in data.settings) control.value = data.settings[key];
    const output = document.querySelector(`[data-range-value="${key}"]`);
    if (output) output.textContent = `${data.settings[key]}${key === 'cornerRadius' ? ' px' : key === 'generalFontSize' ? '%' : ''}`;
  });
  const hex = hslToHex(accent.hue, accent.saturation, accent.lightness);
  const hexInput = document.querySelector('[data-setting-hex]');
  if (hexInput && document.activeElement !== hexInput) hexInput.value = hex;
  const swatch = document.querySelector('[data-appearance-swatch]');
  if (swatch) swatch.style.backgroundColor = hex;
  const hexLabel = document.querySelector('[data-appearance-hex-label]');
  if (hexLabel) hexLabel.textContent = hex;
  const radiusPreview = document.querySelector('[data-radius-preview]');
  if (radiusPreview) radiusPreview.style.borderRadius = `${radius}px`;
  const saturationRange = document.querySelector('[data-setting-range="accentSaturation"]');
  if (saturationRange) saturationRange.style.setProperty('--range-track', `linear-gradient(90deg,hsl(${accent.hue} 0% ${accent.lightness}%),hsl(${accent.hue} 100% ${accent.lightness}%))`);
  const brightnessRange = document.querySelector('[data-setting-range="accentLightness"]');
  if (brightnessRange) brightnessRange.style.setProperty('--range-track', `linear-gradient(90deg,hsl(${accent.hue} ${accent.saturation}% 10%),hsl(${accent.hue} ${accent.saturation}% 90%))`);
}
function appearanceControls() {
  const accent = currentAccent();
  const radius = clampAppearanceValue(data.settings.cornerRadius, 0, 28, 5);
  const hex = hslToHex(accent.hue, accent.saturation, accent.lightness);
  const hueTrack = 'linear-gradient(90deg,#ff4545,#ffd145,#65d66d,#38c8cf,#4779ff,#b34cff,#ff4a9b,#ff4545)';
  const satTrack = `linear-gradient(90deg,hsl(${accent.hue} 0% ${accent.lightness}%),hsl(${accent.hue} 100% ${accent.lightness}%))`;
  const lightTrack = `linear-gradient(90deg,hsl(${accent.hue} ${accent.saturation}% 10%),hsl(${accent.hue} ${accent.saturation}% 90%))`;
  if (!hasPlusAccess()) return `<article class="settings-plus-card appearance-plus-locked">
    <div class="settings-plus-card-head"><span class="settings-plus-lock">PLUS FEATURE</span><span class="settings-plus-status">Locked</span></div>
    <div class="settings-plus-card-title"><strong>Custom appearance</strong><span class="appearance-locked-swatch" aria-hidden="true" style="background:${hex}"></span></div>
    <p>Unlock continuous sliders for your accent colour and corner roundness. Adjust hue, saturation, brightness and radius instead of choosing from fixed presets.</p>
    <div class="appearance-locked-demo"><span>Corner radius</span><span class="appearance-demo-track"></span><span>Accent colour</span><span class="appearance-demo-rainbow"></span></div>
    <button class="button small plus-info-button" type="button" data-settings-plus-info>About Plus</button>
  </article>`;
  return `<div class="appearance-controls">
    <section class="appearance-control-card">
      <div class="appearance-card-heading"><div><strong>Corner radius</strong><small>Adjust the roundness of cards, buttons and fields across the app.</small></div><span class="appearance-plus-tag">PLUS</span></div>
      ${appearanceSlider('cornerRadius', 'Roundness', radius, 0, 28, 'Sharp', 'Extra round', 'linear-gradient(90deg,var(--card-raised),var(--accent))')}
      <div class="appearance-radius-preview" data-radius-preview style="border-radius:${radius}px"><span>Live preview</span><strong>Cards & controls</strong><small>${radius}px base radius</small></div>
    </section>
    <section class="appearance-control-card">
      <div class="appearance-card-heading"><div><strong>Accent colour</strong><small>Fine-tune your app colour with three continuous controls.</small></div><span class="appearance-plus-tag">PLUS</span></div>
      <div class="appearance-colour-preview-row"><span class="appearance-colour-swatch" data-appearance-swatch style="background:${hex}"></span><div><strong>Current accent</strong><small data-appearance-hex-label>${hex}</small></div><label class="appearance-hex-field"><span>HEX</span><input type="text" maxlength="7" value="${hex}" data-setting-hex aria-label="Accent colour HEX value" spellcheck="false" autocomplete="off"></label></div>
      ${appearanceSlider('accentHue', 'Hue', accent.hue, 0, 360, '0°', '360°', hueTrack)}
      ${appearanceSlider('accentSaturation', 'Saturation', accent.saturation, 0, 100, 'Muted', 'Vivid', satTrack)}
      ${appearanceSlider('accentLightness', 'Brightness', accent.lightness, 0, 100, 'Dark', 'Light', lightTrack)}
      <div class="appearance-button-preview"><span>Example action</span><button type="button" class="button primary" tabindex="-1" aria-hidden="true">Save changes</button></div>
    </section>
    <p class="settings-note"><strong>Live preview and automatic saving</strong><span>Changes update the interface as you move the sliders. Your values are included in Backup / Import and stay on this device.</span></p>
  </div>`;
}


// GLOBAL FONT OPTIONS — Plus typography control applied to every page.
const GLOBAL_FONT_OPTIONS = [
  { value: 'inter', label: 'Inter', css: 'Inter, system-ui, sans-serif' },
  { value: 'system', label: 'System UI', css: 'system-ui, -apple-system, \"Segoe UI\", sans-serif' },
  { value: 'arial', label: 'Arial', css: 'Arial, sans-serif' },
  { value: 'helvetica', label: 'Helvetica', css: 'Helvetica, Arial, sans-serif' },
  { value: 'roboto', label: 'Roboto', css: 'Roboto, Arial, sans-serif' },
  { value: 'open-sans', label: 'Open Sans', css: '\"Open Sans\", Arial, sans-serif' },
  { value: 'lato', label: 'Lato', css: 'Lato, Arial, sans-serif' },
  { value: 'montserrat', label: 'Montserrat', css: 'Montserrat, Arial, sans-serif' },
  { value: 'poppins', label: 'Poppins', css: 'Poppins, Arial, sans-serif' },
  { value: 'nunito', label: 'Nunito', css: 'Nunito, Arial, sans-serif' },
  { value: 'raleway', label: 'Raleway', css: 'Raleway, Arial, sans-serif' },
  { value: 'ubuntu', label: 'Ubuntu', css: 'Ubuntu, Arial, sans-serif' },
  { value: 'fira-sans', label: 'Fira Sans', css: '\"Fira Sans\", Arial, sans-serif' },
  { value: 'source-sans', label: 'Source Sans', css: '\"Source Sans 3\", \"Source Sans Pro\", Arial, sans-serif' },
  { value: 'georgia', label: 'Georgia', css: 'Georgia, serif' },
  { value: 'merriweather', label: 'Merriweather', css: 'Merriweather, Georgia, serif' },
  { value: 'playfair', label: 'Playfair Display', css: '\"Playfair Display\", Georgia, serif' },
  { value: 'garamond', label: 'Garamond', css: 'Garamond, \"Times New Roman\", serif' },
  { value: 'verdana', label: 'Verdana', css: 'Verdana, sans-serif' },
  { value: 'tahoma', label: 'Tahoma', css: 'Tahoma, sans-serif' }
];
function globalFontControls() {
  if (!hasPlusAccess()) return `<article class="settings-plus-card">
    <div class="settings-plus-card-head"><span class="settings-plus-lock">PLUS FEATURE</span><span class="settings-plus-status">Locked</span></div>
    <div class="settings-plus-card-title"><strong>Font family</strong></div>
    <p>Choose from 20 typefaces and apply your choice throughout CubelySource. Font size can be adjusted separately.</p>
    <button class="button small plus-info-button" type="button" data-settings-plus-info>About Plus</button>
  </article>`;
  const selected = GLOBAL_FONT_OPTIONS.find(font => font.value === data.settings.globalFont) || GLOBAL_FONT_OPTIONS[0];
  return `<section class="appearance-control-card global-font-card">
    <div class="appearance-card-heading"><div><strong>Font family</strong><small>Choose the typeface used across the entire app. Font sizes can be adjusted independently.</small></div><span class="appearance-plus-tag">PLUS</span></div>
    <label class="settings-select-row global-font-select"><span><strong>Typeface</strong><small>20 available fonts</small></span><select data-setting="globalFont">${GLOBAL_FONT_OPTIONS.map(font => `<option value="${font.value}" ${data.settings.globalFont === font.value ? 'selected' : ''}>${font.label}</option>`).join('')}</select></label>
    <div class="global-font-preview" data-global-font-preview style="font-family:${selected.css}"><strong>The quick brown fox</strong><span>0123456789 · Cross / F2L / OLL / PLL</span></div>
    <p class="settings-note"><strong>Preview and automatic saving</strong><span>Your selected font is applied to all CubelySource pages on this device. Some fonts depend on what is installed on your device.</span></p>
  </section>`;
}

function settingsToggle(key, title, description) {
  return `<label class="settings-row"><span><strong>${title}</strong><small>${description}</small></span><input type="checkbox" data-setting="${key}" ${data.settings[key] ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
}
function settingsSelect(key, title, description, options) {
  return `<label class="settings-select-row"><span><strong>${title}</strong><small>${description}</small></span><select data-setting="${key}">${options.map(option => `<option value="${option.value}" ${String(data.settings[key]) === String(option.value) ? 'selected' : ''}>${option.label}</option>`).join('')}</select></label>`;
}
const APP_FONT_OPTIONS = [
  ['inter', 'Inter'], ['system', 'System UI'], ['arial', 'Arial'], ['helvetica', 'Helvetica'],
  ['roboto', 'Roboto'], ['open-sans', 'Open Sans'], ['lato', 'Lato'], ['montserrat', 'Montserrat'],
  ['poppins', 'Poppins'], ['nunito', 'Nunito'], ['raleway', 'Raleway'], ['ubuntu', 'Ubuntu'],
  ['fira-sans', 'Fira Sans'], ['source-sans', 'Source Sans'], ['georgia', 'Georgia'],
  ['merriweather', 'Merriweather'], ['playfair', 'Playfair Display'], ['garamond', 'Garamond'],
  ['verdana', 'Verdana'], ['tahoma', 'Tahoma']
];
const APP_FONT_STACKS = {
  inter: 'Inter,system-ui,-apple-system,\"Segoe UI\",sans-serif',
  system: 'system-ui,-apple-system,\"Segoe UI\",sans-serif', arial: 'Arial,Helvetica,sans-serif',
  helvetica: 'Helvetica,Arial,sans-serif', roboto: 'Roboto,Arial,sans-serif',
  'open-sans': '\"Open Sans\",Arial,sans-serif', lato: 'Lato,Arial,sans-serif',
  montserrat: 'Montserrat,Arial,sans-serif', poppins: 'Poppins,Arial,sans-serif',
  nunito: 'Nunito,Arial,sans-serif', raleway: 'Raleway,Arial,sans-serif',
  ubuntu: 'Ubuntu,Arial,sans-serif', 'fira-sans': '\"Fira Sans\",Arial,sans-serif',
  'source-sans': '\"Source Sans 3\",\"Source Sans Pro\",Arial,sans-serif',
  georgia: 'Georgia,serif', merriweather: 'Merriweather,Georgia,serif',
  playfair: '\"Playfair Display\",Georgia,serif', garamond: 'Garamond,Georgia,serif',
  verdana: 'Verdana,sans-serif', tahoma: 'Tahoma,sans-serif'
};
function globalFontControl() {
  if (!hasPlusAccess()) return `<article class="settings-plus-card">
    <div class="settings-plus-card-head"><span class="settings-plus-lock">PLUS FEATURE</span><span class="settings-plus-status">Locked</span></div>
    <div class="settings-plus-card-title"><strong>Global font</strong></div>
    <p>Choose from 20 font styles for the whole app, including the timer, statistics, settings and menus.</p>
    <button class="button small plus-info-button" type="button" data-settings-plus-info>About Plus</button>
  </article>`;
  return `<div class="appearance-control-card global-font-card">
    <div class="appearance-card-heading"><div><strong>Global font</strong><small>Choose the typeface used throughout CubelySource.</small></div><span class="appearance-plus-tag">PLUS</span></div>
    <label class="settings-select-row"><span><strong>App font</strong><small>Applies to the timer, statistics, settings, menus and other interface text.</small></span>
      <select data-setting="appFont">${APP_FONT_OPTIONS.map(([value,label]) => `<option value="${value}" ${data.settings.appFont === value ? 'selected' : ''}>${label}</option>`).join('')}</select>
    </label>
    <div class="settings-note"><strong>20 font choices</strong><span>Some fonts depend on what is installed on your device. Fonts not available locally will fall back to a similar system font.</span></div>
  </div>`;
}

function generalFontSizeControl() {
  const size = clampAppearanceValue(data.settings.generalFontSize, 85, 120, 100);
  return `<section class="appearance-control-card general-font-size-card">
    <div class="appearance-card-heading"><div><strong>General font size</strong><small>Scale text across every page, including stats, history, settings and menus.</small></div></div>
    ${appearanceSlider('generalFontSize', 'Interface text size', size, 85, 120, 'Smaller', 'Larger', 'linear-gradient(90deg,var(--card-raised),var(--accent))')}
    <div class="general-font-size-preview"><strong>Preview text</strong><span>Timer · Statistics · History · Settings</span></div>
  </section>`;
}

function settingsContent() {
  if (settingsSection === 'General') return `<section class="settings-section">
    <div class="settings-section-heading"><div class="mini-label">Behaviour</div><h3>Make CubelySource work your way</h3></div>
    <section class="appearance-control-card language-setting-card"><div class="appearance-card-heading"><div><strong>Language</strong><small>Beta translations are incomplete and some parts of CubelySource may remain in English. English is the fully supported language.</small></div><span class="language-beta-tag">BETA</span></div><label class="settings-select-row"><span><strong>App language</strong><small>Saved on this device; applies immediately.</small></span><select data-setting="language">${window.CubelyI18n.languages.map(option => `<option value="${option.value}" ${data.settings.language === option.value ? 'selected' : ''}>${option.label}${option.beta ? ' · Beta' : ''}</option>`).join('')}</select></label></section>
    ${settingsToggle('autosave', 'Automatically save solves', 'ON: every finished solve is added to History immediately. OFF: you must press Save solve after each attempt.')}
    ${settingsToggle('keyboardShortcuts', 'Keyboard shortcuts', 'Space timer, N for a new scramble, Ctrl+Shift+1/2/3 for penalties and Alt+↑/↓ to switch events.')}
    ${settingsToggle('haptics', 'Touch feedback', 'Use a short vibration when supported by your device.')}
    <div class="settings-note"><strong>Where is my data saved?</strong><span>Your solves, events and settings are saved in this browser on this device. They do not automatically sync to another phone or computer. Use Backup → Export backup to keep a copy or move your data; use Import backup on the other device.</span></div>
    <section class="appearance-control-card introduction-replay-card"><div class="appearance-card-heading"><div><strong>What's new</strong><small>Read the latest CubelySource changes and improvements.</small></div></div><a class="button ghost" href="updates.html">View updates <span aria-hidden="true">↗</span></a></section>
    <section class="appearance-control-card introduction-replay-card"><div class="appearance-card-heading"><div><strong>Introduction</strong><small>Replay the cinematic welcome and feature presentation whenever you like.</small></div></div><button class="button ghost" type="button" data-action="replay-introduction">Replay introduction <span aria-hidden="true">↗</span></button></section>
  </section>`;
  if (settingsSection === 'Timer') return `<section class="settings-section">
    <div class="settings-section-heading"><div class="mini-label">Timing</div><h3>Timer behaviour</h3></div>
    ${settingsToggle('wcaInspection', 'WCA inspection', 'Start with a 15-second inspection countdown. More than 15 seconds adds +2; more than 17 seconds gives DNF.')}
    ${settingsToggle('voiceInspection', 'Voice inspection alerts', 'Announce the 8-second and 12-second inspection marks. Requires browser speech support.')}
    ${settingsToggle('beepInspection', 'Inspection beep alerts', 'Play short sound alerts at 8 and 12 seconds, alongside voice alerts if enabled.')}
    ${settingsToggle('hidePanelsWhenTiming', 'Zen mode during inspection and solving', 'Hide the top bar, event controls, averages, side panels and navigation while inspecting or solving. They return automatically when the solve ends.')}
    ${settingsToggle('hideTimerWhenSolving', 'Hide timer while solving', 'Hide the running time during a solve. The timer area stays tappable to stop or record splits.')}
    ${settingsSelect('decimals', 'Time precision', 'Choose how many decimal places to display.', [{value:2,label:'Hundredths · 12.34'},{value:3,label:'Milliseconds · 12.345'}])}
    ${settingsSelect('readyDelayMs', 'Ready hold delay', 'How long to hold before the timer turns ready.', [250,300,350,400,500,600,700].map(value=>({value,label:`${value} ms`})))}
    <section class="appearance-control-card text-size-card"><div class="appearance-card-heading"><div><strong>Timer text</strong><small>Adjust the timer's size and number style.</small></div></div>
    ${settingsSelect('timerSize', 'Timer font size', 'Scale the main timer without changing the surrounding layout.', [70,80,90,100,110,120,130].map(value=>({value,label:`${value}%`})))}
    ${settingsSelect('timerFont', 'Timer font style', 'Choose the number style used for the main timer.', [{value:'system',label:'System'},{value:'mono',label:'Monospaced'},{value:'rounded',label:'Rounded'}])}</section>
    <div class="settings-note"><strong>Inspection is optional.</strong><span>Leave it off for normal practice. When enabled, release after the first ready hold to begin inspection. During inspection, hold until READY appears, then release to start the solve.</span></div>
  </section>`;
  if (settingsSection === 'Bug support') return `<section class="settings-section bug-support-section">
    <div class="settings-section-heading"><div class="mini-label">Help & feedback</div><h3>Report a bug</h3></div>
    <section class="appearance-control-card bug-support-intro">
      <div class="bug-support-icon" aria-hidden="true">!</div>
      <div><strong>Found something broken?</strong><p>You do not need to write a long report. A few short lines are enough to help us find and fix most bugs.</p></div>
    </section>
    <section class="appearance-control-card bug-support-contact">
      <div class="appearance-card-heading"><div><strong>Email CubelySource support</strong><small>Send bug reports directly to the CubelySource team.</small></div></div>
      <a class="button primary bug-support-email" href="mailto:cubelysource@gmail.com?subject=CubelySource%20bug%20report&body=Page%3A%20%0AWhat%20I%20did%3A%20%0AWhat%20went%20wrong%3A%20%0ADevice%20%2F%20browser%3A%20">cubelysource@gmail.com <span aria-hidden="true">↗</span></a>
    </section>
    <section class="appearance-control-card bug-support-guide">
      <div class="appearance-card-heading"><div><strong>What should I include?</strong><small>Only include what you know. It is okay to leave details out.</small></div></div>
      <ul class="bug-support-tips">
        <li><strong>Where?</strong> Name the page, for example Timer or Stats.</li>
        <li><strong>What happened?</strong> One sentence is enough.</li>
        <li><strong>What did you expect?</strong> Tell us what should have happened.</li>
        <li><strong>Device (optional).</strong> Phone or computer and browser, if relevant.</li>
      </ul>
      <p class="bug-support-privacy">A screenshot can help, but is not required. Never include your password, login codes or private backup files.</p>
    </section>
    <section class="appearance-control-card bug-support-example">
      <div class="appearance-card-heading"><div><strong>Example of a good short report</strong><small>This is already enough detail to get started.</small></div></div>
      <pre class="bug-support-example-text">Page: Timer
What I did: Finished a solve.
Problem: The time did not appear in History.
Expected: The solve should be saved.
Device: Android · Chrome</pre>
      <button class="button ghost small" type="button" data-settings-copy-bug-example>Copy example</button>
    </section>
  </section>`;
  if (settingsSection === 'Appearance') return `<section class="settings-section">
    <div class="settings-section-heading"><div class="mini-label">Visuals</div><h3>Personalise your workspace</h3></div>
    <section class="appearance-tier appearance-tier-included">
      <div class="appearance-tier-heading"><div><strong>Included</strong><small>Text size, scramble display and seasonal colours.</small></div></div>
      ${generalFontSizeControl()}
      <section class="appearance-control-card christmas-theme-card">
        <div class="appearance-card-heading"><div><strong>Christmas theme</strong><small>A seasonal evergreen, cranberry and warm-gold colour palette.</small></div></div>
        <div class="christmas-theme-preview" aria-hidden="true"><span></span><span></span><span></span><i>✦</i></div>
        <div class="christmas-logo-preview"><img src="./christmas-logo.png" alt="" aria-hidden="true"><span>Christmas logo preview</span></div>
        ${settingsToggle('christmasTheme', 'Enable Christmas theme', 'Use the Christmas colours and the seasonal snowflake cube logo. Your choice is saved on this device.')}
      </section>
      <section class="appearance-control-card text-size-card"><div class="appearance-card-heading"><div><strong>Scramble text</strong><small>Choose a readable scramble size and layout.</small></div></div>
      ${settingsSelect('scrambleSize', 'Scramble font size', 'Adjust the scramble text without changing the rest of the interface.', [12,13,14,15,16,17,18,20,22].map(value=>({value,label:`${value} px`})))}
      ${settingsToggle('monoScramble', 'Monospaced scrambles', 'Use a fixed-width font so move notation lines up neatly.')}
      ${settingsToggle('autoScrambleSize', 'Auto-fit scramble text', 'Automatically reduce scramble text size when a long scramble needs more room.')}
      ${settingsSelect('scrambleAlign', 'Scramble alignment', 'Choose how scramble notation is aligned.', [{value:'left',label:'Left'},{value:'center',label:'Center'},{value:'right',label:'Right'}])}</section>
    </section>
    <section class="appearance-tier appearance-tier-plus">
      <div class="appearance-tier-heading"><div><strong>Plus</strong><small>More detailed control over colours, corners and app typeface.</small></div><span class="appearance-plus-tag">PLUS</span></div>
      ${appearanceControls()}
      ${globalFontControls()}
    </section>
  </section>`;
  const solves = data.solves.length, events = allPuzzleEvents().length, attempts = (data.algorithmAttempts || []).length;
  return `<section class="settings-section">
    <div class="settings-section-heading"><div class="mini-label">Your data</div><h3>Backup and storage</h3></div>
    <div class="settings-data-grid"><div><strong>${solves}</strong><small>Solves</small></div><div><strong>${events}</strong><small>Events</small></div><div><strong>${attempts}</strong><small>Algorithm attempts</small></div></div>
    <p class="sub"><strong>Your data stays in this browser on this device.</strong> It does not automatically sync between devices. Choose Export backup to download a copy, then Import backup on another device to transfer it. Keep the original backup somewhere safe.</p>
    <div class="toolbar settings-data-actions"><button class="button primary" type="button" data-settings-export>Export backup</button><button class="button" type="button" data-settings-import>Import backup</button></div>
    <div class="settings-note"><strong>Reset preferences only</strong><span>This restores the settings on this screen. It does not delete solves, sessions, events or algorithms.</span><button class="button small" type="button" data-settings-reset>Reset preferences</button></div>

  </section>`;
}
function settingsDialog(section = settingsSection) {
  settingsSection = SETTINGS_SECTIONS.includes(section) ? section : 'General';
  const modalElement = $('#modal');
  // Apply the wide Settings layout before modal() reveals the backdrop. This avoids
  // a one-frame 520px generic-dialog flash that looked like Settings randomly narrowed.
  modalElement.classList.remove('plus-info-modal', 'auth-modal');
  modalElement.classList.add('settings-modal');
  modal('Settings', `<div class="settings-tabs" role="tablist" aria-label="Settings categories">${SETTINGS_SECTIONS.map(item => `<button type="button" class="settings-tab ${settingsSection === item ? 'active' : ''}" data-settings-tab="${item}" role="tab" aria-selected="${settingsSection === item}" aria-controls="settingsPanel">${item}</button>`).join('')}</div><div id="settingsPanel" class="settings-panel-scroll" role="tabpanel" tabindex="0">${settingsContent()}</div><p class="settings-saved-note"><span class="settings-saved-dot"></span> Changes are saved automatically</p>`, '<button class="button primary" data-action="close">Done</button>');
  $('#settingsBtn')?.setAttribute('aria-expanded', 'true');
  if (typeof enhanceInfoTooltips === 'function') enhanceInfoTooltips($('#modal'));
}
function openSettings() {
  // Opening Settings is always allowed. Changes apply to the next solve where relevant.
  settingsDialog(settingsSection);
}
function applySettings() {
  window.CubelyI18n?.setLanguage(data.settings.language || 'en');
  const isPlus = hasPlusAccess();
  const accent = isPlus ? currentAccent() : DEFAULT_ACCENT;
  const radius = isPlus ? clampAppearanceValue(data.settings.cornerRadius, 0, 28, 5) : 5;
  const root = document.documentElement;
  const accentCss = `hsl(${accent.hue} ${accent.saturation}% ${accent.lightness}%)`;
  const containerLightness = Math.max(16, Math.min(36, Math.round(accent.lightness * 0.42)));
  const containerSaturation = Math.round(accent.saturation * 0.58);
  const secondaryHue = (accent.hue + 300) % 360;
  const onAccent = readableAccentText(hslToHex(accent.hue, accent.saturation, accent.lightness));
  root.style.setProperty('--accent', accentCss);
  root.style.setProperty('--accent-container', `hsl(${accent.hue} ${containerSaturation}% ${containerLightness}%)`);
  root.style.setProperty('--on-accent', onAccent);
  root.style.setProperty('--secondary', `hsl(${secondaryHue} ${Math.min(55, Math.max(20, accent.saturation))}% 78%)`);
  root.style.setProperty('--radius-scale', String((radius / 14).toFixed(3)));
  root.style.setProperty('--scramble-size', `${data.settings.scrambleSize || 14}px`);
  root.style.setProperty('--timer-scale', String((Number(data.settings.timerSize) || 100) / 100));
  root.style.setProperty('--font-scale', String((Number(data.settings.generalFontSize) || 100) / 100));
  root.style.setProperty('--app-font', hasPlusAccess() ? (APP_FONT_STACKS[data.settings.appFont] || APP_FONT_STACKS.inter) : APP_FONT_STACKS.inter);
  document.body.style.fontFamily = hasPlusAccess() ? (APP_FONT_STACKS[data.settings.appFont] || APP_FONT_STACKS.inter) : APP_FONT_STACKS.inter;
  root.style.setProperty('--timer-font', data.settings.timerFont === 'mono' ? 'ui-monospace,SFMono-Regular,Consolas,monospace' : data.settings.timerFont === 'rounded' ? 'ui-rounded,system-ui,sans-serif' : 'inherit');
  const globalFont = GLOBAL_FONT_OPTIONS.find(font => font.value === data.settings.globalFont) || GLOBAL_FONT_OPTIONS[0];
  document.body.style.fontFamily = isPlus ? globalFont.css : 'Inter,system-ui,-apple-system,\"Segoe UI\",sans-serif';
  document.body.classList.toggle('mono-scramble', !!data.settings.monoScramble);
  document.body.classList.toggle('auto-scramble-size', !!data.settings.autoScrambleSize);
  document.body.classList.toggle('hide-timer-display', !!data.settings.hideTimerWhenSolving && !!running);
  document.documentElement.classList.toggle('christmas-theme', data.settings.christmasTheme === true);
  window.CubelySourceSeasonalLogo?.apply(data.settings.christmasTheme === true);
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = data.settings.christmasTheme ? '#141a17' : '#171717';
  refreshAppearanceControls();
}

document.addEventListener('click', event => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const settingsButton = target.closest('#settingsBtn');
  if (settingsButton) {
    event.preventDefault();
    openSettings();
    return;
  }

  const tabButton = target.closest('[data-settings-tab]');
  if (tabButton) {
    event.preventDefault();
    settingsDialog(tabButton.dataset.settingsTab);
    return;
  }

  if (target.closest('[data-settings-plus-info]')) {
    openPlusDialog('Appearance customisation');
    return;
  }

  if (target.closest('[data-settings-copy-bug-example]')) {
    const example = 'Page: Timer\nWhat I did: Finished a solve.\nProblem: The time did not appear in History.\nExpected: The solve should be saved.\nDevice: Android · Chrome';
    if (typeof copyText === 'function') copyText(example);
    else toast('Copy is not available in this browser.');
    return;
  }

  if (target.closest('[data-settings-export]')) { exportBackup(); return; }
  if (target.closest('[data-settings-import]')) { $('#importFile')?.click(); return; }
  if (target.closest('[data-settings-reset]')) {
    data.settings = { ...SETTINGS_DEFAULTS };
    save();
    applySettings();
    settingsDialog(settingsSection);
    render();
    toast('Preferences restored to defaults.');
  }
});

// Range inputs update the look immediately. The final change event persists the values.
document.addEventListener('input', event => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  const range = target.closest('[data-setting-range]');
  if (range) {
    const key = range.dataset.settingRange;
    const bounds = { cornerRadius: [0, 28], accentHue: [0, 360], accentSaturation: [0, 100], accentLightness: [0, 100], generalFontSize: [85, 120] };
    if (!bounds[key]) return;
    data.settings[key] = clampAppearanceValue(range.value, bounds[key][0], bounds[key][1], SETTINGS_DEFAULTS[key]);
    applySettings();
    return;
  }
  const hexControl = target.closest('[data-setting-hex]');
  if (hexControl) {
    const hsl = hexToHsl(hexControl.value);
    if (!hsl) return;
    data.settings.accentHue = hsl.hue;
    data.settings.accentSaturation = hsl.saturation;
    data.settings.accentLightness = hsl.lightness;
    applySettings();
  }
});

document.addEventListener('change', event => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const range = target.closest('[data-setting-range]');
  if (range) {
    save();
    refreshAppearanceControls();
    const labels = { cornerRadius: 'Corner radius', accentHue: 'Accent hue', accentSaturation: 'Accent saturation', accentLightness: 'Accent brightness', generalFontSize: 'General font size' };
    toast(`${labels[range.dataset.settingRange] || 'Appearance'} saved.`);
    return;
  }
  const hexControl = target.closest('[data-setting-hex]');
  if (hexControl) {
    const hsl = hexToHsl(hexControl.value);
    if (!hsl) {
      refreshAppearanceControls();
      hexControl.value = hslToHex(currentAccent().hue, currentAccent().saturation, currentAccent().lightness);
      toast('Enter a valid 6-digit HEX colour, for example #B893B2.');
      return;
    }
    data.settings.accentHue = hsl.hue;
    data.settings.accentSaturation = hsl.saturation;
    data.settings.accentLightness = hsl.lightness;
    save();
    applySettings();
    hexControl.value = hslToHex(hsl.hue, hsl.saturation, hsl.lightness);
    toast('Accent colour saved.');
    return;
  }
  const control = target.closest('[data-setting]');
  if (!control) return;
  const key = control.dataset.setting;
  if (!(key in SETTINGS_DEFAULTS)) return;
  if (key === 'globalFont' && !hasPlusAccess()) return;
  let value = control.type === 'checkbox' ? control.checked : control.value;
  if (['decimals', 'readyDelayMs', 'scrambleSize', 'timerSize'].includes(key)) value = Number(value);
  data.settings[key] = value;
  save();
  applySettings();
  if (key === 'globalFont') {
    const preview = document.querySelector('[data-global-font-preview]');
    const font = GLOBAL_FONT_OPTIONS.find(item => item.value === value) || GLOBAL_FONT_OPTIONS[0];
    if (preview) preview.style.fontFamily = font.css;
  }
  if (!running && !inspecting) render();
  toast(`${control.closest('.settings-row, .settings-select-row')?.querySelector('strong')?.textContent || 'Setting'} saved.`);
});

applySettings();
updateMembershipStatus();

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#modalBackdrop')?.classList.contains('show')) closeModal();
});

;
/* 10-plus */
// CubelySource Plus is included with every signed-in account.
'use strict';

const PLUS_ALGORITHM_SETS = new Set(['COLL / ELL', 'CLL / EG']);

function isPlusAlgorithmSet(set) { return PLUS_ALGORITHM_SETS.has(String(set || '')); }
function plusGateCard(title, description, featureKey = '') {
  return `<section class="plus-gate-card"><div class="plus-gate-top"><span class="plus-gate-tag">★ CUBELYSOURCE PLUS</span><span class="badge">ACCOUNT FEATURE</span></div><h3>${safe(title)}</h3><p>${safe(description)}</p><div><button class="button small primary" type="button" data-action="open-plus" data-feature="${safe(featureKey)}">Sign in for Plus →</button></div></section>`;
}

function openPlusDialog() {
  if (hasPlusAccess()) {
    modal('CubelySource Plus', `<section class="plus-info-content">
      <span class="settings-plus-lock">INCLUDED WITH YOUR ACCOUNT</span>
      <h3>Every signed-in CubelySource account includes Plus.</h3>
      <p>All Plus features are unlocked as soon as you sign in. No subscription or purchase is required.</p>
      <div class="plus-feature-list">
        <span>★ Advanced statistics and solve analysis</span>
        <span>★ Advanced training analytics</span>
        <span>★ Specialist algorithm collections</span>
        <span>★ Custom appearance options</span>
      </div>
    </section>`, '<button class="button primary" data-action="close">Got it</button>');
    $('#modal').classList.add('plus-info-modal');
    return;
  }

  modal('CubelySource Plus', `<section class="plus-info-content">
    <span class="settings-plus-lock">FREE WITH AN ACCOUNT</span>
    <h3>Unlock every Plus feature by signing in.</h3>
    <p>Plus is included with every CubelySource account. Create an account or sign in to use the complete app. No payment is needed.</p>
  </section>`, '<button class="button ghost" data-action="close">Close</button><button class="button primary" type="button" data-auth-mode="signin">Sign in</button><button class="button" type="button" data-auth-mode="signup">Create account</button>');
  $('#modal').classList.add('plus-info-modal');
}

document.addEventListener('click', event => {
  const target = event.target instanceof Element ? event.target : null;
  const button = target?.closest('[data-action="open-plus"]');
  if (button) openPlusDialog();
});

;
/* 21-mobile-navigation */
/* Mobile navigation keeps the three most-used destinations within reach. */
(() => {
  function initMobileMenu() {
    const nav = document.getElementById('nav');
    if (!nav || nav.querySelector('.mobile-more-button')) return;
    const links = [...nav.querySelectorAll('a[data-tab]')];
    const secondary = links.filter(link => !['Timer', 'Stats', 'Practice'].includes(link.dataset.tab));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mobile-more-button';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', 'mobileMoreMenu');
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>More</span>';
    const menu = document.createElement('nav');
    menu.id = 'mobileMoreMenu';
    menu.className = 'mobile-more-menu';
    menu.setAttribute('aria-label', 'More pages');
    menu.hidden = true;
    secondary.forEach(link => {
      link.classList.add('mobile-secondary-link');
      const item = document.createElement('a');
      item.href = link.getAttribute('href');
      item.innerHTML = link.innerHTML;
      menu.append(item);
    });
    nav.append(button);
    document.body.append(menu);
    function close() {
      menu.hidden = true;
      button.setAttribute('aria-expanded', 'false');
    }
    button.addEventListener('click', () => {
      menu.hidden = !menu.hidden;
      button.setAttribute('aria-expanded', String(!menu.hidden));
    });
    document.addEventListener('click', event => {
      if (!menu.contains(event.target) && !button.contains(event.target)) close();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) { close(); button.focus(); }
    });
    const sync = () => button.classList.toggle('is-current', secondary.some(link => link.dataset.tab === document.body.dataset.page ||
      (link.dataset.tab === 'Practice' && ['Learn', 'Algorithms'].includes(document.body.dataset.page))));
    window.addEventListener('cubely:pagechange', () => { close(); sync(); });
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMobileMenu);
  else initMobileMenu();
})();

;
/* 08-events */
// COMMON: EVENTS — connects buttons and form inputs across all six HTML pages.
'use strict';

let timerSpaceKeyDown = false;

// EVENTS — connect buttons and inputs to the functions above; start the app.
// ----- Events ----------------------------------------------------------------
function actions(event) {
  // Navigation anchors use normal browser links to separate HTML pages.
  if (event.target.closest('#nav [data-tab]')) return;
  const button = event.target.closest('[data-action]'); if (!button) return;
  const action = button.dataset.action, id = button.dataset.id, index = Number(button.dataset.index);
  switch (action) {
    case 'replay-introduction': window.CubelySourceOnboarding?.open(); break;
    case 'context-info': {
      const title = button.dataset.title || 'More information';
      const copy = button.dataset.info || '';
      modal(title, `<p class=\"sub\">${safe(copy)}</p>`, '<button class=\"button primary\" data-action=\"close\">Got it</button>');
      break;
    }
    case 'import-choose-cstimer': closeModal(); $('#csTimerImportFile')?.click(); break;
    case 'import-choose-scrambles': {
      closeModal();
      if (window.CubelySourceChallenges?.isActive?.()) { toast('Daily Challenge uses its assigned scrambles.'); break; }
      if (timerIsBusy()) { toast('Finish or cancel the current timer state before importing scrambles.'); break; }
      if (!resetTimer()) break;
      window.CubelySourceScrambles?.setEngine('manual');
      scramble = '';
      render();
      requestAnimationFrame(() => { document.querySelector('.manual-scramble-import')?.scrollIntoView({behavior:'smooth',block:'center'}); document.querySelector('#manualScrambleImportInput')?.focus({preventScroll:true}); });
      toast('Manual scramble import is ready. Paste a list or choose a .txt/.csv file.');
      break;
    }
    case 'import-choose-backup': closeModal(); $('#importFile')?.click(); break;
    case 'toggle-event-menu': {
      if (timerIsBusy()) { toast('Finish or cancel the current timer state before changing events.'); break; }
      eventMenuOpen = !eventMenuOpen;
      render();
      if (eventMenuOpen) $('#eventMenu')?.querySelector('[data-action=\"puzzle\"]')?.focus();
      else $('#eventMenuToggle')?.focus();
      break;
    }
    case 'puzzle': setPuzzle(id); break;
    case 'custom-event-manager': closeEventMenu(); customEventManager(); break;
    case 'input-timer': setTimeInput(false); break;
    case 'input-typed': setTimeInput(true); break;
    case 'save-typed': saveTypedSolve(); break;
    case 'create-custom-event': createCustomEvent(); break;
    case 'delete-custom-event': deleteCustomEvent(id); break;
    case 'scramble': if (window.CubelySourceChallenges?.isActive?.()) { toast('Use the assigned scramble for this challenge.'); break; } else if (!timerIsBusy()) {
      if (pendingSolveRetry) {
        if (!resetTimer()) break;
        pendingSolveRetry = null;
        scramble = makeScramble();
        render();
        toast('Retry cancelled. A fresh scramble is ready.');
        break;
      }
      if (!resetTimer()) break;
      const manualMode = puzzleInfo().scrambleType !== 'other' && window.CubelySourceScrambles?.engine?.() === 'manual';
      scramble = nextScramble(); render();
      if (puzzleInfo().scrambleType === 'other') toast('Enter or paste the next scramble above.');
      else if (manualMode && !scramble) toast('No imported scrambles remain. Import another list.');
      else if (!scramble) toast('Generating a fresh practice scramble…');
    } else toast('Stop the timer first.'); break;
    case 'choose-manual-scramble-file': if (window.CubelySourceChallenges?.isActive?.()) toast('Daily Challenge uses its assigned scrambles.'); else if (!timerIsBusy()) $('#manualScrambleFile')?.click(); else toast('Finish or cancel the current timer state before importing scrambles.'); break;
    case 'import-manual-scrambles': {
      if (window.CubelySourceChallenges?.isActive?.()) { toast('Daily Challenge uses its assigned scrambles.'); break; }
      if (timerIsBusy()) { toast('Finish or cancel the current timer state before importing scrambles.'); break; }
      const field = $('#manualScrambleImportInput');
      if (!field) break;
      if (!resetTimer()) break;
      const result = window.CubelySourceScrambles?.importManual?.(data.puzzle, field.value);
      if (!result?.ok) { toast(result?.message || 'Could not import that scramble list.'); break; }
      scramble = makeScramble(); render();
      toast(`${result.count} scrambles imported. The first one is ready.`);
      break;
    }
    case 'clear-manual-scrambles': {
      if (window.CubelySourceChallenges?.isActive?.()) { toast('Daily Challenge uses its assigned scrambles.'); break; }
      if (timerIsBusy()) { toast('Finish or cancel the current timer state before clearing the list.'); break; }
      window.CubelySourceScrambles?.clearManual?.(data.puzzle);
      scramble = '';
      render();
      toast('Imported scramble list cleared.');
      break;
    }
    case 'apply-custom-scramble': { if (window.CubelySourceChallenges?.isActive?.()) { toast('Daily Challenge uses its assigned scrambles.'); break; } if (timerIsBusy()) { toast('Finish or cancel the current timer state before changing the scramble.'); break; } const field = $('#customScrambleInput'); if (!field) break; scramble = field.value.trim(); render(); toast(scramble ? 'Custom scramble applied.' : 'Scramble cleared.'); break; }
    case 'reset': resetTimer(); break;
    case 'save-solve': saveSolve(); break;
    case 'confirm-save': confirmSave(); break;
    case 'autosave-info': {
      const enabled = !!data.settings.autosave;
      const explanation = enabled
        ? 'ON · Finished solves are saved immediately on this device. You can change +2 or DNF afterwards.'
        : 'OFF · Finished solves are not added to History until you choose Save solve.';
      modal('Automatic saving', `<div class="settings-note"><strong>${enabled ? 'Automatic saving is on' : 'Automatic saving is off'}</strong><span>${explanation}</span></div>`, '<button class="button primary" data-action="close">Done</button>');
      break;
    }
    case 'toggle-autosave': data.settings.autosave = !data.settings.autosave; save(); render(); toast(data.settings.autosave ? 'Automatic saving is on. Finished solves go straight to History.' : 'Automatic saving is off. Use Save solve after each attempt.'); break;
    case 'smart-plan-create': createSmartPlan(); break;
    case 'metronome-toggle': if (metronomeTimer || metronomeStarting) stopMetronome(); else startMetronome(); break;
    case 'metronome-tap': tapMetronomeTempo(); break;
    case 'training-scramble': refreshTrainingScramble(button.dataset.kind); break;
    case 'trainer-rate': rateTrainerCase(button.dataset.rate); break;
    case 'last-penalty': { const s = data.solves[lastIndex]; if (s) { s.penalty = s.penalty === button.dataset.pen ? '' : button.dataset.pen; save(); render(); } break; }
    case 'history-penalty': { const solve = data.solves[index]; if (solve) { solve.penalty = solve.penalty === button.dataset.pen ? '' : button.dataset.pen; save(); renderHistoryResults(); } break; }
    case 'last-delete': if (lastIndex != null) { if (!confirm('Move this solve to Recently deleted?')) break; const [removed]=data.solves.splice(lastIndex,1); if(removed){data.deletedSolves=data.deletedSolves||[];data.deletedSolves.push({...removed,deletedAt:new Date().toISOString()});data.deletedSolves=data.deletedSolves.slice(-2000);} save(); clearTimerState(); render(); toast('Solve moved to Recently deleted.'); } break;
    case 'normal': if (window.CubelySourceChallenges?.isActive?.()) toast('Daily Challenge uses normal timing.'); else if (!timerIsBusy()) { mode = 'Normal'; render(); } else toast('Finish or cancel the current timer state first.'); break;
    case 'split': if (window.CubelySourceChallenges?.isActive?.()) toast('Daily Challenge uses normal timing.'); else if (!timerIsBusy()) { mode = 'Split'; render(); } else toast('Finish or cancel the current timer state first.'); break;
    case 'edit-goals': editGoals(); break;
    case 'save-goals': saveGoals(); break;
    case 'practice-view': navigatePracticeView(button.dataset.view); break;
    case 'practice-category': practiceCategory = button.dataset.category || 'All'; renderPracticeLibraryResults(); break;
    case 'random-drill': { const list = filteredDrills(); if (list.length) openDrill(list[Math.floor(Math.random() * list.length)].id); else toast('No exercises match the current filters.'); break; }
    case 'session-template': applySessionTemplate(button.dataset.template); break;
    case 'custom-session-new': customSessionForm(); break;
    case 'custom-session-edit': customSessionForm(id); break;
    case 'custom-session-save': saveCustomSession(id); break;
    case 'custom-session-start': startCustomSession(id); break;
    case 'custom-session-complete': completeCustomSession(id); break;
    case 'custom-session-delete': deleteCustomSession(id); break;
    case 'learn-track': learnTrack = button.dataset.track; learnLesson = null; render(); break;
    case 'learn-open': learnLesson = button.dataset.lesson; render(); window.scrollTo(0, 0); break;
    case 'learn-back': learnLesson = null; render(); break;
    case 'learn-done': data.learnProgress = data.learnProgress || {}; data.learnProgress[`${learnTrack}:${button.dataset.lesson}`] = true; save(); render(); break;
    case 'learn-next': { const ls = LEARN_TRACKS[learnTrack], i = ls.findIndex(x => x[0] === learnLesson); learnLesson = ls[Math.min(i + 1, ls.length - 1)][0]; render(); break; }
    case 'learn-prev': { const ls = LEARN_TRACKS[learnTrack], i = ls.findIndex(x => x[0] === learnLesson); learnLesson = ls[Math.max(i - 1, 0)][0]; render(); break; }
    case 'trainer-mode': trainerMode = button.dataset.mode; trainerCase = null; trainerOptions = []; trainerChoice = ''; trainerRevealed = false; render(); break;
    case 'trainer-start': case 'trainer-next': startTrainer(); break;
    case 'trainer-reveal': trainerRevealed = true; render(); break;
    case 'trainer-answer': if (!trainerChoice && trainerCase) { trainerChoice = id; const correct = id === trainerCase.id; recordTrainerAttempt(trainerCase, correct, trainerMode); data.reviewDates[trainerCase.id] = Date.now() + (correct ? 3 : 0) * 86400000; data.algorithmStatus[trainerCase.id] = correct ? 'Learned' : 'Learning'; save(); render(); } break;
    case 'copy-trainer': if (trainerCase) copyText(trainerCase.algs[0]); break;
    case 'drill': openDrill(id); break;
    case 'complete-drill': completeDrill(id); break;
    case 'focus-toggle': focusToggle(); break;
    case 'focus-finish': finishFocus(); break;
    case 'focus-reset': resetFocus(); break;
    case 'reveal': showAnswer = true; render(); break;
    case 'next-case': nextCase(); break;
    case 'rate': rateCase(button.dataset.rate); break;
    case 'copy-practice': if (practiceCase) copyText(practiceCase.algs[0]); break;
    case 'open-set': if (algCases.length) openSet(button.dataset.set); else toast('Wait for the algorithm import to finish.'); break;
    case 'retry-alg-import': loadAlgorithms(true); break;
    case 'import-expanded-algs': importExpandedAlgorithms(); break;
    case 'back-algs': algOpen = false; algSet = ''; history.replaceState(null, '', 'algorithms.html'); render(); break;
    case 'copy-alg': { const item = casesFor(algSet).find(x => x.id === id); if (item) copyText(item.algs[Number(button.dataset.variant || 0)]); break; }
    case 'mark-alg': changeStatus(id); break;
    case 'favorite': favorite(id); break;
    case 'add-alg': addAlgorithm(); break;
    case 'save-alg': saveAlgorithm(); break;
    case 'edit-solve': editSolve(index); break;
    case 'retry-solve': retrySolve(index); break;
    case 'retry-load-more': retryVisibleCount += 5; render(); break;
    case 'update-solve': updateSolve(index); break;
    case 'delete-solve': deleteSolve(index); break;
    case 'restore-solve': restoreSolve(Number(button.dataset.trashIndex)); break;
    case 'empty-trash': emptyTrash(); break;
    case 'import-cstimer': $('#csTimerImportFile')?.click(); break;
    case 'export-csv': exportSolvesCSV(); break;
    case 'clear-history': clearHistory(); break;
    case 'history-load-more': historyVisibleCount += 100; renderHistoryResults(); break;
    case 'trash-load-more': trashVisibleCount += 30; render(); break;
    case 'close': closeModal(); break;
  }
}

// Close the event list when the user taps anywhere outside it. The panel is removed
// directly so the outside control still receives its normal click.
document.addEventListener('pointerdown', event => {
  if (!eventMenuOpen || event.target.closest('.event-picker')) return;
  closeEventMenu();
});

$('#nav').addEventListener('click', actions);
// The shared Introduction button opens the cinematic introduction (wired by js/15-cinematic-onboarding.js).
$('#app').addEventListener('click', actions);
$('#modal').addEventListener('click', actions);
$('#app').addEventListener('pointerdown', e => {
  const surface = e.target.closest('#timerSurface');
  if (!surface || (e.button != null && e.button !== 0)) return;
  e.preventDefault();
  try { surface.setPointerCapture(e.pointerId); } catch {}
  pressStart();
});
$('#app').addEventListener('pointerup', pressEnd);
$('#app').addEventListener('pointercancel', cancelTimerHold);
// Once the timer is green, a small finger movement must not turn into a page scroll.
$('#app').addEventListener('touchmove', e => {
  if (ready && e.target.closest('#timerSurface')) e.preventDefault();
}, { passive: false });
window.addEventListener('blur', cancelTimerHold);
$('#app').addEventListener('keydown', e => {
  if (e.target.id === 'manualTime' && e.key === 'Enter' && !e.repeat) { e.preventDefault(); saveTypedSolve(); }
});
$('#app').addEventListener('input', e => {
  if (e.target.id === 'manualTime') {
    manualDraft = e.target.value;
    const preview = $('#manualPreview'); if (preview) preview.textContent = typedPreview();
    return;
  }
  if (e.target.id === 'algSearch') {
    algSearch = e.target.value; const pos = e.target.selectionStart;
    const list = $('.algorithm-list'); if (list) list.innerHTML = algorithmList().map(algorithmCard).join('') || '<div class="empty">No matches.</div>';
    $('#algSearch')?.focus(); $('#algSearch')?.setSelectionRange(pos, pos);
  }
  if (e.target.id === 'practiceSearch') {
    practiceQuery = e.target.value;
    renderPracticeLibraryResults();
  }
  if (e.target.id === 'historySearch') {
    historySearch = e.target.value; historyVisibleCount = 100;
    renderHistoryResults();
  }
});
$('#app').addEventListener('change', e => {
  if (e.target.id === 'scrambleSourceSelect') {
    const select = e.target;
    const source = select.value;
    const currentSource = window.CubelySourceScrambles?.engine?.() || 'wca-like';
    if (source === currentSource) return;
    if (timerIsBusy() || window.CubelySourceChallenges?.isActive?.()) {
      select.value = currentSource;
      toast(window.CubelySourceChallenges?.isActive?.() ? 'Daily Challenge uses its assigned scrambles.' : 'Finish or cancel the current timer state before changing scramble sources.');
      return;
    }
    if (!resetTimer()) {
      select.value = currentSource;
      return;
    }
    window.CubelySourceScrambles?.setEngine(source);
    scramble = makeScramble();
    render();
    toast(source === 'wca-like'
      ? 'cubing.js scrambles are for practice, not official WCA competition sets.'
      : (scramble ? 'Manual import selected. Your next imported scramble is ready.' : 'Manual import selected. Paste a list or choose a .txt/.csv file.'));
    return;
  }
  if (e.target.id === 'manualScrambleFile') {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (window.CubelySourceChallenges?.isActive?.()) { toast('Daily Challenge uses its assigned scrambles.'); return; }
    if (timerIsBusy()) { toast('Finish or cancel the current timer state before importing scrambles.'); return; }
    if (!resetTimer()) return;
    const importEventId = data.puzzle;
    file.text().then(text => {
      if (timerIsBusy() || data.puzzle !== importEventId || window.CubelySourceChallenges?.isActive?.()) {
        toast('Import cancelled because the timer or selected event changed.');
        return;
      }
      const result = window.CubelySourceScrambles?.importManual?.(importEventId, text);
      if (!result?.ok) { toast(result?.message || 'Could not import that file.'); return; }
      scramble = makeScramble();
      render();
      toast(`${result.count} scrambles imported from ${file.name}. The first one is ready.`);
    }).catch(error => {
      console.warn('Could not read the scramble list file:', error);
      toast('Could not read that file. Try a plain .txt or .csv file.');
    });
    return;
  }
  if (e.target.matches('[data-custom-task]')) {
    const session = data.customTrainingSessions.find(x => x.id === e.target.dataset.customTask);
    const task = session?.tasks[Number(e.target.dataset.taskIndex)];
    if (task) {
      task.done = e.target.checked;
      save();
      const activePanel = e.target.closest('.custom-active');
      const badge = activePanel?.querySelector('.section-head .badge');
      if (badge) badge.textContent = `${session.tasks.filter(item => item.done).length}/${session.tasks.length}`;
    }
  }
  if (e.target.id === 'algFilter') { algFilter = e.target.value; render(); }
  if (e.target.id === 'practiceDifficulty') { practiceDifficulty = e.target.value; renderPracticeLibraryResults(); }
  if (e.target.id === 'practiceSet') { practiceSet = e.target.value; practiceCase = null; showAnswer = false; render(); }
  if (e.target.id === 'trainerSet') { trainerSet = e.target.value; trainerCase = null; trainerOptions = []; trainerChoice = ''; render(); }
  if (e.target.id === 'trainerFilter') { trainerFilter = e.target.value; trainerCase = null; trainerChoice = ''; render(); }
  if (e.target.id === 'statsRange') {
    const keepFocus = document.activeElement === e.target;
    const openSections = [...document.querySelectorAll('#app .stats-fold[open][data-stats-fold]')]
      .map(section => section.dataset.statsFold);
    statsRange = e.target.value;
    render();
    openSections.forEach(key => {
      const section = [...document.querySelectorAll('#app .stats-fold[data-stats-fold]')]
        .find(item => item.dataset.statsFold === key);
      if (section) section.open = true;
    });
    const nextRange = document.querySelector('#app #statsRange');
    if (keepFocus) nextRange?.focus({ preventScroll: true });
    requestAnimationFrame(() => { if (PAGE_NAME === 'Stats') drawChart(); });
  }
  if (e.target.id === 'focusStep') focusStep = e.target.value;
  if (e.target.id === 'smartPlanLevel') { data.trainingPreferences = { ...(data.trainingPreferences || {}), level: e.target.value }; save(); }
  if (e.target.id.startsWith('metronomeBpm')) setMetronomeBpm(e.target.value);
  if (e.target.id === 'focusLength') {
    if (focusStarted) { toast('Finish or reset the session first.'); e.target.value = focusMinutes; return; }
    focusMinutes = Number(e.target.value); focusLeft = focusMinutes * 60; if ($('#focusClock')) $('#focusClock').textContent = clock(focusLeft);
  }
});
document.addEventListener('input', e => {
  if (e.target.id.startsWith('metronomeBpm')) { metronomeBpm = Number(e.target.value) || 80; updateMetronomeControls(); }
});
$('#modal').addEventListener('change', e => {
  if (e.target.id.startsWith('metronomeBpm')) setMetronomeBpm(e.target.value);
  if (e.target.matches('.drill-task-checkbox')) updateDrillProgress();
  if (e.target.id === 'customEventType') {
    const splits = $('#customEventSplits');
    if (splits) splits.checked = e.target.value === '3x3';
  }
});
$('#modalBackdrop').addEventListener('click', e => { if (e.target.id === 'modalBackdrop') closeModal(); });
$('#exportBtn')?.addEventListener('click', exportBackup);
$('#importBtn')?.addEventListener('click', openImportMenu);
$('#csTimerImportFile')?.addEventListener('change', e => { if (e.target.files[0]) importCsTimerFile(e.target.files[0]); e.target.value = ''; });
$('#importFile')?.addEventListener('change', e => { if (e.target.files[0]) importBackup(e.target.files[0]); e.target.value = ''; });
document.addEventListener('keydown', e => {
  if ($('#modalBackdrop').classList.contains('show')) return;
  if (e.key === 'Escape' && eventMenuOpen) { closeEventMenu(); $('#eventMenuToggle')?.focus(); e.preventDefault(); return; }
  const focusedTimer = document.activeElement?.id === 'timerSurface';
  if (['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName) && !focusedTimer) return;
  if (!data.settings.keyboardShortcuts) return;
  if (tab === 'Timer' && e.code === 'Space' && !manualEntryActive()) {
    e.preventDefault();
    if (e.repeat || timerSpaceKeyDown) return;
    timerSpaceKeyDown = true;
    pressStart('keyboard');
    return;
  }
  if (tab !== 'Timer' || timerIsBusy()) return;
  if (e.key.toLowerCase() === 'n' && !e.ctrlKey && !e.altKey && !e.metaKey) { e.preventDefault(); if (resetTimer()) { scramble = nextScramble(); render(); } return; }
  if (e.altKey && ['ArrowUp', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    const events = allPuzzleEvents(), current = events.findIndex(item => item.id === data.puzzle);
    const next = (current + (e.key === 'ArrowDown' ? 1 : -1) + events.length) % events.length;
    setPuzzle(events[next].id); return;
  }
  if (e.ctrlKey && e.shiftKey && ['Digit1', 'Digit2', 'Digit3', 'Numpad1', 'Numpad2', 'Numpad3'].includes(e.code) && lastIndex != null) {
    const digit = e.code.endsWith('1') ? '1' : e.code.endsWith('2') ? '2' : '3';
    const solve = data.solves[lastIndex];
    solve.penalty = digit === '1' ? '' : digit === '2' ? '+2' : 'DNF';
    save(); render();
  }
});
document.addEventListener('keyup', e => {
  if (e.code !== 'Space') return;
  const wasTimerSpace = timerSpaceKeyDown;
  timerSpaceKeyDown = false;
  if (tab !== 'Timer' || !wasTimerSpace || !data.settings.keyboardShortcuts) return;
  e.preventDefault();
  pressEnd();
});
window.addEventListener('blur', () => { timerSpaceKeyDown = false; });
window.addEventListener('resize', () => { if (tab === 'Stats') drawChart(); });
document.addEventListener('toggle', event => {
  if (event.target.matches?.('details.stats-fold') && event.target.open && PAGE_NAME === 'Stats') requestAnimationFrame(drawChart);
  if (event.target.matches?.('details.history-trash')) historyTrashOpen = event.target.open;
}, true);

// Start the app and load algorithms in the background; the cinematic introduction handles first visit.
initializeAchievementState();
save();
render();
if (window.CubelySourceDataWarning?.type === 'solve-limit') {
  const warning = window.CubelySourceDataWarning;
  toast(`Large history detected: only the newest ${warning.retainedCount.toLocaleString()} of ${warning.sourceCount.toLocaleString()} solves were loaded. Keep your original backup.`);
}
// The cinematic introduction now owns the first-visit experience.
loadAlgorithms();
navigator.storage?.persist?.().catch(() => {});
if (false && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js?v=1.1.9-typedtimes1', { updateViaCache: 'none' })
    .then(registration => registration.update().catch(() => {}))
    .catch(() => {});
}

;
/* 13-seasonal-logo */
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

;
/* 14-nav-motion */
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
    'index.html': 'Timer', 'stats.html': 'Stats', 'practice.html': 'Practice',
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

;
/* 15-cinematic-onboarding */
/* CubelySource 1.1.4 prototype — live first-visit cinematic introduction. */
(() => {
  'use strict';
  const KEY = 'cubelysource_cinematic_intro_seen_115';
  const ALLOWED = new Set(['index.html', 'stats.html', 'practice.html', 'history.html', 'algorithms.html', 'learn.html']);

  function seen() {
    if (window.name === KEY) return true; // Per-tab fallback when browser storage is blocked.
    let stored = false;
    try { stored = localStorage.getItem(KEY) === '1'; } catch (_) {}
    if (stored) return true;
    try { return sessionStorage.getItem(KEY) === '1'; } catch (_) { return false; }
  }
  function returnTarget() {
    const path = location.pathname.split('/').pop() || 'index.html';
    const page = ALLOWED.has(path) ? path : 'index.html';
    return `${page}${location.search}${location.hash}`;
  }
  function introductionUrl() {
    return `./introduction.html?return=${encodeURIComponent(returnTarget())}`;
  }
  function open() { location.href = introductionUrl(); }

  window.CubelySourceOnboarding = { open, seen };
  const button = document.getElementById('welcomeGuideBtn');
  button?.addEventListener('click', event => {
    event.preventDefault();
    open();
  });

  // First-visit redirect runs in each app page's <head>, before the app can flash.
  // Keeping it out of the deferred bundle avoids a second competing redirect.
})();

;
/* 16-selection-motion */
/* CubelySource 1.1.4 — shared sliding selection indicators for app controls. */
(() => {
  'use strict';
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const GROUPS = '.seg, .settings-tabs, .auth-mode-switch, .practice-categories';
  const ITEM = ':scope > button, :scope > a';
  const capturedOrigins = new Map();

  function itemsFor(group) {
    return [...group.querySelectorAll(ITEM)];
  }
  function selectedFor(items) {
    return items.find(item => item.classList.contains('active') || item.getAttribute('aria-selected') === 'true' || item.getAttribute('aria-pressed') === 'true');
  }
  function groupKey(group) {
    // Explicit keys survive #app.innerHTML replacement; class-based fallback handles other controls.
    if (group.dataset.motionKey) return `key:${group.dataset.motionKey}`;
    const own = [...group.classList].filter(name => name !== 'has-selection-motion').sort().join('.');
    const parent = [...(group.parentElement?.classList || [])].sort().join('.');
    const grand = [...(group.parentElement?.parentElement?.classList || [])].sort().join('.');
    return `${own}|${parent}|${grand}`;
  }
  function geometryFor(group, element) {
    const groupRect = group.getBoundingClientRect();
    const rect = element.getBoundingClientRect();
    return {
      x: rect.left - groupRect.left - group.clientLeft + group.scrollLeft,
      y: rect.top - groupRect.top - group.clientTop + group.scrollTop,
      width: rect.width,
      height: rect.height
    };
  }
  function applyGeometry(indicator, geometry) {
    indicator.style.width = `${geometry.width}px`;
    indicator.style.height = `${geometry.height}px`;
    indicator.style.transform = `translate3d(${geometry.x}px, ${geometry.y}px, 0)`;
  }
  function ensureIndicator(group) {
    let indicator = group.querySelector(':scope > .selection-motion-indicator');
    let created = false;
    if (!indicator) {
      indicator = document.createElement('span');
      indicator.className = 'selection-motion-indicator';
      indicator.setAttribute('aria-hidden', 'true');
      group.prepend(indicator);
      created = true;
    }
    group.classList.add('has-selection-motion');
    return { indicator, created };
  }
  function update(group, animate = true) {
    if (!group.isConnected) return;
    const items = itemsFor(group);
    const selected = selectedFor(items);
    const { indicator, created } = ensureIndicator(group);
    if (!selected) { indicator.style.opacity = '0'; return; }
    const target = geometryFor(group, selected);
    const key = groupKey(group);
    const captured = created ? capturedOrigins.get(key) : null;

    if (created && captured && !reduceMotion) {
      // The old control was replaced by render(). Begin at its actual on-screen position,
      // then glide to the new selected item. This prevents the top-left "teleport" effect.
      capturedOrigins.delete(key);
      indicator.style.transition = 'none';
      applyGeometry(indicator, captured);
      indicator.style.opacity = '1';
      void indicator.offsetWidth;
      requestAnimationFrame(() => {
        if (!indicator.isConnected) return;
        indicator.style.transition = '';
        applyGeometry(indicator, target);
      });
    } else if (created || !group.dataset.motionInitialized || !animate || reduceMotion) {
      // A first paint should place the highlight directly beneath the selected control.
      // Never animate a new indicator from (0,0).
      indicator.style.transition = 'none';
      applyGeometry(indicator, target);
      indicator.style.opacity = '1';
      void indicator.offsetWidth;
      indicator.style.transition = '';
    } else {
      applyGeometry(indicator, target);
      indicator.style.opacity = '1';
    }
    group.dataset.motionInitialized = 'true';
  }
  function refreshAll(animate = true) {
    document.querySelectorAll(GROUPS).forEach(group => update(group, animate));
  }

  // Capture the current indicator before delegated click handlers re-render the control.
  document.addEventListener('click', event => {
    const group = event.target.closest(GROUPS);
    if (!group) return;
    const indicator = group.querySelector(':scope > .selection-motion-indicator');
    if (indicator) {
      const rect = indicator.getBoundingClientRect();
      const groupRect = group.getBoundingClientRect();
      const key = groupKey(group);
      capturedOrigins.set(key, {
        x: rect.left - groupRect.left - group.clientLeft + group.scrollLeft,
        y: rect.top - groupRect.top - group.clientTop + group.scrollTop,
        width: rect.width,
        height: rect.height
      });
      const originalGroup = group;
      requestAnimationFrame(() => {
        // In-place controls update in this frame, so their capture can be discarded immediately.
        // If render() replaced the group, MutationObserver's queued update needs one frame to
        // consume the captured geometry on the replacement before it is cleaned up.
        if (originalGroup.isConnected) capturedOrigins.delete(key);
        else requestAnimationFrame(() => capturedOrigins.delete(key));
      });
    }
    requestAnimationFrame(() => { if (group.isConnected) update(group, true); });
  }, true);

  const pending = new Set();
  let flushQueued = false;
  function queueGroups(groups) {
    groups.forEach(group => pending.add(group));
    if (flushQueued) return;
    flushQueued = true;
    requestAnimationFrame(() => {
      flushQueued = false;
      const batch = [...pending]; pending.clear();
      batch.forEach(group => update(group, true));
    });
  }
  const observer = new MutationObserver(records => {
    const groups = new Set();
    for (const record of records) {
      if (record.type === 'childList' && ![...record.addedNodes, ...record.removedNodes].some(node => node.nodeType === 1)) continue;
      const node = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      const group = node?.matches?.(GROUPS) ? node : node?.closest?.(GROUPS);
      if (group) groups.add(group);
      if (record.type === 'childList' && node?.querySelectorAll) node.querySelectorAll(GROUPS).forEach(item => groups.add(item));
    }
    if (groups.size) queueGroups(groups);
  });
  observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-selected', 'aria-pressed'] });
  window.addEventListener('resize', () => refreshAll(false), { passive: true });
  refreshAll(false);
})();

;
/* 17-page-motion */
/* CubelySource 1.1.4 prototype — consistent page arrival transition. */
(() => {
  'use strict';
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const apply = () => document.body?.classList.add('cubely-page-arrive');
  if (document.body) apply();
  else document.addEventListener('DOMContentLoaded', apply, { once: true });
})();

