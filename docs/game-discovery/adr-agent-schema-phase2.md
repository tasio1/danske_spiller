# ADR: agent-readable game schema, Phase 2 (metadata only)

Status: implemented on `feature/agent-schema-phase2`, not committed or deployed. Verified locally
(see Verification); CI has not run and root verification is pending.
Baseline: `83d8e3a34cccafaae4fb99e4f04022e3ed486a99`.

`docs/` is not on the `scripts/build-dist.sh` allowlist, so this file is not deployed.

## Decision

Change only the `LearningResource` JSON-LD block in the `<head>` of the 25 canonical game pages.
The root-approved scope is narrower than the earlier Opus proposal.

Unchanged: homepages, all non-game schema (including `EducationalOrganization` on the homepage and
article `author`/`publisher`), `FAQPage`, `BreadcrumbList`, `hreflang`, titles, meta tags, body and
visible copy, catalog, `llms.txt`, robots, sitemap, `shared/`, database, locales, gameplay, data and
CI workflow.

## Block contract

- Exactly one block per game, all 25.
- Fields: `name`, `description`, `url`, `isPartOf`, `teaches`, `educationalLevel`, `inLanguage`,
  `isAccessibleForFree`, `learningResourceType`.
- `name` is `catalog.title.da`; `url` is the canonical.
- `educationalLevel` is the catalog CEFR range as an inclusive array. These are **recommended
  starting levels**, not certification or assessment.
- `isPartOf` is `{"@type":"WebSite","name":"Sjovt Dansk","url":"https://sjovtdansk.dk/"}`. It
  replaces `author` Organization. No legal entity, person or homepage `@id` is introduced.
- `learningResourceType` is `["Spil","Øvelse"]`; `isAccessibleForFree` is `true`.
- `inLanguage` is `da`, the canonical page language. It does not describe the language of scored
  answers. Support and response languages are stated in `description`.
- Every description ends with "Hjælpetekster findes på dansk, engelsk, ukrainsk og polsk."
  (matches `catalog.supportLanguages` and the runtime locale picker).

## English-answer exceptions (source provenance)

| Game | Sentence | Evidence |
|---|---|---|
| Falske venner | Svarene i øvelsen er på engelsk. | `falske-venner/index.html`: "vælg, hvad det markerede ord betyder på engelsk" |
| Dansk Mester | Nogle øvelser har svar på engelsk. | `danske-phraser/dansk-mester.html`: quiz direction `da2en` sets `answer` to `q.it.en` |
| Adverbier og bindeord | Nogle øvelser har svar på engelsk. | `adverbs.html`: meaning mode offers `meaning` values, which are English |
| Idiomjægeren | Nogle øvelser har svar på engelsk. | `idiomjaeger.html`: `bIdiomMeaning` and `bExampleDetective` use `mcq(d.m, …)`, where `d.m` is the English meaning |

The other 21 games were not exhaustively audited mode by mode for English scored answers. Their
descriptions make no claim about response language.

Dansk Mester and Danske Antonymer also say "Niveauet er et anbefalet startniveau; nogle opgaver er
mere avancerede." Dansk Mester has items tagged B2 and C1; the antonyms page visibly says B1–C1.

## Audit of all 25

"Common" means: support sentence appended, and `author` replaced by `isPartOf`.

| Game (schema `name`) | Levels | Change against baseline |
|---|---|---|
| Dansk Mester | A1–A2 | common; levels were A1–B2; English and level sentences |
| En/Et-træner | A1–A2 | common; name was "En eller Et" |
| Kort og vej | A1–A2 | **new block** |
| Beskedjagten | A1–A2 | **new block** |
| Butikslisten | A1–A2 | **new block** |
| Tal og tid | A1–B1 | common |
| Bøjningsværkstedet | A1–B2 | common |
| Vælg et svar | A2 | **new block** |
| Verb-glosekort | A2–B1 | common; `teaches` replaced |
| Magiske Verber | A2–B1 | common; name was "Danske Verber" |
| Præpositionsmester | A2–B1 | common; name was "Danske Præpositioner" |
| Sammensatte ord | A2–B1 | **new block** |
| Faste makkerpar | A2–B1 | **new block** |
| Nutids-r-værksted | A2–B1 | **new block** |
| Falske venner | A2–B1 | had no `author`; added `description`, `isPartOf`, `learningResourceType`; level string became an array; English sentence |
| Pronomenmysteriet | A2–B2 | common |
| Tidsmaskinen | A2–C1 | common |
| Sætningsmaskinen | A2–C1 | common |
| Konjunktion Crush | B1 | common; name was "Konjunktioner" |
| Forbindeord | B1 | common; `teaches` replaced |
| Danske Antonymer | B1–B2 | common; name was "Danske Modsætninger"; levels were B1–C1; level sentence |
| Ordstillingsdetektiven | B1–B2 | common |
| Adverbier og bindeord | B1–B2 | common; English sentence |
| Læseforståelse | B1–B2 | common; "Ikke officielt prøvemateriale" preserved |
| Idiomjægeren | B2 | common; `teaches` replaced; English sentence |

The seven new blocks and Falske venner take their description from the page's HTML meta
description. `teaches` for the new blocks follows what each page visibly practises.

## Tests

- `tests/schema-static.mjs` pins the exact, closed object for all 25, checks JSON-LD validity on
  every sitemap page, and runs in-memory mutations. It reads JSON-LD script tags with a quoted or
  unquoted `type` value. `tests/agent-catalog-static.mjs` calls it for source, and for `dist` with
  `--dist`.
- Schema on pages outside the 25 games is parsed but not forbidden, so a future truthful guide may
  use `LearningResource`. That this change touches only the 25 game blocks is a property of this
  diff, verified independently at byte level (see Verification), not a permanent test rule.
- `tests/localization-mixed-cache.mjs` (run by CI) rebuilds an old cached `faste-makkerpar` page
  from the current one and pins its hash. One line now strips the new block first; the pinned hash
  is unchanged.
- Byte identity of everything outside the blocks is **not** asserted by a test (except indirectly
  for Faste makkerpar). Check it with `git diff`.

## Verification

Local independent verification by Codex:

- The raw diff on all 25 games is `LearningResource`-only; 7 of the blocks are new.
- 262 candidate artifacts, of which 237 are unchanged; 34 SQLite artifacts.
- 15 static suites passed, including 1,728 SEO checks.
- Source and `dist`: the 25 game pages and JSON-LD on 100 sitemap pages.
- The mixed-cache tests passed against the original pinned SHA.
- 36 keyed real questions in Kort og vej.
- The release browser check passed.

Not covered: nothing was run in production or CI, and root verification is pending. These results
predate the final follow-up to `tests/schema-static.mjs` (removal of the outside-game
`LearningResource` assertion, unquoted `type` support and two mutations), which has not been run.

## Build note

`db/game-content/manifest.json` pins full-file hashes for some of the edited pages. CI builds with
`--materialized-input` without `--verify-baseline`, which checks fragments only. A manual
`--verify-baseline` run against current sources would report changed hashes. The manifest was left
unchanged.

## Organization schema left in place (separate review proposed)

At baseline, 91 public routes carried `Organization` or `EducationalOrganization`: 82 with `author`,
73 with `publisher`, 1 with `EducationalOrganization` (the sets overlap). This phase removes
`author` from 17 game pages. The remaining 74 routes (65 articles and English guides with
`author`/`publisher`, 8 blog and wiki indexes with `publisher`, the homepage) are untouched. Whether
"Sjovt Dansk" should be described as an organisation there is a separate decision.

## Known issues, not changed

- **FAQ parity** needs a sitewide review. `FAQPage` markup and visible FAQ copy were not edited, and
  visible level claims may differ from the schema (antonyms says B1–C1).
- **hreflang:** five pairs link an English guide to a Danish game page, which are not equivalent
  content: `en/en-or-et`, `en/danish-word-order`, `en/danish-prepositions`, `en/danish-verb-tenses`,
  `en/danish-pronouns`.
- **English homepage** `en/index.html` meta description says 14 games; there are 25.
- **Catalog and `llms.txt`** state response language too broadly: only Falske venner carries
  `responseLanguage`, although Dansk Mester, Adverbier and Idiomjægeren also have English answers.

Phase 3 is separate and not started.
