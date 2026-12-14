(() => {
  'use strict';
  if (globalThis.OraclePlaybackLifecycle) return;

  // Ownership only: no clock, progress, timeline or educational state lives here.
  const definitions = {
    'buffer-cache': [['buffer-cache-io'], '#bufferPlay'],
    'nested-loops': [['nested-loops-join'], '#nestedPlay'],
    'premium-hash': [['hash-join-premium'], '#premiumHashPlay'],
    'sort-merge-join': [['sort-merge-join'], '[data-action="play"]'],
    comparison: [['comparison', 'premium-join-comparison'], '#comparisonPlay'],
    'workarea-temp': [['pga-workareas-temp'], '#workareaPlay'],
    'optimizer-cardinality': [['optimizer-cardinality'], '#optimizerPlay'],
    intelligence: [['intelligence'], '#diagnosticsPlay'],
    'performance-what-if': [['performance-what-if'], '#whatifPlay'],
    'ai-internals': [['ai-internals', 'ai-vector-search', 'hybrid-vector-search', 'select-ai-flow', 'rag-architecture', 'agentic-workflows'], '#aiPlay'],
    architecture: [['architecture-explorer', 'architecture-retail', 'architecture-finance', 'architecture-operations'], '[data-architecture-action="play"]'],
    hash: [['hashjoin'], '#hashPlay'],
    'legacy-join': [['simulador'], '#autoPlay'],
    'legacy-engine': [['internals'], '#enginePlay'],
    ...Object.fromEntries((globalThis.oracleMasterReleaseCatalog?.active()||[]).map(m=>[m.context,[[m.id,...m.variants.map(v=>v.route)],'[data-action="play"]']])),
    ...Object.fromEntries((globalThis.oracleExpertReleaseCatalog?.active()||[]).map(m=>[m.context,[[m.id,...m.variants.map(v=>v.route)],'[data-action="play"]']]))
  };
  const routeOwners = new Map(Object.entries(definitions).flatMap(([id, [routes]]) => routes.map(route => [route, id])));
  const entries = new Map();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let presentation = null;
  let pageSuspended = false;
  let lastHash = location.hash;
  const owner = () => presentation || routeOwners.get(location.hash.slice(1)) || null;
  const isActive = id => !pageSuspended && !document.hidden && !reduced.matches && entries.has(id) && owner() === id;
  function pauseExcept(id) {
    for (const [key, entry] of entries) {
      if (key !== id && entry.getState?.().playing) entry.pause();
    }
  }
  function navigationChanged() {
    // pushState, hashchange and popstate can report the same navigation.
    if (lastHash !== location.hash) {
      lastHash = location.hash;
      if (presentation) globalThis.OraclePresentationMode?.close();
      // A route change always pauses, including another variant of the same lab.
      pauseExcept(null);
    }
  }
  function register({ id, root, getState, pause }) {
    if (!definitions[id] || !root || typeof pause !== 'function') return;
    entries.set(id, { root, getState, pause });
    if (!isActive(id) && getState?.().playing) pause();
  }
  function requestPlay(id) {
    navigationChanged();
    if (!isActive(id)) return false;
    // A/B tracks belong to one entry and retain their existing pair controller.
    pauseExcept(id);
    return true;
  }
  function enterPresentation(id) {
    if (!entries.has(id)) return false;
    navigationChanged();
    pauseExcept(null);
    presentation = id;
    return true;
  }
  function exitPresentation() {
    pauseExcept(null);
    presentation = null;
  }
  document.addEventListener('click', event => {
    const button = event.target.closest?.('button');
    if (!button || button.disabled || presentation) return;
    for (const [id, entry] of entries) {
      if (!entry.root.contains(button) || !button.matches(definitions[id][1])) continue;
      if (!definitions[id][0].includes(location.hash.slice(1))) {
        // Explicit Play in an embedded lab activates its route before playback.
        history.pushState({ playbackContext: id }, '', `#${definitions[id][0][0]}`);
        window.dispatchEvent(new CustomEvent('academy:route-change'));
      }
      break;
    }
  }, true);
  for (const type of ['hashchange', 'popstate', 'academy:route-change']) window.addEventListener(type, navigationChanged);
  window.addEventListener('pagehide', () => { pageSuspended = true; pauseExcept(null); });
  window.addEventListener('pageshow', () => { pageSuspended = false; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseExcept(null); });
  reduced.addEventListener('change', () => { if (reduced.matches) pauseExcept(null); });
  globalThis.OraclePlaybackLifecycle = Object.freeze({
    register, requestPlay, isActive, navigationChanged, enterPresentation, exitPresentation,
    getState: () => ({ active: owner(), presentation, registered: [...entries.keys()] })
  });
})();
