# Reibun — notes for agents

Static, no-build app (vanilla ES modules in `site/`), sister to `../kanji-nexus`.
`site/js/c8/` is a copy of a ccn8-caleb/concatn8-modules release (web-core: util, pwa,
prefs, ui, icons; theme: the shared CSS and font; japanese: Reibun uses its dict; shell: the page shell `hub.js`; sw: the service
worker core; breakdown: the display, threads, logic chart, Grammar and Library pages and
saved sentences, with the engine registered in `site/js/engine/c8.js`). **Never edit it here**: change the module there, release it, and copy
it in with that repository's `tools/vendor.sh site/js/c8`; CI fails on an edited copy
(`tools/check-copy.sh`). `site/js/c8/config.js` is Reibun's own settings for them (including the nav's pages and
the credits under the version), and
`site/css/brand.css` its colours in the family theme (accent and header stripe; see the
theme reference in concatn8-modules). Reibun-only styles go in `site/css/app.css`.
`site/js/core/hub.js` holds only Reibun's Data panel blocks and the store; `site/sw.js`
only Reibun's cache name and its cache-first tokenizer dictionary. The rest of
`site/js/core/` was copied from Kanji Nexus: when changing it, check whether the same
change belongs in Kanji Nexus too.

Also follow the AI build rules in the private repository `ccn8-caleb/org-philosophy`
(`ai-build-rules.md`); its `docs/project-conventions.md` holds the branch, version and
changelog conventions this repository shares with the other concatn8 projects. If this
session can't read that repository, say so before starting.

- Engine (`site/js/engine/`) is pure and tested under Node with the real tokenizer:
  `go run ./tools/reibun kuromoji fetch` once, then `node --test tests/*.test.mjs`.
  Every grammar pattern needs an `ex` sentence that matches it.
- Grammar catalog: `site/js/engine/grammar/n5.js` … `n1.js` (one file per JLPT level).
  IPADIC tokenizes unpredictably (compound verbs are often one token; set phrases split
  oddly), so check real tokens before writing steps, and prefer `T('phrase')` for fixed
  phrases. Mark a pattern `generic` when a longer one contains it, `quiet` when it's too
  basic for Breakdown's chips. Logic functions (cause, contrast…) for JLPT patterns
  live in `grammar/logic.js`; connectives carry theirs inline and use `initial`.
  After changes, run unrelated sentences through the matcher and look for false
  positives, not just the examples.
- Tooling is Go (`tools/reibun`), stdlib only. Run `gofmt` and `go vet`. Exception:
  `tools/bank/build.mjs` is Node because it needs the JS matcher; `reibun tatoeba build`
  runs it. Rebuild the bank (site/data/bank) after matcher changes if the bank test fails.
- `site/js/vendor/kuromoji.js` is vendored with one patch marked `[reibun patch]`.
- Deploy: CI stamps the site with `bh static stamp` and checks the changelog with
  `bh static version-check` (ccn8-caleb/build-helpers; `BH_VERSION` in the workflow pins
  the release). To try a stamp locally, run it on a copy of `site/`, never the working tree.
- Browser tests: `tests/c8/browsers/` is a copied concatn8-modules release (never edit
  it; refresh it with that repository's `tools/vendor.sh tests/c8`), and
  `tests/browsers.json` lists the pages, a `ready` selector for each and the steps that
  exercise them. CI's `browsers` job runs them, once per change (every push to
  development; on master only for code development hasn't already passed), in Chromium, Chrome, Edge, Firefox and
  WebKit on a stamped copy, and the build needs it. When a page or its main action
  changes, update its steps in the same change. How to run them locally and what to do
  when one browser fails: the "Testing in browsers" guide in concatn8-modules.
- Versioning: patch bump per release (0.2.1, 0.2.2, …) in `site/js/core/version.js`
  plus a `## [x.y.z]` entry in CHANGELOG.md (CI enforces). Minor bumps only when the
  user calls a milestone.
- Branches: feature → `development` (checks only) → `master` (deploys).
- `site/js/core/concatn8-apps.js` (the concatn8 app picker: app list, emblems, badge,
  menu and its styles) is a bundled fallback. The copy that counts is hosted on
  concatn8.com (portfolio repo, `static/shared/concatn8-apps.js`) and loaded at runtime,
  so picker changes go there (bump `C8_REVISION`), not here. Refresh this copy from it
  at releases. Bump `C8_PICKER_API` only for changes to how apps call it.
