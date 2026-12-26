# Private localization — two legacy games

Base: Batch 1 local commit `5080e20847d981bae5d4e86e7f10289b1ebf0952` (production base `88f811f26f5f911b97f47dd70ef27559ac665777`). The patch is only the two legacy game pages, their uniquely named support catalogs/runtime files, QA and this coverage checklist. No common/shared existing files, game data, storage, deployment or SEO metadata changed.

| Game | Localized support | Preserved assessed content/state |
|---|---|---|
| Dansk Mester | 131 UI labels including title, 2 paths, 16 category names, all 7 modes, level filter, instructions, answer feedback, all 150 original item notes keyed by path + Danish expression, stats, achievements, error/confirmation and related guide text. | All 150 Danish expressions, intentional English meanings/cues/options, original notes and category keys; progress XP/achievements/spaced repetition, randomized choices, timed round, selected matching pair and flashcard state. |
| Præpositionsmester | 129 UI labels including title, level ranks/CEFR, all 9 exercise modes plus statistics, 18 themes, input prompts/hints, feedback, 112 unique rule explanations for 537 generated exercises and all 40 translation-mode notes, review/results, confirmation and guide text. | All 537 Danish exercises, distractors, answer values, original rule notes, 40 English translation cues/accepted Danish answers, six confusable pair keys, speed timer, review items, XP/streak and storage keys. Existing shared explainer modal and pause/resume behavior untouched (localized by root separately). |

Explicit support-only markup binds to the two new page-specific catalogs; live locale changes repaint marked leaves/attributes, not the current game mode/round, scored answer or controls. Mixed cached missing script uses original Danish copy and does not claim readiness. Actual runtime boot calls optional `window.Sjovt?.locale?.markReady?.()` only if the expected complete EN/UK catalogs and all original item/rule note keys are present. Combined integration owns the common fallback notice, coverage label, shared explainer and answer-state CSS badge localization. Metadata, canonical URLs and original page language remain Danish; assessed Danish and intentional English text is explicitly tagged.

## Exact corpus hashes, LF-normalized against production base

- `danske-phraser/dansk-mester.html` from `const DATA =` to `const PRAISE`: `c90e32b02e5bfd8c4902b3d707e11bcce0126c5fc6a708fb8d37d6b57dc3f1e8` unchanged.
- `dansk-praepositioner.html` from `const PREPS =` to `const FEEDBACK_GOOD`: `72824064622a25d2ad5e77c7dc159e5ef0af666480dfad14662757be473d84b9` unchanged.

## Verified privately

- Exact LF artifact build: 34 SQLite artifacts, 178 public files; release parity passed. Both inline scripts and new support scripts compile.
- `node tests/localization-legacy-two.mjs` (after artifact build and `CHROME_PATH`): 12 responsive DA/EN/UK browser flows across 360/390/1440 light and dark, all 7 Dansk Mester modes + stats/badges, 9 preposition modes + stats, all 150/152 original notes with no blank translation, persistent stored results and active question/option snapshots, locked feedback, keyboard flag selection in fill and timed speed, monotonic timer, unchanged flash/match selection, and actual Danish answer/feedback on blocked dictionary for both games. Zero JS errors in tested flows. Independent Prepositions reviewer also verified keyboard/speed/storage/fallback and approved game-local changes.
- AI-assisted bilingual translation review, not independent native-human validation. Do not publish partially; integrate and retest all 25 games, shared availability/readiness and explainer before one combined release.