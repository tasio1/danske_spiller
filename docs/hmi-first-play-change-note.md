# First-play navigation: change note

## Decision

Add a direct, localized, static first-play link. The original choose-game path, the catalogue and all content are preserved.

## Behaviour

- A scoped shortcut opens category 1 Flervalg through the existing mode entry, so state, filters, back and replay behave as they do for a normal mode start.
- A guard prevents accidental double activation.
- No telemetry is added, and assessment data is unchanged.

## Verification and release

- CI runs `tests/hmi-first-play.mjs` against the exact `dist` release artifact.
- External deployment gates still apply. A passing test run does not by itself mean the change is deployed.
