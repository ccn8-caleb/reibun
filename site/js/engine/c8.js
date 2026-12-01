// Reibun's engine, registered with the shared breakdown code (c8/breakdown/: display,
// threads, logic chart, Grammar and Library pages). Import this before using any of it;
// pages/render.js does. Pure, so the Node tests import it too.

import { useEngine } from '../c8/breakdown/engine.js';
import { escapeHtml as esc } from '../c8/web-core/util.js';
import { PATTERNS, GROUPS, LEVELS, LOGIC, PATTERN_BY_ID, LOGIC_BY_ID, LEVEL_NAMES, visiblePatterns } from './patterns.js';
import { ROLES, CONNECTORS } from './roles.js';
import { KINDS, rubyParts } from './tokens.js';
import { summarize } from './conjugation.js';

// A word with furigana over its kanji.
export function rubyHtml(surface, reading) {
  return rubyParts(surface, reading)
    .map((p) => (p.rt ? `<ruby>${esc(p.text)}<rt>${esc(p.rt)}</rt></ruby>` : esc(p.text)))
    .join('');
}

useEngine({
  PATTERNS,
  GROUPS,
  LEVELS,
  LOGIC,
  PATTERN_BY_ID,
  LOGIC_BY_ID,
  LEVEL_NAMES,
  visiblePatterns,
  ROLES,
  CONNECTORS,
  KINDS,
  summarize,
  join: (tokens) => tokens.map((t) => t.surface).join(''),
  wordHtml: (tok) => rubyHtml(tok.surface, tok.reading),
});
