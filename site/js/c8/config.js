// Reibun's settings for the shared concatn8 modules (site/js/c8/, copied from
// ccn8-caleb/concatn8-modules). This file is Reibun's own: copying a new release of the
// modules never touches it. Every field is required.

import { BUILD } from '../core/version.js';

export default {
  // localStorage keys: reibun_lang, reibun_theme (unchanged from before the modules).
  storagePrefix: 'reibun',
  defaultLang: 'ja',
  // <meta name="theme-color"> for each theme.
  themeColor: { light: '#ffffff', dark: '#0f172a' },
  serviceWorker: new URL('../../sw.js', import.meta.url),
  // japanese/dict.js: JMdict shards built at deploy (site/dict/), versioned per build.
  dict: { url: new URL('../../dict/', import.meta.url), version: BUILD },
};
