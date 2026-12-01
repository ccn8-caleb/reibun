// Reibun's settings for the shared concatn8 modules (site/js/c8/, copied from
// ccn8-caleb/concatn8-modules). This file is Reibun's own: copying a new release of the
// modules never touches it. The fields a module reads are required.

import { APP_VERSION, BUILD, BUILD_DATE, CHANGELOG_URL } from '../core/version.js';

export default {
  // localStorage keys: reibun_lang, reibun_theme, reibun_seen_version (unchanged from
  // before the modules).
  storagePrefix: 'reibun',
  defaultLang: 'ja',
  // <meta name="theme-color"> for each theme.
  themeColor: { light: '#ffffff', dark: '#0f172a' },
  serviceWorker: new URL('../../sw.js', import.meta.url),
  // japanese/dict.js: JMdict shards built at deploy (site/dict/), versioned per build.
  dict: { url: new URL('../../dict/', import.meta.url), version: BUILD },
  // breakdown/: sentences are Japanese; saved sentences keep { ja, en } in the backup
  // ("app": "reibun") and in reibun_library.
  breakdown: { app: 'reibun', name: 'Reibun', lang: 'ja', fields: { text: 'ja', tr: 'en' } },
  // shell/hub.js: the header, tab bar, Data panel frame and version footer.
  shell: {
    name: 'Reibun',
    pickerId: 'reibun',
    // The nav, in order. To add a tool, add it here and create <file> with the same header slots.
    pages: [
      { id: 'breakdown', ja: '文の分析', en: 'Breakdown', tipJa: '文を語・文節・役割・文法に分解', tipEn: 'Break a sentence into words, phrases, roles and grammar', file: 'index.html', icon: 'breakdown' },
      { id: 'grammar', ja: '文法', en: 'Grammar', tipJa: '文法パターン一覧と例文', tipEn: 'Grammar patterns with examples', file: 'grammar.html', icon: 'dictionary' },
      { id: 'highlight', ja: '読解', en: 'Reading', tipJa: '文章に印を付けて、問題に答える', tipEn: 'Mark up a passage and answer questions about it', file: 'highlight.html', icon: 'highlighter' },
      { id: 'drill', ja: '★ドリル', en: '★ Drill', tipJa: '語の並べ替え（★問題）', tipEn: 'JLPT-style word ordering (★ questions)', file: 'drill.html', icon: 'drill' },
      { id: 'library', ja: '例文帳', en: 'Library', tipJa: '保存した例文', tipEn: 'Your saved sentences', file: 'library.html', icon: 'library' },
    ],
    version: { app: APP_VERSION, build: BUILD, date: BUILD_DATE, changelog: CHANGELOG_URL },
    credits: [
      { ja: '辞書データ', en: 'Dictionary data', html: '<a href="https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project" target="_blank" rel="noopener noreferrer">JMdict</a> © <a href="https://www.edrdg.org/edrdg/licence.html" target="_blank" rel="noopener noreferrer">EDRDG, CC BY-SA 4.0</a>' },
      { ja: '例文', en: 'Example sentences', html: '<a href="https://tatoeba.org" target="_blank" rel="noopener noreferrer">Tatoeba</a> (<a href="https://creativecommons.org/licenses/by/2.0/fr/" target="_blank" rel="noopener noreferrer">CC BY 2.0 FR</a>)' },
      { ja: '形態素解析', en: 'Morphological analysis', html: '<a href="https://github.com/takuyaa/kuromoji.js" target="_blank" rel="noopener noreferrer">kuromoji.js</a> (Apache-2.0) · IPADIC' },
    ],
  },
};
