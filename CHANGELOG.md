# Changelog

Versions follow [semver](https://semver.org/). The version lives in
`site/js/core/version.js`; every release needs an entry here (CI checks it). Each
deploy also carries a build id (commit hash), shown next to the version in the app.

**Numbering (from 0.2.0):** every release bumps the patch number (0.2.1, 0.2.2, …,
0.2.15 is fine). The minor number only moves for a milestone called out on purpose.

## [0.2.16] — 2026-12-01 — Main features tested offline

Nothing changes on screen. The browser tests' offline check now uses Breakdown, the drill and Highlight once online, then again with the network off, so it checks that the main features work offline and not only that the pages open. Takes concatn8-modules 0.1.9's copy of the tests.

## [0.2.15] — 2026-12-01 — Deploy after a tested release

Nothing changes on screen. 0.2.14 reached master but didn't deploy: when the browser tests were skipped because development had already passed the same code, GitHub skipped the deploy job too. The deploy job now runs whenever the build succeeds. This release deploys 0.2.14's changes.

## [0.2.14] — 2026-12-01 — Browser tests once per change

Nothing changes on screen. The browser tests now run once per change instead of on every pull request and push, which roughly halves their CI minutes: on every push to development, and on master only for code that hasn't already passed them on development, so every release is still tested before it deploys. Pull requests skip them. Takes concatn8-modules 0.1.7's copy of the tests.

## [0.2.13] — 2026-12-01 — Browser tests

Nothing changes on screen. Every push and pull request now checks Reibun in Chromium, Chrome, Edge, Firefox and WebKit (the engine in Safari), at desktop size and as an Android phone and an iPhone, and a deploy only goes out when they pass. Real Safari runs once a week on macOS.

### Added

- The concatn8 browser tests (concatn8-modules 0.1.6's `browsers` module), copied into
  `tests/c8/browsers/`, with Reibun's pages and steps in `tests/browsers.json`. They
  cover all five pages: a sentence is broken down with pattern chips, the grammar catalog loads, a drill question appears, a sample passage is highlighted, and the language switch. Every page must also open offline after one visit, and the manifest must meet the install rules.
- A `browsers` job in the deploy workflow, which the build needs, and a weekly
  `safari.yml` for real Safari.

### Changed

- `tools/check-copy.sh` refreshed from concatn8-modules 0.1.6: it ignores the browser
  tests' installed `node_modules`. CI checks `tests/c8` too.

## [0.2.12] — 2026-12-01 — Shared Japanese text, app shell and breakdown

Nothing changes on screen. Breakdown's dictionary entries now use the shared Japanese text module, the header, tab bar, Data panel and offline support use the shared app shell, and Breakdown's display, Grammar and Library use the shared breakdown module.

### Changed

- `dict.js` (and the unused `kana.js` and `ime.js`) moved from `site/js/core/` to concatn8-modules 0.1.2's `japanese`
  module, copied into `site/js/c8/japanese/`.
- `site/js/c8/config.js` says where the dictionary shards are (`dict.url`, `site/dict/`)
  and versions them with the build id (`dict.version`).
- The page shell (`site/js/core/hub.js`: nav, tab bar, ⋯ sheet, Data panel frame,
  version footer and update notice) now comes from concatn8-modules 0.1.4's `shell`
  module. The pages, version and credits moved to `shell` in `site/js/c8/config.js`;
  `hub.js` keeps Reibun's backup, restore and erase blocks and loads the store.
- `site/sw.js` uses the shared service worker (concatn8-modules 0.1.4's `sw` module, `js/c8/sw/core.js`) and only
  names Reibun's caches. The tokenizer dictionary keeps its cache, so it isn't downloaded
  again.
- The phone tab bar's label for screen readers said "Kanji Nexus"; it now says "Reibun".
- Breakdown's display (sentence line, skeleton, chips, connection threads, logic chart),
  the Grammar and Library pages, saved sentences and their styles now come from
  concatn8-modules 0.1.5's `breakdown` module, shared with Avalon. `site/js/engine/c8.js`
  registers Reibun's engine with it; `config.breakdown` keeps the library's `ja` and
  `en` fields, so saved sentences and backups load as before. `engine/discourse.js`,
  `engine/threads.js` and `core/store.js` are gone, and `css/app.css` keeps only the
  JLPT level colours and Reibun's own sections.

## [0.2.11] — 2026-12-01 — Family theme

Reibun now has its own accent colour, sky blue (`#0369a1`), taken from its icon in the app picker: buttons, the active tab, links, focus rings and selections use it. A thin stripe in the icon's gradient runs under the header, and the page background has a faint sky blue tint. Everything else stays the same, and matches the other concatn8 apps.

### Changed

- The theme now comes from concatn8-modules 0.1.1 (`site/js/c8/theme/`: `tokens.css`,
  `base.css` and the Inter font) instead of the app's own `css/base.css` and `fonts/`.
- `css/brand.css` holds Reibun's colours in that theme.
- Selection and focus tints in `css/app.css` follow the accent instead of a fixed blue.
- `tools/check-copy.sh` refreshed from concatn8-modules 0.1.1, so stray CSS and font
  files in the copy are caught too.

## [0.2.10] — 2026-12-01 — Shared web core

Nothing changes on screen: Reibun is the first app built on the shared concatn8 modules.

### Changed
- **Shared web core.** The helpers, settings, menus and dialogs, icons and offline support
  now come from concatn8-modules 0.1.0 (`site/js/c8/`), the same code every concatn8 app
  will share. Your language and theme choices carry over as they are.

### Build

- Deploys are stamped by `bh static stamp` from build-helpers 0.1.2 instead of this
  repository's own `tools/stamp-deploy.sh`, which is gone. The deployed files are the same.

## [0.2.9] — 2026-11-29 — concatn8 app picker

### Added
- **App picker,** replacing the Kanji Nexus link in the header and the ⋯ sheet.
  Behind the concatn8 badge (C+8) in the header, a menu lists every concatn8 app
  (Avalon, Reibun, Kanji Nexus, Shaberi) with its emblem and a one-line description,
  marks the one you're in, and links to concatn8.com. It stays in the header on phones,
  and works with the keyboard (arrow keys, Escape). The picker is loaded from
  concatn8.com, so changes to it reach all four apps without releasing them; the
  bundled copy (`site/js/core/concatn8-apps.js`) shows at once and covers being
  offline, and the service worker keeps the last hosted copy for installed apps.

## [0.2.8] — 2026-11-28 — New emblem

### Changed
- **New emblem,** part of a shared look across the concatn8 language tools: 例 on a
  study card with a gold bookmark ribbon, on a sky-blue tile. `icon.svg` is the detailed
  version (app icons); the new `favicon.svg` is a simplified cut for the browser tab and
  the header badge, where small sizes need thicker lines. PNG icons regenerated.

## [0.2.7] — 2026-11-27 — Reading questions in English

### Fixed
- **Reading questions in English mode:** the passage questions and their options
  were shown only in Japanese. They still are (reading them is part of the
  practice), but in English mode each question and option now has its English
  translation underneath. A test makes sure every passage question has one.

## [0.2.6] — 2026-11-27 — Every grammar point in the ★ drill

### Changed
- **★ drill sentences rewritten:** 231 of the hand-written drill sentences were
  ones where the pieces could go in more than one order, so the drill skipped
  their grammar points. Every one of them now makes a ★ question with one right
  answer: the grammar point sits among pieces that can't move (verb chains,
  relative clauses, 〜の phrases), with context before and after the blanks. All
  of N5–N1 can now be drilled from the built-in sentences, including the 97 points
  the Tatoeba bank has no sentence for.

### Fixed
- **Sentence structure:** 本なので and 静かなのに are read as linked clauses, not
  nouns; 違いない and しょうがない as predicates; 買ったばかりの and 駅までの
  as modifiers of the next noun; 引き受けた上は, 手伝ったものを and 言われようが
  as linked clauses; 値段は in 値段はともかく belongs to ともかく, not the main
  verb; and a subject can sit inside an adjective's relative clause (値段が安い店).
- **Grammar matching:** 降るそうなので is hearsay (IPADIC tags it like 降りそう);
  〜一方なので, 〜ばかりなので, 〜ということなので / ということだった, and
  〜ものの before a number (取ったものの一度も) are recognised.
- **★ pieces** never start with a stray っ (IPADIC splits 分かりっこない oddly).

## [0.2.5] — 2026-11-27 — Reading comprehension

### Added
- **Reading questions** on the Highlighter page, now called **読解** (Reading):
  - Eight sample passages from N5 to N1, each with two JLPT-style questions (what a
    phrase means, the writer's reason, the main point).
  - On any passage, including your own, a **logic question** for every sentence
    that opens with a linking word: what does it do relative to the sentence
    before (contrast, cause, rephrasing, result…)? The wrong options are the
    functions most easily confused with the answer.
  - For each question you can tap the sentence that proves your answer. Checking
    grades the answer and the evidence separately, explains each answer, and can
    light up the right evidence in the passage.
  - Answers are kept with the passage and its marks.

## [0.2.4] — 2026-11-26 — Tatoeba sentence bank

### Added
- **Tatoeba sentences in the ★ drill:** about 2,800 real example sentences from
  [Tatoeba](https://tatoeba.org) (CC BY 2.0 FR), each written by a native speaker
  of Japanese and tagged with the grammar point it practises (N5–N1). After each
  answer you see the English translation and a link to the sentence on Tatoeba
  with its author. The credit is on the drill page and in the app's About line.
- `go run ./tools/reibun tatoeba build` downloads the weekly Tatoeba exports and
  rebuilds the bank. It keeps sentences by native speakers whose origin is known,
  with an English translation and a sensible length, then keeps only those that
  make a fair ★ question for a grammar point (at most 20 per point).

### Changed
- **★ questions have one right answer.** Japanese word order is free: phrases like
  家で and 何も can swap. The ★ now goes only where every valid order puts the
  same piece. In 全部並べる, any valid order counts as right. Pieces are never a
  bare particle (が, を).

### Fixed
- **★ drill:** opening a question in Breakdown (or its grammar point) and coming
  back no longer loses the round. It resumes at the same question with your score,
  and a reload does too. Quitting the round clears it.
- Many grammar points no longer fire on look-alike words (found by running
  thousands of Tatoeba sentences through the matcher). For example: お下げ is not
  〜げ, わめく is not 〜めく, 椅子の下で is not 〜のもとで, 目を通して is not
  〜を通じて, 風に当たって is not 〜にあたって, 楽しみにしている is not 〜にする,
  私のようになりたい is not 〜ようになる, 友達の間に (between) is not 〜間に
  (during), and が最後のひとつ is not 〜が最後.

## [0.2.3] — 2026-11-26 — ★ drill

### Added
- **★ drill** (★ドリル, `drill.html`): JLPT-style word ordering (文法 ② 並べ替え).
  A sentence has four blanks, one marked ★, and four shuffled pieces.
  - **★のみ:** pick the piece for ★, as in the exam.
  - **全部並べる:** put all four in order. Tap a filled slot to take a piece back.
  - **Questions from:** about 470 drill sentences, one per grammar point at N5–N1
    (choose levels, with the grammar point shown after each answer), your Library,
    or the sample passages.
  - Like the exam, the blanks always have context before and after them. Each drill
    sentence is longer than the Grammar page example and puts the point mid-sentence.
  - Ten per round, with the full sentence and a link to Breakdown after each
    answer, a score at the end, and a retry of the ones you missed. Keys 1–4 pick
    a piece, and Enter goes on.
- Pieces follow natural boundaries: whole phrases where possible, never inside an
  inflection (降っ|て), and the blanks centre on the grammar point being practised.

### Fixed
- 〜て形 (shown only on tap) no longer hides the pattern inside it: ほめられて shows
  受身 again, and 食べすぎて shows 〜すぎる.
- Patterns that only matched right before 。 now also match mid-sentence:
  〜一方だと, 〜ものかと, 〜ことか、, 〜とは、, 〜に限ると, 〜もんと.
- 〜ばかりで, 〜には及びません and 〜といったところだろう are now recognised.

## [0.2.2] — 2026-11-26 — Highlighter, connection threads, logic chart

### Added
- **Logic flow** (Breakdown, 2+ sentences): a chart of how the text's argument moves.
  A strip such as 起点 → 理由 → 例 → 結論, then each sentence as a step, with
  the connective that opens it (しかし, なぜなら, したがって…) and its function on the
  link, and the connectors inside the sentence (〜ので, 〜けど…). A blank line starts
  a new paragraph. Tap a sentence to jump to it. Toggle with **論理の流れ**.
- **Connection threads** replace the indented structure tree in each sentence card:
  phrases top to bottom, with a coloured line from each to the phrase it attaches
  to. Tap a phrase to light up its chain to the predicate and what hangs on it.
  Opening or closing them applies to every card and is remembered.
- Logic functions now have colours (shared by badges, the chart and filters).
- **Highlighter** (蛍光ペン, `highlight.html`): read a passage with four pens:
  topic/subject, predicate, connector and key point. Select words to mark them, and
  tap a mark to erase it. **Check** grades each mark against Reibun's own analysis:
  - right, close or not quite, with a reason (the particle was left off, the mark
    covers too much, this is a linked clause's predicate and not the main one…);
  - connectors are named with their logic function (cause, contrast…);
  - a list of what Reibun would also have marked.
  **Reibun's marks** shows its answer key as underlines. Key points aren't graded.
  Four sample passages (N5–N2); the passage and marks are kept on this device.

### Fixed
- A linked clause (〜と, 〜ので, 〜て…) no longer attaches to a relative clause
  inside the sentence: in 辞書を使うと、調べたい言葉…が目に入る, 使うと now links
  to 入る, not 調べたい. Sentence-opening connectors (しかし…) link to the main
  predicate.

## [0.2.1] — 2026-11-26 — Full JLPT grammar

### Added
- **Grammar** now covers the JLPT from N5 to N1: about 490 grammar points (up from
  85), from the basic particles to written N1 phrases like や否や and をもって. Each
  has an example sentence, and Breakdown finds them in your own sentences.
- New groups on the Grammar page: basic forms, particles, giving and receiving,
  time, contrast, emphasis, judgement and feeling, and formal / written style.
- **Connectives beyond the JLPT lists** (しかし, したがって, つまり, なぜなら, 例えば,
  まず…, about 50): the words that link sentences into an argument. They count
  only at the start of a sentence or clause.
- **Logic functions:** connectives and the JLPT patterns that link ideas are tagged
  with what they do in an argument: adding, contrast, concession, cause, result,
  condition, purpose, example, rephrasing, conclusion, sequence, or topic. Breakdown
  shows the function on each grammar chip and in the inspector, and the engine can
  list a text's line of reasoning sentence by sentence, ready for a paragraph chart.
- **Grammar filters:** besides the level chips, two multi-select dropdowns filter the
  Grammar page by grammar group (文法) and by logic function (論理). Choices within
  one filter widen it; filters together narrow it (N2 + 理由).
- Breakdown leaves the most basic points (は, が, を, です, ます…) out of a
  sentence's grammar chips so the interesting ones stand out. Tap a word to see
  every pattern it belongs to.

### Fixed
- Several patterns fired where they shouldn't: 〜てはいけない on 心配でならない,
  〜ようだ on 〜のような, honorific くださる on コーヒーをください, 〜たり on
  たりとも, and others.
- 〜始める／〜出す now also catches compound verbs the tokenizer keeps as one word
  (降り出す).

## [0.2.0] — 2026-11-25 — Static rewrite

Reibun is rebuilt as a static, zero-backend app in the same family as Kanji Nexus.
The Next.js prototype (hand-tagged sample phrases, Jisho proxy) is retired.

### Added
- **Breakdown** (文の分析): paste any Japanese text and see each sentence split into
  phrases (文節) with furigana, word-class colours and the role of each phrase
  (topic, subject, object, place/means, time, describes-noun, linked clause,
  predicate, agent of a passive…). Shows the sentence skeleton, a structure tree of
  what modifies what, and the grammar patterns it uses.
- **Inspector:** tap a word for its dictionary form, the role of its phrase and
  what it attaches to, the full conjugation chain (食べ + させ causative + られ
  passive + た past), grammar involving it, and a JMdict lookup.
- **Grammar** (文法): 85 grammar patterns from N5 to N3, grouped and filterable by
  level, each with an example that opens in Breakdown.
- **Library** (例文帳): save sentences with a translation and note; backup and
  restore from the Data panel.
- In-browser morphological analysis with kuromoji.js (IPADIC) in a Web Worker. The
  ~18 MB dictionary loads once and is then cached for offline use.
- Shared with Kanji Nexus: theme, header, language/theme switch, Data panel,
  installable PWA with offline support, and the JMdict dictionary pipeline.
