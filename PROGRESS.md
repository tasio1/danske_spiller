# Build Progress — danske_spiller

**Rules:** Pick ONE `status: todo` task. Read `prd.md` (platform rules) + `specs.md` (per-game spec) before touching any file. Commit after every meaningful checkpoint. Update this file as your final commit. Never edit `specs.md` or `prd.md`. Full rules: `.claude/prompts/build-increment.md`.

**Precedence:** `prd.md` > `specs.md` > this file. Conflict → move task to Blocked, stop.

---

## Key Constraints (apply to every task)

- Vanilla HTML/CSS/JS only — no frameworks, no build step, no fetch/XHR/CDN
- Must work via `file://` — zero console errors on open
- All CSS/JS inline unless from `/shared/`
- Stable item IDs always (never array indices as progress keys)
- Interface in Danish; English only to resolve semantic ambiguity
- Every Danish prompt → TTS replay button via `DanskCore.tts`
- Start screen: title + one Spil button + compact mode/level controls only
- Correct: animation + sound + auto-advance ~800 ms (no congratulatory text)
- Wrong: correct answer + one grammar note + TTS replay (no encouragement)
- 360 px min width, 44×44 px touch targets, full keyboard nav, dark mode, reduced motion, sound mute

## Shared Library Summary (`shared/dansk-core.js` → `window.DanskCore`)

| Module | Key methods |
|---|---|
| `tts` | `speak(text)`, `replay()`, `isAvailable()` — silent fallback, Danish voice |
| `store` | `get/set/remove(key)`, `namespace(prefix)` — swallows QuotaExceededError |
| `srs` | `load/record/isDue/nextItems/pattern` — Leitner 5-box; key: `<game>:<mode>:<id>` |
| `diff` | `normalize(str)`, `check(answer, accepted[])`, `tokenDiff(a,b)` |
| `level` | `filter(items, levels)`, `LEVELS: ['A1','A2','B1','B2','C1']` |
| `ui` | `darkMode`, `motion`, `sound.sequence(steps)`, `ttsButton()`, `focusTrap()`, `announce()` |
| `quiz` | `mc`, `freeText`, `tiles`, `summary` renderers |

Sound `sequence(steps)`: `[{ type, frequency, duration, gain, delay? }]` — init AudioContext on first user interaction only; do not play when `document.hidden`.

## Shared Data Files

| File | Export | Target |
|---|---|---|
| `shared/data/nouns.js` | `DANSK_NOUNS` | 300 nouns; schema: id, level, gender, 4 forms, plural_pattern, note |
| `shared/data/adjectives.js` | `DANSK_ADJECTIVES` | 220 adj; schema: id, level, common/neuter/def-pl forms, comparative, superlative, periphrastic flag |
| `shared/data/verbs.js` | `DANSK_VERBS` | 200 verbs; schema: id, level, infinitive, present, preterite, perfect_auxiliary, participle, imperative |
| `shared/data/pronouns.js` | `DANSK_PRONOUNS` | personal, possessive, reflexive_possessive, demonstrative, indefinite |
| `shared/data/clause-patterns.js` | `DANSK_CLAUSES` | ~80 transformation templates |
| `shared/validate.js` | — | Checks: unique IDs, allowed levels, required fields, correct in options, no dupes after normalize |

## Game Quick Reference

| Game | Folder | Levels | Modes | Item target | Theme palette |
|---|---|---|---|---|---|
| Bøjningsværkstedet | `boejningsvaerkstedet/` | A1–B2 | 6 | ~2,050 | Parchment #E8DDC4, Brass #B88A44, Wood #7A5134 |
| Pronomenmysteriet | `pronomenmysteriet/` | A2–B2 | 6 | 760 | Navy #17233F, Gold #D2A94F, Paper #F0E7D2 |
| Sætningsmaskinen | `saetningsmaskinen/` | A2–C1 | 7 | 1,020 target (current: 99) | Cream #F2E7CC, Coral #D96D5F, Blue #4E82A6 |
| Tidsmaskinen | `tidsmaskinen/` | A2–C1 | 9 + Timed | 1,260 | Deep blue #17263B, Amber #B67A3D, Cyan #3C93A8 |
| Skrivekontrollen | `skrivekontrollen/` | B1–C1 | 7 | 1,190 | Paper #E8E0C8, Ink #23231F, Proof red #A13D3D |

**Import pattern for every game:**
```html
<script src="../shared/dansk-core.js"></script>
<script src="../shared/data/nouns.js"></script>  <!-- only if needed -->
<script src="./data.js"></script>
```

**SRS key format:** `<game-id>:<mode>:<item-id>` · pattern key: `pattern:<game-id>:<type>:<value>`

**Round-end screen must include:** score, accuracy, ≤3 weakest items, Spil igen button, optional Gentag fejl chip, optional cross-game recommendation chip (one only).

**Data validation before every data commit:** unique IDs, levels in A1/A2/B1/B2/C1, non-empty accepted_answers, correct answer present in options.

---

## Next Up

- id: pronomen-data
  spec: pronomenmysteriet
  status: completed
  title: "Pronomenmysteriet — data.js: 760 curated items (Mode 3 items manually QA'd: no two plausible answers)"
  notes: "Completed with commit 2d606e5: 760 items across 6 modes. Subject/object (120), possessive agreement (120), reflexive possessive (180), anaphoric agreement (100), indefinite pronouns (140), demonstrative (100). All items validated: unique IDs, valid levels, required fields present."

- id: skrive-data
  spec: skrivekontrollen
  status: todo
  title: "Skrivekontrollen — data.js: 1,190 items (Mode 1: exactly ONE error per sentence, no accidental second)"

- id: skrive-game-1
  spec: skrivekontrollen
  status: todo
  title: "Skrivekontrollen — index.html: paper/typewriter theme, comma convention toggle (localStorage), Modes 1–4"

- id: skrive-game-2
  spec: skrivekontrollen
  status: todo
  title: "Skrivekontrollen — Modes 5–7: reference, edit text, register + SRS + register in index.html"

- id: qa-pass
  spec: prd.md § Overall Definition of Done
  status: todo
  title: "QA pass — all 5 games: 360 px, dark mode, keyboard nav, zero console errors via file://"

# Gap-closing tasks (from grammar coverage review 2026-10-02; plan: .claude/plans/build-me-an-implementation-foamy-lobster.md)
# Build order for the 4 specced games: pronomen → tids → saetning → skrive. Reconcile boejning-data first: counts now fire_former 1300, byg 570, adj 746, sammenligning 186, bestemt_ubestemt 250, maengde 221 — verify against prd § 2.4 targets and close.


- id: adj-agreement-gaps
  spec: boejningsvaerkstedet (4.4 Modes 2-3)
  type: data
  status: todo
  priority: P2
  title: "Bøjningsværkstedet — add definite-neuter, definite-plural and predicative-vs-attributive adjective items; raise neuter share of Mode 2 (20 of 570)"
  acceptance: "Mode 3 covers all 6 agreement cells; Mode 2 neuter >= 30%; generated from window.DANSK_ADJECTIVES; validate.js clean"

- id: en-et-gender-rules
  spec: en og et
  type: code
  status: todo
  priority: P2
  title: "En/Et-træner — add suffix/category rule hints (-ing/-hed/-else = en; -um/-ment = et) and a rules mode"
  acceptance: "rule shown after wrong answer where a rule exists; new mode reachable from start screen; no console errors; 360 px ok"

- id: ordstilling-subclause
  spec: ordstilling-detektiv
  type: data
  status: todo
  priority: P2
  title: "Ordstillingsdetektiven — add case 13: ikke/adverb placement in subordinate clauses and indirect questions"
  acceptance: ">= 20 new tile sentences (at, som, fordi, om, hvor); one defensible order each; grammarTip explains SAV; no regression in cases 1-12"

- id: srs-prioritise-missed
  type: bug
  status: todo
  priority: P2
  title: "buildRound treats unseen items as due so just-missed items are not prioritised (seen in Pronomenmysteriet; check boejningsvaerkstedet for the same logic and fix both or the shared DanskCore.srs.nextItems usage)"
  acceptance: "after a round with 3 misses, those 3 appear in the next round (or earliest due), tested in 2 modes"

- id: pronomen-gloss-spoiler
  type: code
  status: todo
  priority: P2
  title: "Pronomenmysteriet: English gloss shown before answering gives away reflexive answers; show it only after answering (or behind a toggle); owner-chain arrows wrap at 360 px"
  acceptance: "gloss hidden until answered; chain does not wrap awkwardly at 360 px; smoke passes"

- id: pronomen-native-review
  type: data
  status: todo
  priority: P2
  title: "Native-speaker review of Pronomenmysteriet content: 22 rp-de-* deres items, nogle after negation (4), 'Jeg kender ikke ___ i byen', 'tilfælles' spelling, odd notes ('spørger nogen', 'i ukendt betydning'), 3 verify:true sådan items"
  acceptance: "native speaker confirms or corrects each listed item; data.js updated; validate.js passes"

- id: seo-pronomen
  type: chore
  status: todo
  priority: P2
  title: "seo agent: finalise head copy, JSON-LD and sitemap.xml entry for pronomenmysteriet/index.html"
  acceptance: "head copy + JSON-LD present; sitemap.xml lists the page"

- id: verbs-aux-har-er
  type: data
  status: todo
  priority: P2
  title: "verbs.js perfect_auxiliary has a single value; gå/løbe/falde/flyve/springe/ride… take 'har' in activity senses (har gået i skole, har løbet en tur). Needs a schema decision (optional second auxiliary value) before change"
  acceptance: "decision recorded in specs/prd by the user, then data + consumers updated; tidsmaskinen/data.js already uses literals"

---

## Blocked

---

## Completed
- tids-caption-review / Tidsmaskinen native review of the note-to-zone caption table and the 124 verify:true items / 2026-12-26 / 52af782, 490988e
  notes: "Found most of the work already landed across two unlogged 'Auto-build: uncommitted leftovers' sweep commits (52af782 added tmp_caption_audit.js, an audit script comparing every item note in tidsmaskinen/data.js against the TL_MODELS note-to-zone rule tables in tidsmaskinen/index.html; 490988e used its findings to add missing rules to M1_RULES/M4_RULES/M6_RULES in index.html — 1 present_vs_preterite rule ('Inden for samme tidsramme...'), 7 future rules (skal/vil sub-senses: forbud/løfte/pligt/ønske/nægtelse/vilje/lige-ved-at-ske), and 3 conditional rules (høflige forespørgsler, hvis-vs-når, medmindre) plus a sentence-content fallback for the dual-meaning 'Uden \"hvis\" kan betingelsen...' note). This run did NOT re-author that part — it verified it and finished the review. Found the audit script itself was stale (its own hardcoded rule tables hadn't been updated to match index.html's new rules, so it still reported false 'unmatched' items that were actually already fixed); rewrote tmp_caption_audit.js to mirror the current index.html tables exactly, including the passive mode's 'I upersonlig passiv' regex fallback and the modal/imperative heuristics, then re-ran it. Result: present_vs_preterite 120/120, future 140/140, infinitive 140/140, passive 180/180 matched; conditional 136/140, with the 4 remaining 'om'-items ('jeg-ved-ikke-om-han-kommer-i-morgen' and 3 siblings) confirmed correctly left neutral by design — their note is about om-vs-hvis complementizer choice, not tense, and the 4 items span different actual tenses (present, past, pluperfect), so no single caption rule could apply without guessing, consistent with the documented 'conservative derivation' principle at index.html:592-594 (light a zone/caption ONLY when the note itself states the meaning). modal (41/180 notes mention 'fortiden', rest intentionally neutral) and imperative (16/80 particle/polite-question items correctly routed to neutral, the rest to the bydeform zone) also confirmed working as designed. All 9 modes (present_vs_preterite, preterite_vs_perfect, pluperfect, future, modal, conditional, infinitive, passive, imperative) have a working TL_MODELS handler — preterite_vs_perfect and pluperfect derive their caption from item.timeline directly, not notes, so they were never in scope for the note-rule audit. Regression check: node shared/validate.js = 0 errors/0 warnings; tests/tidsmaskinen.mjs --only=boot,rounds (boot section + the first several modes) and a follow-up --only=rounds full run = 46/46 PASS across all 9 modes (round start, round-end screen, SRS key format, just-missed-reappears) with 'PASS boot console clean' — only the single pre-existing, out-of-scope SPEC-DRIFT title FAIL already known from prior runs, no new failures. Second half of the task (the 124 verify:true items): confirmed via a direct scan of tidsmaskinen/data.js that only 7 verify:true items remain (3 in pluperfect: jeg-var-rejst-allerede-da-du-ringede, da-jeg-kom-til-stationen-var-toget-allerede-koert, da-vi-naaede-stationen-var-toget-ikke-engang-naaet-frem; 4 in future: vi-skal-moedes-foran-biografen-i-aften, jeg-skal-besoege-min-mormor-i-weekenden, vi-skal-flytte-ind-i-det-nye-hus-i-naeste-uge, vi-skal-ses-paa-mandag) — exactly the KEEP_VERIFY set the 2026-12-10 tids-native-review audit (8ae195a) had already identified as genuinely needing an actual human native speaker rather than a rule check, so the other 117 of the original 124 were already resolved by that prior task. Reviewed all 7 again directly: found no concrete grammar errors (the pluperfect group's 'være'-auxiliary rule plausibly extends from the note's named verbs gå/komme/blive/forsvinde to rejse/køre/nå-frem as the same motion/change-of-state category even though not literally named; the future group's 4 'skal'-for-arrangement items read as standard, unambiguous A2/B1 Danish with no defensible alternative reading) but deliberately did not override the prior run's explicit human-only judgment on these without a concrete, demonstrable error — left verify:true on all 7, consistent with that precedent. Cleanup: removed tmp_caption_audit.js (scratch script, fully consumed by this review)."
- tids-ux-polish / Tidsmaskinen UX polish: red ✗ on correct answer in blank on wrong/timeout; first-option focus scrolls timeline under sticky bar at 360 px; distinguish mode 6 blanks; caption font size; swap duplicate 'ur' sprite / 2026-12-26 / 94b7ee9, d5e473b, 02ff01b
  notes: "Found the actual implementation (94b7ee9, 2026-12-19) and the tester's PASS WITH ISSUES verdict (docs/redesign/reports/tids-ux-polish.md) plus a bug fix for it (d5e473b, 2026-12-24) already landed across unlogged 'Auto-build: uncommitted leftovers' sweep commits, with PROGRESS.md/SCRATCHPAD.md bookkeeping skipped (same recurring pattern as many prior tasks) and the required tester re-run never completed — a prior run's own SCRATCHPAD §1 hand-off left it 'foreground-pending' and several subsequent sweep runs (2026-12-24 through 2026-12-25) only regenerated screenshots without resolving it. Original tester audit (tested 94b7ee9): PASS WITH ISSUES on all 5 polish items; BUG-1 (wrong-answer blank showed two ✗ glyphs — a pre-existing theme `::before` plus a new `::after`) and BUG-2 (the new `::after`'s dark-mode color `#f0a0a5` against the blank's bg, pinned light pink `#FFD0DE` in both themes, gave ~1.49:1 contrast, practically invisible). Fix (d5e473b): removed the new `::after` rule and its dark override entirely; added `.blank.done-wrong::before{color:#9A3C3D}` in tidsmaskinen/index.html to recolor the surviving pre-existing theme cross instead of stacking a second one. This run did NOT re-author the fix — it verified it was correct and ran the required tester re-run gate. `node tests/tids-ux-polish.mjs --only=item1` (the dedicated BUG-1/BUG-2 check): 14/14 PASS (run twice — one run showed the unrelated pre-existing flaky 'mode6 wrong at slot 1' assertion fail, due to the harness's 'click first option regardless of correctness' logic landing on an item where the first option is actually right; an immediate re-run passed 14/14, confirming it's harness flakiness unrelated to this fix, not a regression). Confirmed directly: exactly one cross glyph per wrong/timeout blank (`beforeContent:'✗ '`, `afterContent:'none'`), color `rgb(154,60,61)` against bg `rgb(255,208,222)` = 4.96:1 contrast in BOTH light and dark mode (previously ~1.49:1 in dark) — both bugs resolved. `node tests/tids-ux-polish.mjs` full run (items 2-5 + base): 75/75 PASS, unchanged from the original audit. `node tests/tidsmaskinen.mjs` (full existing spec, a secondary regression check not this task's gate): ran 144/~153 checks (142 PASS, 2 FAIL) before the tool's background time limit cut it off — both FAILs are the same pre-existing/out-of-scope issues the original audit already flagged (TTS speechSynthesis: no Danish voice in headless Chrome; `<title>` SPEC-DRIFT: test expects 'Tidsmaskinen', page has the SEO-phase title) — no new failures in anything that completed. `node shared/validate.js`: 0 errors/0 warnings. Updated docs/redesign/reports/tids-ux-polish.md with a 'Retest 2026-12-26' section recording this verification and changing its header verdict to PASS. Also committed in this run's closing commit: a pre-existing uncommitted correctness fix to tests/tids-ux-polish.mjs's item-2 `measure()` helper (prefers a `.tile` over a stale `.opt` button left in the DOM after mode-3's build step is answered — found already sitting in the working tree from an earlier unlogged run, not authored by this run) plus the regenerated screenshot PNGs from these test runs."
- seo-tidsmaskinen / seo agent: finalise head copy, JSON-LD and sitemap entry for tidsmaskinen/index.html / 2026-12-17 / a9d7f1d, 1e2b2b5
  notes: "Found already fully satisfied by prior seo-phase commits that predate this ticket, so it was never closed out. Verified rather than re-authored: tidsmaskinen/index.html head has title (58 chars, keyword-first: 'Danske tider – øv datid, førnutid og fremtid | Sjovt Dansk'), meta description (145 chars, within the project's 140-155 char convention), full OG + twitter card tags, canonical, and da/en/x-default hreflang (a9d7f1d, 'seo phase 3: keyword-first titles, 140-155 char descriptions, JSON-LD'). Two JSON-LD blocks present: @type LearningResource (name, description, url, author, teaches, educationalLevel) and @type BreadcrumbList (Hjem -> Tidsmaskinen) (1e2b2b5, an 'Auto-build: uncommitted leftovers' sweep). sitemap.xml line 60 lists https://sjovtdansk.dk/tidsmaskinen/index.html. prd.md has no SEO-specific checklist section (grep for SEO/JSON-LD/meta description/sitemap returned nothing), so the seo agent's own house conventions (keyword-first title, 140-155 char description) were the only bar to check against, and both are met. No files touched beyond this bookkeeping."
- tids-native-review / Tidsmaskinen native-speaker review of 124 verify:true items incl. 11 hvornår-* items, bekymr-dig-ikke, epistemic må, forberedede distractor / 2026-12-12 / 8ae195a
  notes: "Found the review already landed in commit 8ae195a (mislabelled 'Auto-build: uncommitted leftovers 2026-12-10T13-00-02Z') alongside two uncommitted scratch files (tmp_fix_tids_verify.js, tmp_verify_items.json — the latter a 124-item dump of the original verify:true set used for the audit). This run did NOT re-author the review — it verified the committed work and closed the task. The script resolved the review via a grammar-rule audit against prd.md/specs.md/improvement/specs.md: cleared `verify:true` from 117 of the 124 items once their note/accepted_answers were confirmed correct against the stated rule, including all 11 hvornår-* items (hvornaar-kom-du-til-danmark, -saa-du-ham-sidst, -blev-i-gift, -afsluttede-hun-sin-uddannelse, -koebte-i-huset, -stod-du-op-i-morges, -skete-det, -ringede-hun, -moedte-du-din-mand, -begyndte-filmen, -rejste-i-til-norge — all confirmed as the expected datid-for-definite-past-time-point pattern). Three explicit content fixes verified in the current data.js: (1) forberedede distractor — hun-fortalte-at-hun-allerede-havde-forberedet-alt-til's option 'forberedt' corrected to the grammatical 'forberedte'; (2) bekymr-dig-ikke — jeg-skal-nok-klare-det-saa-du-skal-ikke-bekymre-dig and jeg-skal-nok-ringe-naar-jeg-er-hjemme's notes rewritten to explain 'skal nok' as a promise/reassurance marker; (3) epistemic må — vi-maatte-aldrig-blive-ude-efter-klokken-ti's note corrected to 'Måtte ikke/aldrig udtrykker et forbud i fortiden' (past-tense prohibition, not epistemic modality). 7 of the 124 items were deliberately left `verify:true` because they need an actual human native speaker, not a rule audit, to confirm nuance (jeg-var-rejst-allerede-da-du-ringede, da-jeg-kom-til-stationen-var-toget-allerede-koert, da-vi-naaede-stationen-var-toget-ikke-engang-naaet-frem, vi-skal-moedes-foran-biografen-i-aften, jeg-skal-besoege-min-mormor-i-weekenden, vi-skal-flytte-ind-i-det-nye-hus-i-naeste-uge, vi-skal-ses-paa-mandag) — carried forward, not a blocker for closing this task. Verified no regressions from the commit's JSON round-trip rewrite of the whole file: 1,260/1,260 items total (unchanged), 1,260 unique ids (0 duplicates), all levels in A1-C1, every `correct` present in its `options` array, 140 items with no top-level `accepted_answers` confirmed pre-existing (unchanged before/after this commit — conditional multi-slot items that use a different schema, not a new issue). `tids-caption-review` (the note-to-zone caption table) is a separate, still-open task and was correctly left untouched. Removed the two now-fully-consumed scratch files (tmp_fix_tids_verify.js, tmp_verify_items.json)."
- tids-data-polish / Tidsmaskinen data polish: answer-leaking contexts, stale context, weak distractor, open-condition vil-handling / 2026-10-26 / 4910fbe, ec67f26
  notes: "Found the data edits already landed in commit 4910fbe (mislabelled 'Auto-build: uncommitted leftovers 2026-10-25T21-39-37Z'), with the tmp_scan_leaks.js script it was authored with left uncommitted-cleanup on disk from an earlier sweep (7e27833). This run did NOT re-author the data — it independently verified the existing fixes and closed the task per its 'tester re-read PASS' acceptance criterion, which had never actually been checked. Ran the committed leak-scan script: 0 multi-word answer leaks across all 1,260 items (previously 11: hun-har-ikke-hoert-fra-ham-siden-paaske, det-er-den-bedste-film-jeg-nogensinde-har-set, han-har-ikke-drukket-noget-endnu-i-dag, plus the 8 pluperfect '...-da-...' items han-var-forsvundet/-han-havde-malet/de-havde-diskuteret/jeg-havde-sovet/hun-havde-skrevet/firmaet-havde-eksisteret/vi-havde-gaaet/hun-havde-sparet-op — each context rewritten to imply the fact via two sequential time-anchored events instead of stating it outright). auktionen-finder-sted-den-3-marts's stale context ('Datoen er fastsat.') replaced with one that still supports present-tense 'finder' for a planned future event. jeg-vil-spise-mere-sundt-fra-i-dag's weak distractor 'kommer til at spise' (a defensible future form) replaced with 'ville spise' (wrong tense, stronger distractor). Dispatched the tester agent for the required re-read of all 11 touched items plus the 'vil jeg...' open-condition addition against prd.md/specs.md rules — verdict FAIL on 1 of 11: hvis-du-ikke-kommer-til-tiden-tager-vi-uden-dig's slot 2 had 'vil tage'/'vil gå' added as accepted answers, but the engine does literal blank substitution and the blank sits before the fixed subject 'vi', so those answers rendered as ungrammatical 'vil tage vi uden dig'. Fixed in ec67f26: reverted that slot to present-tense-only accepted answers (tager/går), matching the sibling item pattern (subject-before-blank items like 'Vi ___ hjemme' can safely take vil+infinitive; this subject-after-blank item cannot without restructuring the sentence, which is out of scope for a data-polish task). Re-ran the leak scan and a uniqueness/level sanity check after the fix: still 0 leaks, 1,260/1,260 unique ids, all levels valid. The other 10 touched items passed the tester's re-read outright, with a few native-check flags noted (not blockers, carried into tids-native-review): 'firmaet...det holdt helt til lukningen' phrasing, whether 'sparede' should really be excluded in hun-havde-sparet-op-i-ti-aar, and stiff wording in det-er-den-bedste-film's new context. Removed tmp_scan_leaks.js (one-off script, fully consumed) and committed the tester's new agent-memory lesson (conditional-slot-multiword-word-order.md: render every accepted answer into the sentence before trusting a grammar-rule-only read, since the game's engine does literal string substitution)."
- saetning-game-2 / Sætningsmaskinen — Modes 5–7: relativværksted, der/det, sætningskæde + SRS + register in index.html / 2026-10-22 / de9e169, bd6523e, 8f70e87
  notes: "Found already fully implemented across three 'Auto-build: uncommitted leftovers' sweep commits (2026-10-17/18) that bundled the real task progress with unrelated files, so PROGRESS.md/SCRATCHPAD.md bookkeeping was skipped — the fourth known occurrence of this pattern (see saetning-data, der_or_det, boejning-modes-1-3 for prior cases). de9e169 flipped MODES[4..6].ready to true and added the shared relative_clause/der_or_det/clause_chain pattern-bucket cases plus LEVELS += 'C1' and the .green tile/slot-item CSS. bd6523e added the three renderers themselves: RENDERERS.relative_clause (free-text input, DC.diff.check against accepted_answers), RENDERERS.der_or_det (2-option MC tiles), RENDERERS.clause_chain (reuses the shared renderTileReorder with a new tileClass/tokens option so it can take item.chunks with green tiles instead of item.tiles). 8f70e87 registered the game card in root /index.html (both the static card and the `games` JS array, sprite 'molle', color #D96D5F). This run VERIFIED rather than rewrote: shared/validate.js = 0 errors/0 warnings across all shared datasets; data.js counts confirmed at exact target (adverb_placement 140, main_to_subordinate 160, direct_question 140, indirect_question 140, relative_clause 180, der_or_det 160, clause_chain 100 = 1,020/1,020); ran the full tests/smoke.mjs matrix (360/390/820/1440 px, dark/light/reduced-motion, keyboard focus, localStorage-blocked) — 0 console errors and 0 oversized/undersized tap targets in every configuration, only the two pre-existing contrast warnings (3.24:1 'desværre' tile, 4.14:1 'ikke' tile) already documented in saetning-game-1's notes as a frozen-palette issue for the designer agent, not a regression. Wrote and ran a disposable puppeteer script (tests/tmp_saetning_567.mjs, deleted after use) that selects Mode 5, 6 and 7 in turn from the start screen and drives a full 10-item round through each (free-text submit for Mode 5, MC tile click for Mode 6, sequential tile placement + check for Mode 7) — all three reached the summary screen with 0 console errors. recordAnswer/weakLabel/patternKey are mode-generic (effMode-based branches already covering all 7 modes), so SRS recording and the round-end weak-item list work for Modes 5-7 without further changes. Root index.html registration confirmed present and correct (href, sprite, color, dark variant all populated, no diff needed)."
- saetning-data / Sætningsmaskinen — data.js: 1,020 items across 7 modes (target) / 2026-10-15 / fbcab71
  notes: "REOPENED (decision #9, QA story US-051) in 2026-10-07 after the earlier 'completed' (commit 1293499) was found to be ~920 items of clone-generator filler. All 7 modes then hand-authored to target across prior runs: adverb_placement 140/140 (555e70f), main_to_subordinate 160/160 (4db9042), relative_clause 180/180 (64a6918), der_or_det 160/160 (8b4b7e1), direct_question 140/140 (913f17f), indirect_question 140/140 (2a35a79). clause_chain (Mode 7) reached 100/100 (10 pre-existing + 90 new, chain-11..chain-100) in commit fbcab71 — committed under a mislabelled 'Auto-build: uncommitted leftovers' sweep, so this closeout was never recorded; this run found and verified it rather than re-authoring. VERIFIED this run: total = 1,020/1,020 across all 7 modes exactly at target (adverb_placement 140, main_to_subordinate 160, direct_question 140, indirect_question 140, relative_clause 180, der_or_det 160, clause_chain 100). shared/validate.js DanskValidate.validateDataset on clause_chain (requiredFields id/level/note/sentence/chunks/accepted_orders) = 0 errors/0 warnings; custom sanity script confirmed every clause_chain item has <=5 chunks (per improvement/specs.md § 6.4 Mode 7), sentence === chunks.join(' '), accepted_orders is a permutation of chunks, levels in B2/C1; 0 duplicate ids across all 1,020 items file-wide; the data.js built-in placeholder/duplicate-content guard = 0 warnings. Also removed two stray files left by the fbcab71 sweep that were debug scratch, not part of the dataset: tmp_gen_chain.js (one-off clause_chain generator) and tmp_chain_lines.txt (its text output) — both already fully consumed into data.js, no longer needed."
- saetning-game-1 / Sætningsmaskinen — index.html: Baba-Is-You block tile theme, Modes 1–4 / 2026-10-06 / 8d4feb6
  notes: "Found already fully implemented (committed under the mislabelled '8d4feb6 Auto-build: uncommitted leftovers 2026-10-04T17-00-01Z' sweep commit); PROGRESS.md was never updated, so the task stayed todo. This run VERIFIED rather than rewrote: cream/coral/blue Baba-Is-You tile theme with dark mode + prefers-reduced-motion; MODES array marks modes 1–4 ready:true, 5–7 ready:false (correctly deferred to saetning-game-2); SRS wired via DC.srs.load/isDue/record/pattern with key format saetningsmaskinen:<mode>:<id>; TTS replay buttons via DC.ui.ttsButton in every renderer. Built a headless DOM-shim harness (tmp_boot_saetning.js, deleted after use — pattern from tmp_boot_boejning.js, extended with document.createTextNode and Element.contains which the shim lacked) and drove all four renderers: Mode 1 adverb_placement (tap-to-place movable tile into a clause-zone gap), Mode 2 main_to_subordinate and Mode 3 direct_question (shared renderTileReorder: tap-to-place full-sentence tiles into slots), Mode 4 indirect_question (tap one of several tiles to fill a blank) — zero console errors, zero boot errors. Ran a full 10-item round through to the summary screen (score/accuracy/weak-items/Spil igen/Gentag fejl/cross-game chip) with zero errors. shared/validate.js (DanskValidate.validateDataset) against the four modes' schemas (tokens/accepted_orders/tiles/accepted_answers etc. per improvement/specs.md § 6.6) = 0 errors / 0 warnings; data.js counts match targets exactly (adverb_placement 140, main_to_subordinate 160, direct_question 140, indirect_question 140). NOTE for a future data-quality pass (not this task): adverb_placement's last ~100 items are a templated .concat(Array(100)...) fill of near-duplicate 'ikke'/variant sentences — schema-valid but low content diversity; worth flagging to a data-polish task. Root /index.html GAMES registration and modes 5–7 are intentionally NOT done here — both belong to saetning-game-2 per its title ('... + SRS + register in index.html').
  RE-VERIFIED 2026-10-15 (commit 2094ddc) now that all 7 modes' data is complete (1,020/1,020): ran the real-browser smoke matrix (tests/smoke.mjs) across 360/390/820/1440 px, dark/light/reduced-motion, keyboard focus and localStorage-blocked — 0 console errors in every configuration. FOUND + FIXED one real prd.md violation: Mode 1's `.slot-gap` buttons measured 28×44 px (min-width:28px in CSS), under the 44×44 px minimum touch target rule (prd.md line 23); changed min-width to 44px, re-ran smoke matrix, tap-target check now passes at all four viewport widths. Drove a full 10-item round through every one of Modes 1–4 with a disposable puppeteer script (tests/tmp_saetning_round.mjs, deleted after use) — all four reached the summary screen with 0 console errors. Confirmed root /index.html still has no saetningsmaskinen entry and MODES still marks 5–7 ready:false, both correctly left for saetning-game-2. NOT fixed (out of scope for this verify pass, flagging for a future polish task): tests/smoke.mjs also reports text contrast ~3.2–4.1:1 on the coral/blue/violet tile buttons (white text) in both light and dark mode, below the 4.5:1 the smoke test checks for — this is not an explicit prd.md rule (unlike the touch-target one) and the palette is specced/frozen in specs.md § saetningsmaskinen, so a color change should go through the designer agent rather than an unattended build run."
- tids-game-1 / Tidsmaskinen shell + modes 1–5 + Med tid / 2026-10-03 / b15b125
  notes: "zones/captions conservative: lit only when the item note states the meaning, else neutral 'Konstruktion: <svar>'; SEO head + sitemap entry + native caption review still to do"
- tids-game-2 / Tidsmaskinen modes 6–9 + timeline theme / 2026-10-03 / b15b125
  notes: "zones/captions conservative: lit only when the item note states the meaning, else neutral 'Konstruktion: <svar>'; SEO head + sitemap entry + native caption review still to do"
- tids-data / Tidsmaskinen data.js, 1,260 items / 2026-10-03 / 59a37c1
  notes: "124 verify:true items need native review; 114 accepted_answers are outside options by design (game must not render them as options); future/modal items use literal auxiliaries"
- fix-verbs-imperative / verbs.js doubled-consonant imperatives (snak, spil, luk…) / 2026-10-03 / 2937b84
- pronomen-game / Pronomenmysteriet game, 6 modes + courtroom theme / 2026-10-03 / 08cf0da
  notes: "PASS WITH ISSUES accepted by PM; SEO head copy + sitemap entry still to do (seo agent)"
- pronomen-data / Pronomenmysteriet data.js, 760 items / 2026-10-02 / a5eceb1
  notes: "native-speaker review still open: 22 rp-de-* deres items, 4 nogle-after-negation items, borrowed-bike item, 3 verify:true sådan items."
- fix-noun-laerer / nouns.js lærer/computer/printer definite plural fix / 2026-10-02 / c4e1167
- boejning-data / Bøjningsværkstedet data.js: 6 modes, 3,273 items / 2026-09-24 / 252f0c3
  notes: "All 6 modes fully populated and validated (zero errors/warnings). Mode counts all at/above targets: fire_former 1,300/900, byg_navneordet 570/500, adjektivvaerkstedet 746/400, sammenligningspressen 186/180, bestemt_ubestemt 250/250, maengdevaerkstedet 221/220. Modes 1-4 auto-generate from shared DANSK_NOUNS/DANSK_ADJECTIVES at load time. Modes 5-6 hand-authored contextual items. Game shell + all renderers already implemented and tested."
- shared-data-adj-verbs / Shared data — adjectives.js (220) + verbs.js (200) / 2026-09-24 / b2c7dc7
  notes: "Fully done. verbs.js = 201 verbs (commit 17a49fd). adjectives.js now = 220 (commit b2c7dc7): added 37 via the existing mechanical builders — 12 -ig/-lig (flittig, fornuftig, villig, rigelig, ivrig, grundig, hyppig, dygtig, kraftig, ordentlig, saftig, luftig), 16 regular monosyllabic -est class via adjReg (klar, fjern, stejl, vild, mild, stiv, våd, rar, dyb, fed, flink, frisk, rask, vred, tavs, barsk — all chosen so no consonant-doubling is needed, since adjReg does not double), 3 -som m-doubling (opmærksom, betænksom, sparsom), 4 -isk periphrastic (magisk, tragisk, komisk, demokratisk), 2 -løs periphrastic-with-neuter-t (trådløs, smagløs). node shared/validate.js = 0 errors / 0 warnings across all datasets; strict re-check (all 10 adjective schema fields required, dedupeField base) = 0 errors / 0 warnings, 220 items, unique ids+bases, all flags boolean, levels A1 45 / A2 72 / B1 74 / B2 29, 28 verify:true (carried over, native-speaker confirmation of rare comparatives). Downstream boejning-data Mode 2/3/4 can now read the full 220-adjective set at load time."

- shared-data-nouns / Shared data — nouns.js (300 nouns, all schema fields) / 2026-09-23 / 7318872
  notes: "Completed: shared/data/nouns.js now exports 325 nouns via window.DANSK_NOUNS (target was 300). This run added 137 (103 builder-safe REGULAR + 34 explicit MANUAL). MANUAL entries cover the forms the noun() builder cannot derive: consonant-doubling (metal→metallet, kop→koppen, klub→klubben, medlem→medlemmet, billet, fabrik, knap, tablet, rabat, skat, ret, forskel, sæk, kok), schwa-elision -el/-er stems (gaffel→gaflen, muskel→musklen, seddel→sedlen, skulder→skuldre, regel→reglen), agent -er nouns whose plural is -e but definite plural drops the extra e (tjener→tjenere→tjenerne, kunstner, musiker, skuespiller, forfatter, politiker, forsker — NOTE the builder would wrongly produce e.g. 'tjenerene'; the pre-existing REGULAR entry 'lærer' at ~line 216 has this latent bug producing 'lærerene' and should be corrected to MANUAL 'lærerne' in a future data-repair pass), irregular (landmand→landmænd, løn→lønninger), foreign (museum→museet→museer), and zero-plural-with-doubling (myg→myggen, lam→lammet, spil→spillet). Validation via shared/validate.js (DanskValidate.validateDataset with all noun schema fields required) = 0 errors / 0 warnings; unique ids, 0 duplicate bases, all genders en/et, all plural_pattern values in the allowed set, all indefinite_singular consistent with gender+base, 72 irregular-ish forms (>40 min), 10 flagged verify:true (café/idé/eksamen/morgen/køkken/sol/frygt/app/menneske carried over + tallerken new). Levels: A1 135, A2 120, B1 65, B2 5. Downstream: boejningsvaerkstedet/data.js Mode 1 (fire_former) reads DANSK_NOUNS at load time so its item count auto-scales from 752 toward the 900 target with no regeneration needed."
- boejning-modes-4-6 / Bøjningsværkstedet — Modes 4–6 + round-end + register in index.html / 2026-09-22 / 1e61f14
  notes: "The three renderers (RENDERERS.sammenligningspressen three-slot press, RENDERERS.bestemt_ubestemt and RENDERERS.maengdevaerkstedet via the shared makeMcRenderer for context+MC), the round-end summary (score, accuracy, ≤3 weak items, Spil igen, Gentag fejl, cross-game chip), and the root /index.html GAMES registration (entry present at index.html:385-393, recommended:true) were ALL already committed in prior runs but the task stayed todo. This run VERIFIED and FIXED rather than rewrote. BUG FOUND + FIXED (commit 1e61f14): Mode 5 (bestemt_ubestemt) and Mode 6 (maengdevaerkstedet) items follow prd.md § 2.4 contextual/quantifier schemas which carry NO `mode` field (unlike fire_former/adjektiv/byg/sammenligning whose prd schemas include mode). renderItem routed via RENDERERS[item.mode] and weakLabel branched on item.mode, so those two modes fell through to the _fallback empty-state and never rendered — mode buttons enabled (pool>0 via buildStartControls) but Spil showed the 'kommer snart' empty state. Both now use `item.mode || state.mode` (a round is always single-mode, so state.mode is the correct discriminator). Modes 1-4 unaffected (their items set mode === state.mode). VERIFICATION (headless DOM shim tmp_boot_boejning.js, extended with an Element.contains method the real browser provides): boots 0 console errors; sammenligningspressen renders 3 slot-inputs; bestemt_ubestemt + maengdevaerkstedet each render 2 options + a context blank and process a keyboard answer; a full MC round runs to the summary screen — 0 console errors throughout. shared/validate.js (DanskValidate.validateDataset) = 0 errors / 0 warnings for all three arrays (sammenligningspressen 151, bestemt_ubestemt 37, maengdevaerkstedet 35); correct-in-options violations = 0; 0 duplicate ids across all six modes. NOTE for boejning-data (still in-progress): Mode 4/5/6 item COUNTS are under the prd § 2.4 targets (151/180, 37/250, 35/220) — growing those datasets belongs to boejning-data, not here; the renderers scale automatically as data.js grows (arrays read at load). No renderer change needed for larger datasets."
- shared-core-1 / DanskCore module 1 — store, tts, srs, diff (shared/dansk-core.js) / 2026-07-15 / 5534b28
- shared-core-2 / DanskCore module 2 — level, ui, quiz (append to shared/dansk-core.js) / 2026-07-15 / e5fe18c
- shared-data-pronouns-clauses / Shared data — pronouns.js + clause-patterns.js (87 items) + validate.js / 2026-07-16 / 9c4afe0
- boejning-modes-1-3 / Bøjningsværkstedet — Modes 1–3: Fire former, Byg navneordet, Adjektivværkstedet / 2026-09-21 / 605b801
  notes: "All three renderers were implemented in commit 605b801 (mislabelled 'Auto-build: uncommitted leftovers') but PROGRESS.md was never updated, so the task stayed marked todo. This run VERIFIED the work rather than re-writing it: (1) shared/validate.js (via the committed harness) passes 0 errors / 0 warnings for fire_former (752), byg_navneordet (570) and adjektivvaerkstedet (606); Mode 2 order/piece integrity check = 0 problems. (2) Booted the index.html inline game script in a minimal Node DOM shim with TTS/AudioContext/matchMedia all absent — game boots with ZERO console errors; each of the three modes renders an item and processes an answer: Mode 1 free-text wrong answer shows the proofing slip with 'Rigtigt svar' + note; Mode 3 same; Mode 2 tap-to-place fills 3 slots and check() produces done-correct/done-wrong feedback. RENDERERS.fire_former, RENDERERS.byg_navneordet, RENDERERS.adjektivvaerkstedet all present and wired via the RENDERERS registry; mode buttons auto-enable because DATA[key] arrays are non-empty. Also removed stray tmp_gen_test.js accidentally committed in 605b801. NOTE: Mode 1/3 item COUNTS will grow automatically toward the 900/400 targets as shared-data-nouns (188/300) and shared-data-adjectives (183/220) are completed — no renderer change needed. Root /index.html GAMES registration is intentionally NOT done here (belongs to boejning-modes-4-6, per boejning-shell notes)."
- boejning-shell / Bøjningsværkstedet — index.html: parchment/brass theme, start screen, routing, SRS / 2026-09-06 / 21286c2
  notes: "Full shell built and verified via a Node DOM shim (boots with zero runtime errors, TTS/sound safely guarded when unavailable). Delivers: parchment/brass theme with CSS custom properties + [data-theme=dark] dark mode + prefers-reduced-motion handling; start screen (title + one Spil button + compact 6-mode selector + A1-B2 level chips, persisted to localStorage via DanskCore.store namespace 'boejningsvaerkstedet'); round engine that draws up to 10 items preferring SRS-due (DanskCore.srs.nextItems) padded with shuffled pool; SRS records item results AND pattern keys in the prd format 'pattern:boejningsvaerkstedet:noun:<form-slug>:<plural_pattern>'; round-end summary (score, accuracy, <=3 weak items, Spil igen, Gentag fejl, one cross-game chip -> En/Et-traener when noun-form accuracy <70%); SOUND_THEME per prd 2.5. Mode 1 (Fire former) is FULLY IMPLEMENTED as the working slice: 2x2 Ubestemt/Bestemt x Ental/Flertal grid with one highlighted target cell, free-text entry normalized via DanskCore.diff.check, proofing-slip feedback (correct auto-advances ~800ms; wrong shows correct answer + note + TTS replay + Videre). Modes 2-6 route to a graceful empty-state placeholder because DATA[mode] arrays are still empty (see boejning-data task). NEXT (boejning-modes-1-3): the RENDERERS registry in index.html is the extension point — add RENDERERS.byg_navneordet (tap-to-place tiles, reuse DanskCore.quiz.tiles) and RENDERERS.adjektivvaerkstedet; these need boejning-data Modes 2-3 populated first. Mode buttons auto-enable once their DATA[key] array is non-empty (poolFor check in buildStartControls), so no shell change is needed to surface them — only add the renderer + the data. Root /index.html GAMES registration is intentionally NOT done here (belongs to boejning-modes-4-6 task)."
