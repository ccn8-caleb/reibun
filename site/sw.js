// Reibun's service worker: the shared concatn8 one (js/c8/sw/core.js), network-first
// with an offline cache.
//
// CI replaces VERSION and PRECACHE at deploy time (`bh static stamp`). Locally they stay
// as below and pages are cached as they are visited.
//
// The tokenizer dictionary (kuromoji/dict/*.dat.gz, ~18 MB) never changes for a given
// kuromoji release, so it is cache-first in its own cache that survives deploys. Bump
// the cache name when the pinned kuromoji version changes.

const VERSION = 'dev';
const PRECACHE = [];
importScripts('js/c8/sw/core.js');
c8ServiceWorker({
  name: 'reibun',
  version: VERSION,
  precache: PRECACHE,
  cacheFirst: [{ cache: 'reibun-kuromoji-0.1.2', match: (url) => url.pathname.includes('/kuromoji/dict/') }],
});
