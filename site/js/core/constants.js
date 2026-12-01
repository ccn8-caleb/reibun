// App-wide constants.

export const APP_NAME = { ja: '例文', en: 'Reibun' };

export const STORAGE_KEYS = {
  LANG: 'reibun_lang',
  THEME: 'reibun_theme',
  LIBRARY: 'reibun_library', // saved sentences (c8/breakdown/library.js derives it from storagePrefix)
  VIEW: 'reibun_view', // Breakdown display toggles
  DRAFT: 'reibun_draft', // last text in the Breakdown box
  HIGHLIGHT: 'reibun_highlight', // Highlighter passage and marks
  DRILL: 'reibun_drill', // ★ drill settings (source, levels, mode)
  DRILL_ROUND: 'reibun_drill_round', // the round in progress (sessionStorage: this tab only)
};


