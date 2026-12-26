# KPI contract and champion/challenger check

Offline evaluation tooling: Node built-ins only, no network, no telemetry, no writes. It never approves a release or promotes a candidate.

**This repository is public.** It holds the tool, a synthetic example contract and synthetic fixtures. Real policy (targets, floors, windows, metric names), scorecards, findings, URLs, credentials and learner data must never be committed.

## Running it

The contract is always passed explicitly. There is no default.

```
node improvement/kpi/cli.mjs contract --contract <contract.json>
node improvement/kpi/cli.mjs validate --contract <contract.json> <scorecard-or-comparison.json>
node improvement/kpi/cli.mjs report   --contract <contract.json> <scorecard.json>
node improvement/kpi/cli.mjs compare  --contract <contract.json> <comparison.json> <champion.json> <candidate.json>
node --test tests/kpi.test.mjs
```

Synthetic example:

```
node improvement/kpi/cli.mjs compare --contract improvement/kpi/contract.example.json improvement/kpi/fixtures/synthetic-comparison-corrective.json improvement/kpi/fixtures/synthetic-champion.json improvement/kpi/fixtures/synthetic-candidate.json
```

Exit codes: `0` valid / accepted, `1` rejected, `2` invalid input, contract or usage, `3` insufficient evidence. `report` exits `0` for any valid scorecard, including red ones. Output is JSON on stdout and is the same for the same input.

## Private contract and actuals

Keep the real contract and all real files in a folder **outside every checkout and worktree**, pass their paths, and redirect output to that folder. Output repeats contract names and targets, owner, device, versions, scopes, limitations and test/defect ids, so treat it as private.

Do not collect live user data. Record aggregates and opaque evidence ids (letters, digits, `. _ : -`), and keep the evidence itself with your private material.

1. Set `"synthetic": false` in the real contract and in every real input. A contract only accepts inputs of its own sort.
2. Run `contract --contract <file>` and copy `contractVersion` and `contractSha256` into each scorecard and comparison.
3. Predeclare the comparison (test inventory and thresholds) before measuring the candidate.

The digest covers the exact bytes of the contract, so any edit, including line endings, means re-pinning. An input with a different version **or** digest is refused. `.gitattributes` keeps the tracked example byte-stable.

## Contract

[`contract.example.json`](contract.example.json) shows the shape. All its names and numbers are invented.

| Section | Holds |
|---|---|
| `optimization` | minimum relative and absolute gain, maximum non-target regression, repeat floor, which measurement kinds are guarded and which need a budget |
| `defects` | severity levels, highest first, and which of them block |
| `metrics[]` | `id`, `title`, `kind`, `critical`, `release`, `naAllowed`, optional `hardGate`, plus the parameters of the kind |

| Kind | Contract parameters | Scorecard data |
|---|---|---|
| ratio | optional `minDenominator` | `numerator`, `denominator` |
| units | optional `requiredUnits`, `unitDenominator` | `units[]` of `id`, `numerator`, `denominator` |
| aggregate | `stat` (median, percentile, max, min), `percentile`, `op`, `target`, `minSamples` | `samples[]` |
| seo | `seo`: window length, country, search type, floors and growth targets | `seo.baseline`, `seo.current` |
| cycle | `cycle`: window weeks, card floor, minimum reduction | `cycle.baseline`, `cycle.current` |
| study | none | `study` |
| tests, defects | none | derived from the `tests` and `defects` sections |

Fixed in code, whatever the contract says:

- no open blocking defect, and the highest severity always blocks;
- every mandatory test passes, and any flake fails;
- exactly one `tests` and one `defects` metric, both hard gates;
- a measured red on a critical metric rejects, in or out of scope;
- nothing is approved or promoted automatically.

## Scorecard

- `contractVersion`, `contractSha256`, `synthetic`, `role` (`champion`, `challenger` or `baseline`).
- `provenance`: `sourceCommit` (what the artifact was built from), `candidateCommit` (the artifact this card describes), `observedCommit` (where evidence was gathered), `artifactSha256`, `corpusSha256`, `date`, `version`, `owner`, `device.name`, `device.profile`, `settings`. A challenger's `sourceCommit` must equal the champion's `candidateCommit`.
- `metrics[]`: `metricId`, `evidenceId`, `sampleScope`, the data for its kind, optionally `limitations` and a per-metric `observedCommit`. Or `metricId` plus `notApplicable: "<reason>"`.
- `tests[]`, `defects`: leaving them out means unknown, not clean.
- `measurements[]`: repeated `samples` (cost, latency, size) with an optional `budget`, or `quality` counts.

Unknown fields are rejected.

**Historical baselines.** If `observedCommit` differs from `candidateCommit`, the metric is gray, with the original result kept as `observedStatus`. It counts only with an `unchangedProofs[]` entry from that commit to the candidate commit whose observed and candidate artifact hashes both equal `provenance.artifactSha256`.

## Comparison and decisions

`green` met · `red` measured and failed · `gray` unknown or insufficient · `na` not applicable, with a reason. There is no score or average.

**Test inventory.** `testInventory` lists the expected mandatory test ids apart from both scorecards. Each must appear, marked mandatory, on both cards and pass on the candidate. It must be dated no later than the candidate measurement and declared by someone other than the candidate owner.

**Scope.** `targeted` gates on the hard gates plus the listed metric ids; `complete` gates on every release metric.

**Corrective lane:** each case fails on the champion and passes on the candidate, on the same corpus, marked valid and reviewed by someone other than its identifier and the candidate owner.

**Optimization lane:** declare the target and threshold (no lower than the contract floor) before measuring. A tie or a smaller gain keeps the champion. A regression above the contract limit is rejected here; approving that tradeoff is a separate manual step.

`accepted` means only **eligible for review**. Evidence verification, independent review, exact-artifact verification, staging, rollback and owner approval are listed as `pending-external`.
