# SQLite game content catalog

This migration covers all 17 shipped games: the 16 homepage cards and the
sitemap-only Sætningsmaskinen, plus shared Danish reference data. The seed contains
75 content sections in 26 source assets, not player records. The reference is
the deployed commit 3c4bc8e9de194d74acad4910972edfe7134362a5.

## What changes in Dev, Staging, and Production

1. **Dev:** `scripts/build-dist.sh` copies the usual static files, imports the
   reviewed seed into SQLite, queries fragments in original order and rebuilds
   the content in the copied tree. Missing, mismatched and repeated fragments
   fail CI. The database and seed are never copied into the published tree.
2. **Staging:** the same CI artifact still runs as a static site below a path
   prefix. The release workflow adds the existing staging-only noindex rule.
3. **Production:** the existing promotion uses the same CI artifact after staging
   and dry-run checks. The first release is intentionally content-neutral.
   Roll back by restoring the previous checked static release using the existing
   procedure. There is no live schema or player database to roll back.

## What is in the catalog

The ten games with inline exercise data or mixed logic/data scripts keep their
source code. The other seven use one or more data assets, some alongside curated
inline hints. The catalog stores the exercise banks and selected data tables,
not rendering, progress logic, translations provided by users, or the whole HTML.

- The Antonymer seed is the 316 pairs used by the game, not the older 336-row CSV.
  Exact ordering, difficulty, examples and the three legacy aliases are preserved.
- Forbindeord and Præpositionsmester use original ordered exercise-builder call
  blocks. No game code is executed during ingestion.
- Tal og tid's generator and Læseforståelse's corpus checks are still in place.
  Shared lexical data and generated runtime data go through their existing validators.
- Scoring, localStorage keys, answers, design and canonical URLs are unchanged.

The checked-out website is a materialized copy for local file use and legacy
GitHub Pages. Do not edit that copy and the seed independently. For a content
change, review the intended seed fragment and version together with its matching
projection and hashes in the same PR; preserve stable IDs and saved-progress keys
unless the PR includes a tested compatibility migration. Application-only changes
outside those content fragments do not need a seed update. Normal CI does not
freeze the migration baseline forever.

## Checks

```sh
python3 scripts/game-content-db.py --report --expect-games 17
python3 -m unittest discover -s tests -p '*_test.py'
bash scripts/build-dist.sh
```

For the first migration only, build the independently checked original revision
and compare its public output to the new build:

```sh
python3 scripts/game-content-db.py --dist dist --materialized-input --expect-games 17 --verify-baseline
python3 tests/release-parity.py path/to/original/dist dist
```

This checks all 127 public artifacts, not just the changed build files. A separate
browser gate exercises root and Pages-style URLs, small and large screens,
gameplay and saved progress. Review stage and dry-run output before live promotion.
