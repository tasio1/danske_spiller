# Versioned metric contract and evidence check

**Date:** 2026-12-26 · **Status:** tooling added, awaiting review. Everything tracked here is synthetic.

## Decision

Product changes are judged against a versioned metric contract, with a scorecard of sourced evidence and a champion/challenger check that runs offline. The check can say a candidate is eligible for review. It cannot release, promote or approve anything.

## Why

- A missing measurement must stay visibly unknown, not read as a pass.
- Comparisons only mean something with the same contract, corpus, device, profile and settings.
- Averages can hide a critical failure, so each metric keeps its own status.

## Choices

- **Policy is external.** The repository is public, so the real contract stays owner-local. The code holds the mechanics and a few strict principles.
- **Pinned by content.** Inputs name the contract version and the SHA256 of its bytes.
- **Separate test inventory.** A test that both scorecards leave out is still noticed.
- **Strict input:** unknown fields, duplicate ids, non-finite numbers and zero denominators are rejected.

## Limits

- Evidence is self-reported. The tool does not open evidence ids, run tests, hash artifacts, or check commits against git.
- The digest proves which contract was used, not who approved it. Whoever can edit the contract and the inputs can re-pin them.
- Independence compares names. Predeclaration compares dates, so same-day ordering is not proven.
- The test inventory is only as complete as the person who wrote it.
- An unchanged-artifact proof is a claim that needs independent verification.
- Sample floors are floors, not statistical significance. No variance or confidence analysis is done.
- CI runs the synthetic tests only, so it never checks the real contract.
- No existing game, UI, storage key, runtime or build allowlist changes.

## Changing a contract

Any change gives a new digest; give it a new `contractVersion` too. Older inputs are refused, not reinterpreted.
