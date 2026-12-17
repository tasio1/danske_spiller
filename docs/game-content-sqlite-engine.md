# SQLite game content build contract

The game-content engine imports approved content into an ephemeral SQLite
database and reconstructs just the selected static assets with parameterized
queries. Game HTML, browser-local progress, CSS, URLs, and production hosting
do not depend on a live database. The source and SQL engine must stay outside
the deployed tree.

## Layout

- `db/game-content/seed.json`: schema version, source commit, and one entry per
  reviewed exact UTF-8 fragment. Each entry has a stable game slug and
  fragment ID, a content revision, SHA-256, and the original text. The
  checksum addresses the exact encoded payload: CRLF, characters such as
  æ/ø/å, whitespace, and ordering are not normalized.
- `db/game-content/manifest.json`: the same source commit, list of covered
  games, and ordered fragment references for each static output path.
  An artifact checksum records the initial whole-file baseline, independently
  of the per-fragment checksums.
- `scripts/game-content-db.py`: schema, import, validation, and ordered
  export. It does not evaluate JavaScript or HTML. It requires Python 3.8+
  with its standard-library `sqlite3` module, and no separate service.
- `tests/game_content_db_test.py`: synthetic unit and negative tests of the
  contract. Run `python3 tests/game_content_db_test.py -v`.

## Release use

Run the engine only in a freshly copied release tree, before artifact hashes
or publication. Use the same command in development and CI.

```sh
python3 scripts/game-content-db.py --dist dist --expect-games 17 --materialized-input
```

The optional shared context covers common lexicon assets, but is not counted as a game.
To inspect coverage without writing files, run `python3 scripts/game-content-db.py --report --expect-games 17`.

Materialized input allows the original static fallback/legacy pages to remain
valid. The build finds each reviewed fragment once, replaces it with an
in-memory token, restores it from the database, and requires byte parity with
the copied input. It fails on new or changed content unless the reviewed seed
and manifest agree. It leaves reviewed content and unrelated page changes
independent. Add `--verify-baseline` for an exact comparison with the recorded
original full-file hashes before changing surrounding page markup.

Without `--materialized-input`, every fragment is read from the database
into an explicit `@@SJOVT_DB:<game>:<id>@@` token in the copied template.
Template mode always verifies the full reconstructed hash. A complete asset
can be represented by one token. The combined format supports a later
conversion to source templates without adding a runtime service.

The build validates all planned output files before replacing the first
file. Artifact paths must be relative, use a known static extension, and
must not have symbolic-link ancestors or be multiply-linked files. Undeclared
templates, malformed markers, invalid encodings, orphaned content, and
repeated or misordered fragments are fatal. Never publish a failed build or
serve its incomplete tree directly.

## Updating a game

Review semantic changes to exercises separately from metadata and layout.
Preserve existing fragment IDs and all published exercise/progress keys.
When editing verified content, update the exact payload, increment the
fragment revision, update checksums deliberately, and review the seed and
manifest diff together. Before staging, run the database contract tests and
the usual release gates (content checks, browser behavior and saved-progress
compatibility). No learner records, credentials, database files, or new API
are part of this design. Roll back by serving the previous static artifact.
