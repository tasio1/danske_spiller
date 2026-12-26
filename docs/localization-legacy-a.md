# Private legacy localization batch A: Adverbs, Antonyms, Forbindeord

Baseline `88f811f26f5f911b97f47dd70ef27559ac665777`; private branch `feature/complete-locales-legacy-a`. No push, staging or production deployment. This is coverage evidence for combined review only.

## Game-local coverage and immutable assessment data

| Game | Support locale coverage (DA / EN / UK) | Assessment corpus invariant |
|---|---|---|
| Adverbs and connectors | 108 keyed UI strings across seven exercise modes, boss/review, titles, category/zone/level names, modal/import/settings/help/FAQ, buttons, keyboard controls, wrong feedback, all ten original built-in individual notes and nine grammar category fallback templates. A custom CSV note has no preauthored translation: it remains exactly in its original language and is explicitly labeled as imported; generic category explanations translate when the imported record has no note. | 10 built-in items exact source `dataset` fragment SHA-256 `553371ad1255e5143267230a6265a076b259944fe1403b11b433145773166dcd`. Original English meanings/translation prompts remain English; Danish word/sentence answers and keys unchanged. |
| Danish Antonyms | 111 complete support keys per language across all eight modes, title, categories/difficulty, settings, review, feedback explanation templates, results and FAQ. | All 316 assessed pairs exact source `ANTONYMS` fragment SHA-256 `85f012f915c3d1bf3706f9785adf965745a2a8c5baf0b235af8b53a4e3a96016`. Danish words/answers/examples and English translation cues unchanged and tagged in their original languages. |
| Forbindeord | All 11 category labels, in-game title and rank/roles, normal and weak mode controls, hints, explanations (all 92 distinct note senses, including two distinct `så` source notes), correct/incorrect feedback, score, restart and FAQ. English source translations after an answer are retained and explicitly labeled English, not passed off as localized Ukrainian prose. | 359 records exact source DATA SHA-256 `cbc6b0c837872e298c991ac6f545059566ec1fe4bc5777e4bef82d1c3b6ec108`; existing resumed-run signature `359:873542109` unchanged. No modifications to answer indexes, variants, keys, records, stored progress or score. |

## Actual private browser tests

- `tests/locale-adverbs.mjs`: PASS 42 exercise-mode × viewport (360/390/1440) × light/dark keyboard-switch cases, boss and review flows; original Danish/English option order, active/locked answer, partial reorder, progress and storage preserved; both wrong feedback and item notes repaint DA/EN/UK; simulated custom imported note retained/labeled; missing locale fallback shows explicit warning. No browser errors, external requests or horizontal overflow in tested cases. Necessary keyboard compatibility correction: global game shortcuts ignore language controls/drawer, and the reorder submit handler targets a stable ID instead of translated button text.
- `tests/locale-antonyms.mjs`: PASS all eight modes across six viewport/theme combinations, including keyboard choice and typed input, match selection, reverse cue, category/difficulty selection, review, speed session and settings; actual 10-question summary switches locale without mutating state. Independently blocked locale asset at 390px mobile; Danish title and Ukrainian incomplete-translation warning appeared, a real answer completed and continuation remained Danish; no exceptions or overflow at initial screen.
- `tests/locale-forbindeord.mjs`: PASS all six viewport/theme cases and direct keyboard flag selection; normal and weak mode, correct/incorrect feedback, exact progress/run storage unchanged on switch, answered-item resume, energy-empty results and restart, fallback, all 359 records/92 note senses/11 categories. Zero external requests and page errors.

## Integration prerequisites

Root owns shared Explainer modal/scenes: Adverbs (`adverbier-placering`, `konjunktioner`, `adverbier-betydning`) and Forbindeord (`inversion-derfor`, `konjunktioner`). Game-local completion does not certify those shared scenes. Root also owns homepage coverage status and CI. The three dedicated locale tests must be integrated and run against the combined LF build, with all existing corpus, feature, SEO and parity gates.

Central `db/game-content/manifest.json` pins full HTML source file hashes. Update these entries only after checking assessed fragments remain byte-identical and seed content is unchanged:

- `adverbs.html`: `b3c850b777d30b9658358acb94239e72d3219b2829f5c772c9a4bc16ae8619c5`
- `danish-antonyms-game.html`: `acc6bba5a93d34420c48cd8d2bf79b1a022c09b1ae29afdd5958b078e1079897`
- `forbindenor/Forbindenor.html`: `4dc62050b28895839bd0b4957e4d2a2acfdd1649fc59db2668ceae00b37ecad0`

No production readiness claim is made from local game passes alone. Only the user's single-release approval and combined release pipeline can authorize deployment.
