# Sjovt Dansk — private localization batch 1 (DA / EN / UK)

Base: `88f811f26f5f911b97f47dd70ef27559ac665777` (selected logo production release). No partial publication. This batch covers eight of the existing 25 games; other batches and homepage/shared availability labels must be integrated and independently reviewed before a single combined release.

| Game | Localized support surfaces | Assessed content purposefully unchanged |
|---|---|---|
| Kort og vej | Title, CEFR heading, 3 map selectors/captions, map instructions, question heading, help, results and route feedback | Danish starting direction and route commands, grid place names and directional labels, Danish choices, exact trace logic |
| Beskedjagten | Title, 3 change question types and hints, notice headings, results/replay, old/new feedback, error and related links | All 24 Danish notice pairs/templates/old/new values, exact answer labels, randomization and seen/miss state |
| Butikslisten | Title, instructions, three department names, units explanation, progress, right/wrong field feedback and result | All 18 Danish list triples and distinct-sign alternatives; number/unit/product comparisons |
| Vælg et svar | Title, three round names, 18 context/role/goal fields, 36 mistaken-reply explanations, post-answer reply framing, progress and replay | Danish utterance, correct reply/distractors and follow-up utterance; unchanged IDs and first-answer lock |
| Sammensatte ord | Title, two modes and their explanations, hints/feedback for all 24 IDs, saved-result and reset copy, read-aloud availability, scores/replay | All 24 Danish sentences and spelling choices, answer-selection logic, Danish TTS, existing storage namespace, results/history |
| Faste makkerpar | Existing pilot explanations and UI preserved; title and 18 context settings now translated | Danish example/utterances, assessed Danish choices, complete sentences and chunks; existing 18 explanations and lock/replay |
| Nutids-r-værksted | Title, three round labels, step instructions, 24 grammar cues, keep/correct framing, two-step feedback and summary | Danish marked sentence, spise/spiser proof choices, Danish original/corrected forms; exact two-step scoring and state |
| Falske venner | Title, three modes, 18 settings and 18 explanations, help, feedback framing, scores/replay | Danish context and highlighted target, intentionally English answers and trap choices/glosses; existing IDs and exact keyboard grading |

## Implementation and guardrails

`shared/game-locale.js` is optional and reads the established `window.Sjovt.locale.get()`/`sd:localechange`. It performs text presentation only, safe leaf/attribute binding and mixed-language variable spans. Local catalogs use explicit DA/EN/UK keyed messages and stable content IDs. Missing or malformed translation falls back to Danish; embedded Danish presentation fallback protects cached older HTML lacking the new helper/catalog. Faste makkerpar retains its existing proven pilot adapter. The browser language preference key, game answer data, SQLite source and materialization manifest, game routes, static canonical and metadata, image assets and theme/layout are unchanged. Static `noscript` fallback is Danish by design. Actual exercise text is never translated into an answer; source hint information is not expanded. Help/examples preserve Danish target terms where pedagogically relevant. The overall page retains `lang=da`, localized text/roles and unchanged Danish/English exercise text have explicit language tags.

## Verification

- Exact isolated artifact: `scripts/build-dist.sh` verified all 34 SQLite artifacts and 176 public artifacts; release parity passed. All eight game data.js files and db/game-content are byte-identical to base.
- `node tests/game-locale.test.mjs` checks fallback, interpolation and non-HTML DOM updates, mixed-language spans and event cleanup.
- `node tests/localization-batch1.mjs` (after exact artifact build, with `CHROME_PATH`) validates 1,446 message/item fields plus 18 Faste settings and all earlier Faste explanations, 48 responsive mobile/desktop flows (360/390/1440, light/dark), all 8 full-round score/mistake-replay flows, and mixed cache with old HTML when `BATCH1_OLD_ROOT` points to exact base archive. No partial production promotion.
- Existing release and game regression suites are retained; Beskedjagten's static SEO assertion now requires the new title annotation while keeping the exact Danish title.

Remaining integration: do not mark the entire site translated until the other 17 games and all locale catalog/coverage notices are integrated; ensure final one combined candidate passes independent bilingual and source review, all baseline CI and actual staging/production checks. This is AI-assisted translation and engineering review, not independent native-human validation.