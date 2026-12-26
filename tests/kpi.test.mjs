// Offline tests for improvement/kpi. All names and numbers are synthetic. Run: node --test tests/kpi.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  loadContract, parseContract, validateScorecard, validateComparison, evaluateScorecard, compare, ValidationError,
} from '../improvement/kpi/kpi.mjs';

const kpiDir = fileURLToPath(new URL('../improvement/kpi/', import.meta.url));
const fixtures = join(kpiDir, 'fixtures');
const cli = join(kpiDir, 'cli.mjs');
const EXAMPLE = join(kpiDir, 'contract.example.json');
const POLICY = loadContract(EXAMPLE);

const exampleDoc = () => JSON.parse(readFileSync(EXAMPLE, 'utf8'));
// A synthetic variation of the example contract, loaded from its exact bytes.
const policyFrom = (edit) => {
  const doc = exampleDoc();
  edit(doc);
  return parseContract(JSON.stringify(doc));
};
const def = (doc, id) => doc.metrics.find((m) => m.id === id);
const pin = (policy, ...docs) => {
  for (const d of docs) Object.assign(d, { contractVersion: policy.contract.contractVersion, contractSha256: policy.sha256 });
};

const load = (name) => JSON.parse(readFileSync(join(fixtures, `synthetic-${name}.json`), 'utf8'));
const champion = () => load('champion');
const candidate = () => load('candidate');
const corrective = () => load('comparison-corrective');
const optimization = () => load('comparison-optimization');
const metric = (card, id) => card.metrics.find((m) => m.metricId === id);
const drop = (card, id) => { card.metrics = card.metrics.filter((m) => m.metricId !== id); };
const row = (report, id) => report.metrics.find((m) => m.metricId === id);
const measurement = (card, id) => card.measurements.find((m) => m.id === id);
const caseOf = (card, id) => card.tests.find((t) => t.id === id);
const ratio = (metricId, numerator, denominator) =>
  ({ metricId, evidenceId: `SYNTHETIC-x-${metricId}`, numerator, denominator, sampleScope: 'synthetic' });
const samples = (metricId, values) =>
  ({ metricId, evidenceId: `SYNTHETIC-x-${metricId}`, samples: values, sampleScope: 'synthetic' });
const card = (...metrics) => { const c = champion(); c.metrics = metrics; return c; };
const status = (entry, policy = POLICY) => {
  const c = card(entry);
  pin(policy, c);
  return row(evaluateScorecard(c, policy), entry.metricId).status;
};

function run(edit, comparison = corrective, policy = POLICY) {
  const input = { comparison: comparison(), champion: champion(), candidate: candidate() };
  pin(policy, input.comparison, input.champion, input.candidate);
  edit?.(input);
  return compare(input.comparison, input.champion, input.candidate, policy);
}
const expect = (result, decision, pattern) => {
  assert.equal(result.decision, decision, result.reasons.join('\n'));
  if (pattern) assert.match(result.reasons.join('\n'), pattern);
};
const repeat = (value, n = 4) => Array(n).fill(value);
const latency = (value) => (i) => { measurement(i.candidate, 'example-latency').samples = repeat(value); };
const sizeAt = (value, budget) => (i) => {
  const m = measurement(i.candidate, 'example-size');
  m.samples = repeat(value);
  if (budget !== undefined) m.budget = budget;
};

// ---------- contract ----------

test('the contract must be supplied by the caller, there is no default', () => {
  assert.throws(() => validateScorecard(champion()), ValidationError);
  assert.throws(() => validateComparison(corrective()), ValidationError);
  assert.throws(() => evaluateScorecard(champion()), ValidationError);
  assert.throws(() => compare(corrective(), champion(), candidate()), ValidationError);
  // a hand-built object cannot claim a digest it was not loaded with
  const forged = { contract: exampleDoc(), sha256: POLICY.sha256 };
  assert.throws(() => evaluateScorecard(champion(), forged), ValidationError);
  assert.match(POLICY.sha256, /^[0-9a-f]{64}$/);
});

test('invalid contract configuration is refused', () => {
  const tests = (d) => def(d, 'example.all-tests');
  const defects = (d) => def(d, 'example.zero-defects');
  const edits = [
    (d) => { d.schemaVersion = 2; },
    (d) => { d.contractVersion = ''; },
    (d) => { delete d.synthetic; },
    (d) => { d.extra = 1; },
    (d) => { d.metrics = []; },
    (d) => { def(d, 'example.gate.a').kind = 'average'; },
    (d) => { def(d, 'example.gate.a').target = 1; },
    (d) => { delete def(d, 'example.gate.a').critical; },
    (d) => { def(d, 'example.gate.a').hardGate = 'yes'; },
    (d) => { d.metrics = d.metrics.filter((m) => m.kind !== 'tests'); },
    (d) => { d.metrics.push({ ...defects(d), id: 'example.second-defects' }); },
    (d) => { tests(d).hardGate = false; },
    (d) => { tests(d).critical = false; },
    (d) => { defects(d).naAllowed = true; },
    (d) => { delete d.defects; },
    (d) => { d.defects.blocking = []; },
    (d) => { d.defects.blocking = ['S9']; },
    (d) => { d.defects.blocking = ['S2']; }, // the highest severity must always block
    (d) => { d.defects.severities = ['S1', 'S1']; },
    (d) => { delete d.optimization; },
    (d) => { d.optimization.minRelativeImprovement = 0; },
    (d) => { d.optimization.minRelativeImprovement = 1.5; },
    (d) => { d.optimization.minAbsoluteGain = 0; },
    (d) => { d.optimization.maxNonTargetRegression = -0.1; },
    (d) => { d.optimization.minRepeats = 0; },
    (d) => { d.optimization.guardedKinds = ['speed']; },
    (d) => { delete d.optimization.budgetRequiredKinds; },
    (d) => { def(d, 'example.median').minSamples = 0; },
    (d) => { def(d, 'example.median').target = '700'; },
    (d) => { def(d, 'example.median').op = 'eq'; },
    (d) => { def(d, 'example.median').stat = 'mean'; },
    (d) => { def(d, 'example.median').percentile = 50; },
    (d) => { delete def(d, 'example.percentile').percentile; },
    (d) => { def(d, 'example.percentile').percentile = 101; },
    (d) => { def(d, 'example.ratio.floor').minDenominator = 0; },
    (d) => { def(d, 'example.units.required').requiredUnits = ['a', 'a']; },
    (d) => { delete def(d, 'example.search').seo; },
    (d) => { delete def(d, 'example.search').seo.minCtr; },
    (d) => { def(d, 'example.search').seo.windowDays = 0; },
    (d) => { def(d, 'example.flow').cycle.minReduction = 2; },
    (d) => { delete def(d, 'example.flow').cycle.minCards; },
  ];
  for (const edit of edits) assert.throws(() => policyFrom(edit), ValidationError, edit.toString());
  for (const raw of ['', '[]', 'null', '{"secret-marker":']) {
    assert.throws(() => parseContract(raw), (e) => e instanceof ValidationError && !/secret-marker/.test(e.message));
  }
});

test('duplicate metric ids in the contract are refused', () => {
  assert.throws(() => policyFrom((d) => { d.metrics.push({ ...def(d, 'example.gate.a') }); }), /duplicate/);
});

test('version and digest are both pinned on every input', () => {
  const inputs = [
    [champion, (doc, policy) => evaluateScorecard(doc, policy)],
    [candidate, (doc, policy) => validateScorecard(doc, policy)],
    [corrective, (doc, policy) => validateComparison(doc, policy)],
  ];
  const sameVersionOtherBytes = policyFrom((d) => { def(d, 'example.median').target = 701; });
  for (const [make, use] of inputs) {
    use(make(), POLICY);
    assert.throws(() => use({ ...make(), contractVersion: 'example-8' }, POLICY), /contractVersion/);
    assert.throws(() => use({ ...make(), contractSha256: 'f'.repeat(64) }, POLICY), /contractSha256/);
    assert.throws(() => use(make(), sameVersionOtherBytes), /contractSha256/);
    const unpinned = make();
    delete unpinned.contractSha256;
    assert.throws(() => use(unpinned, POLICY), ValidationError);
  }
  for (const key of ['champion', 'candidate', 'comparison']) {
    assert.throws(() => run((i) => { i[key].contractSha256 = 'f'.repeat(64); }), /contractSha256/, key);
    assert.throws(() => run((i) => { i[key].contractVersion = 'example-8'; }), /contractVersion/, key);
  }
  assert.equal(run().contractSha256, POLICY.sha256);
  assert.equal(evaluateScorecard(champion(), POLICY).contractSha256, POLICY.sha256);
});

test('synthetic and real inputs never mix with a contract of the other sort', () => {
  const real = policyFrom((d) => { d.synthetic = false; });
  assert.throws(() => run(undefined, corrective, real), /synthetic/);
  for (const key of ['champion', 'candidate', 'comparison']) {
    assert.throws(() => run((i) => { i[key].synthetic = false; }), /synthetic/, key);
  }
});

// ---------- scorecards ----------

test('eligible result is for review only, never a release approval', () => {
  const result = run();
  expect(result, 'accepted');
  assert.equal(result.eligibility, 'eligible-for-review');
  assert.equal(result.releaseApproval, false);
  assert.equal(result.promotion, 'none');
  assert.ok(result.externalGates.some((g) => g.gate === 'evidence-verification'));
  assert.ok(result.externalGates.every((g) => g.status === 'pending-external'));
  for (const k of ['hypothesis', 'reasons', 'provenance', 'nextStep']) assert.ok(result[k], k);
  for (const field of ['releaseApproval', 'promotion', 'approved']) {
    assert.throws(() => run((i) => { i.candidate[field] = true; }), /unknown field/);
  }
});

test('malformed types and non-finite numbers are rejected', () => {
  for (const bad of ['10', null, Infinity, NaN, -1, 1.5, true]) {
    const c = champion();
    metric(c, 'example.gate.c').numerator = bad;
    assert.throws(() => validateScorecard(c, POLICY), ValidationError, String(bad));
  }
  for (const bad of [null, [], 'x', 1]) assert.throws(() => validateScorecard(bad, POLICY), ValidationError);
  const c = champion();
  measurement(c, 'example-latency').samples = [1, '2', 3];
  assert.throws(() => validateScorecard(c, POLICY), ValidationError);
});

test('zero denominator, numerator above denominator, unknown and missing fields are rejected', () => {
  const edits = [
    (c) => { metric(c, 'example.gate.c').denominator = 0; },
    (c) => { metric(c, 'example.gate.c').numerator = 4; },
    (c) => { metric(c, 'example.gate.c').numrator = 3; },
    (c) => { delete metric(c, 'example.gate.c').evidenceId; },
    (c) => { delete metric(c, 'example.gate.c').sampleScope; },
    (c) => { delete c.provenance.corpusSha256; },
    (c) => { delete c.provenance.owner; },
    (c) => { delete c.provenance.device.profile; },
    (c) => { c.provenance.candidateCommit = 'abc123'; },
    (c) => { c.provenance.date = '2030-02-30'; },
    (c) => { metric(c, 'example.gate.c').evidenceId = 'https://example.invalid/x'; },
    (c) => { c.metrics.push(ratio('example.no-such-metric', 1, 1)); },
    (c) => { c.schemaVersion = 2; },
  ];
  for (const edit of edits) {
    const c = champion();
    edit(c);
    assert.throws(() => validateScorecard(c, POLICY), ValidationError, edit.toString());
  }
});

test('duplicate identifiers are rejected', () => {
  const edits = [
    (c) => { c.metrics.push({ ...c.metrics[0], evidenceId: 'SYNTHETIC-other' }); },
    (c) => { c.metrics[1].evidenceId = c.metrics[0].evidenceId; },
    (c) => { c.tests.push({ ...c.tests[0], evidenceId: 'SYNTHETIC-other' }); },
    (c) => { c.measurements.push({ ...c.measurements[0], evidenceId: 'SYNTHETIC-other' }); },
  ];
  for (const edit of edits) {
    const c = champion();
    edit(c);
    assert.throws(() => validateScorecard(c, POLICY), /duplicate/, edit.toString());
  }
  const cmp = corrective();
  cmp.corrective.cases.push({ ...cmp.corrective.cases[0] });
  assert.throws(() => validateComparison(cmp, POLICY), /duplicate/);
});

test('report shows unknown metrics gray without averaging or release readiness', () => {
  const report = evaluateScorecard(champion(), POLICY);
  assert.equal(report.metrics.length, POLICY.contract.metrics.length);
  assert.equal(row(report, 'example.units.required').status, 'gray');
  assert.equal(row(report, 'example.study').status, 'gray');
  assert.equal(row(report, 'example.gate.c').status, 'green');
  assert.equal(report.releaseReadiness, 'not-assessed');
  assert.equal(report.score, undefined);
  assert.equal(report.average, undefined);
});

test('not-applicable needs a reason and is refused where the contract forbids it', () => {
  const na = (metricId, reason) => ({ metricId, notApplicable: reason });
  assert.equal(status(na('example.units.required', 'synthetic reason')), 'na');
  assert.throws(() => status(na('example.units.required', '')), ValidationError);
  assert.throws(() => status(na('example.gate.c', 'synthetic reason')), ValidationError);
});

test('sample floors and median, minimum and maximum targets come from the contract', () => {
  assert.equal(status(ratio('example.ratio.floor', 12, 12)), 'green');
  assert.equal(status(ratio('example.ratio.floor', 11, 11)), 'gray');
  assert.equal(status(ratio('example.ratio.floor', 11, 12)), 'red');
  assert.equal(status(samples('example.median', [650, 700, 9000, 1, 800])), 'green');
  assert.equal(status(samples('example.median', repeat(701, 5))), 'red');
  assert.equal(status(samples('example.median', repeat(1, 4))), 'gray');
  assert.equal(status(samples('example.worst-high', [1, 13])), 'green');
  assert.equal(status(samples('example.worst-high', [1, 14])), 'red');
  assert.equal(status(samples('example.worst-low', [17, 90])), 'green');
  assert.equal(status(samples('example.worst-low', [16, 90])), 'red');
});

test('percentile uses nearest rank with the configured sample floor', () => {
  assert.equal(status(samples('example.percentile', [...repeat(100, 8), 900, 900])), 'green');
  assert.equal(status(samples('example.percentile', [...repeat(100, 7), 900, 900, 900])), 'red');
  assert.equal(status(samples('example.percentile', repeat(100, 9))), 'gray');
});

test('required units: missing is gray, failing is red, per-item checks must be complete', () => {
  const units = (metricId, list) => ({
    metricId, evidenceId: 'SYNTHETIC-u', sampleScope: 'synthetic',
    units: list.map(([id, numerator, denominator, extra]) => ({ id, numerator, denominator, ...extra })),
  });
  const all = ['alpha', 'beta', 'gamma'].map((id) => [id, 1, 1]);
  assert.equal(status(units('example.units.required', all)), 'green');
  assert.equal(status(units('example.units.required', all.slice(1))), 'gray');
  assert.equal(status(units('example.units.required', [['alpha', 0, 1], ...all.slice(1)])), 'red');
  assert.equal(status(units('example.units.per-item', [['one', 3, 3]])), 'green');
  assert.equal(status(units('example.units.per-item', [['one', 2, 3]])), 'red');
  assert.equal(status(units('example.units.per-item', [['one', 2, 2]])), 'gray');
  assert.equal(status(units('example.units.per-item', [['one', 2, 2, { notApplicable: 'synthetic reason' }]])), 'green');
  assert.throws(() => status(units('example.units.per-item', [['one', 4, 4]])), ValidationError);
});

test('search outcome follows the configured thresholds and window', () => {
  const window = (startDate, impressions, clicks, extra) =>
    ({ startDate, days: 14, country: 'XXX', searchType: 'example', complete: true, impressions, clicks, ...extra });
  const seo = (baseline, current) =>
    ({ metricId: 'example.search', evidenceId: 'SYNTHETIC-s', sampleScope: 'synthetic', seo: { baseline, current } });
  const base = window('2030-01-01', 400, 40);
  const next = (impressions, clicks, extra) => window('2030-01-15', impressions, clicks, extra);
  assert.equal(status(seo(base, next(640, 58))), 'green');
  assert.equal(status(seo(base, next(639, 58))), 'red');
  assert.equal(status(seo(base, next(640, 57))), 'red');
  assert.equal(status(seo(base, next(1000, 60))), 'red'); // click-through below the floor
  assert.equal(status(seo(base, window('2030-02-01', 640, 58))), 'gray');
  assert.equal(status(seo(window('2030-01-01', 399, 40), next(900, 90))), 'gray');
  for (const extra of [{ days: 13 }, { country: 'YYY' }, { searchType: 'other' }, { complete: false }]) {
    assert.equal(status(seo(base, next(640, 58, extra))), 'gray', JSON.stringify(extra));
  }
});

test('cycle outcome follows the configured window, card floor and reduction', () => {
  const window = (startDate, hours, n = 7, weeks = 3) => ({
    startDate, weeks,
    cards: Array.from({ length: n }, (_, i) => ({ id: `SYNTHETIC-${startDate}-${i}`, elapsedHours: hours + 2, externalWaitingHours: 2 })),
  });
  const cycle = (baseline, current) =>
    ({ metricId: 'example.flow', evidenceId: 'SYNTHETIC-c', sampleScope: 'synthetic', cycle: { baseline, current } });
  const before = () => window('2030-01-01', 20);
  assert.equal(status(cycle(before(), window('2030-01-22', 13))), 'green');
  assert.equal(status(cycle(before(), window('2030-01-22', 14))), 'red');
  assert.equal(status(cycle(before(), window('2030-01-22', 1, 6))), 'gray');
  assert.equal(status(cycle(before(), window('2030-01-22', 1, 7, 2))), 'gray');
  assert.equal(status(cycle(before(), window('2030-01-21', 1))), 'gray');
  const unseparated = window('2030-01-22', 1);
  delete unseparated.cards[0].externalWaitingHours;
  assert.equal(status(cycle(before(), unseparated)), 'gray');
});

test('historical observation is explicit and not reused without proof of unchanged artifact', () => {
  const base = load('baseline-historical');
  let report = evaluateScorecard(base, POLICY);
  assert.equal(row(report, 'example.gate.c').status, 'gray');
  assert.equal(row(report, 'example.gate.c').observedStatus, 'green');
  assert.equal(row(report, 'example.gate.c').observedCommit, base.provenance.observedCommit);
  const hash = base.provenance.artifactSha256;
  base.unchangedProofs = [{
    evidenceId: 'SYNTHETIC-proof', fromCommit: base.provenance.observedCommit, toCommit: base.provenance.candidateCommit,
    observedArtifactSha256: hash, candidateArtifactSha256: hash,
  }];
  report = evaluateScorecard(base, POLICY);
  assert.equal(row(report, 'example.gate.c').status, 'green');
  base.unchangedProofs[0].observedArtifactSha256 = '9'.repeat(64);
  assert.equal(row(evaluateScorecard(base, POLICY), 'example.gate.c').status, 'gray');
  expect(run((i) => { i.champion = load('baseline-historical'); }), 'insufficient', /synthetic-case-1/);
});

// ---------- comparison ----------

test('missing mandatory evidence is insufficient', () => {
  expect(run((i) => drop(i.candidate, 'example.gate.c')), 'insufficient', /example\.gate\.c/);
  expect(run((i) => drop(i.candidate, 'example.ratio.critical-a')), 'insufficient', /example\.ratio\.critical-a/);
  expect(run((i) => { delete i.candidate.defects; }), 'insufficient', /example\.zero-defects/);
  expect(run((i) => { delete i.candidate.tests; }), 'insufficient', /example\.all-tests/);
});

test('untested, omitted, flaky and failing tests block', () => {
  const set = (id, result) => (i) => { caseOf(i.candidate, id).result = result; };
  expect(run(set('synthetic-smoke', 'untested')), 'insufficient', /untested/);
  expect(run((i) => { i.candidate.tests.shift(); }), 'insufficient', /synthetic-smoke/);
  expect(run(set('synthetic-smoke', 'flake')), 'rejected', /flak/);
  expect(run(set('synthetic-smoke', 'fail')), 'rejected', /synthetic-smoke/);
});

test('the predeclared test inventory is independent of both scorecards', () => {
  const remove = (c) => { c.tests = c.tests.filter((t) => t.id !== 'synthetic-smoke'); };
  expect(run((i) => { remove(i.champion); remove(i.candidate); }), 'insufficient', /inventory.*synthetic-smoke/);
  expect(run((i) => remove(i.champion)), 'insufficient', /inventory.*synthetic-smoke/);
  expect(run((i) => { i.comparison.testInventory.mandatoryIds.push('synthetic-never-run'); }), 'insufficient', /synthetic-never-run/);
  const demote = (result) => (i) => {
    for (const c of [i.champion, i.candidate]) Object.assign(caseOf(c, 'synthetic-smoke'), { mandatory: false, critical: false });
    caseOf(i.candidate, 'synthetic-smoke').result = result;
  };
  expect(run(demote('pass')), 'insufficient', /mandatory/);
  expect(run(demote('untested')), 'insufficient', /inventory/);
  expect(run(demote('fail')), 'rejected', /synthetic-smoke/);
  expect(run(demote('flake')), 'rejected', /synthetic-smoke/);
  expect(run((i) => { i.comparison.testInventory.declaredBy = 'synthetic-owner'; }), 'insufficient', /independent/);
  expect(run((i) => { i.comparison.testInventory.declaredDate = '2030-01-04'; }), 'insufficient', /predeclared/);
  for (const edit of [
    (c) => { delete c.testInventory; },
    (c) => { c.testInventory.mandatoryIds = []; },
    (c) => { c.testInventory.mandatoryIds.push('synthetic-smoke'); },
  ]) {
    const cmp = corrective();
    edit(cmp);
    assert.throws(() => validateComparison(cmp, POLICY), ValidationError, edit.toString());
  }
});

test('open blocking defects are rejected; resolved and non-blocking are not', () => {
  const defect = (severity, state) => (i) => {
    i.candidate.defects.items = [{ id: 'SYNTHETIC-d1', severity, status: state, evidenceId: 'SYNTHETIC-d1-e' }];
  };
  expect(run(defect('S1', 'open')), 'rejected', /SYNTHETIC-d1/);
  expect(run(defect('S1', 'resolved')), 'accepted');
  expect(run(defect('S2', 'open')), 'accepted');
  const stricter = policyFrom((d) => { d.defects.blocking = ['S1', 'S2']; });
  expect(run(defect('S2', 'open'), corrective, stricter), 'rejected', /SYNTHETIC-d1/);
  assert.throws(() => run(defect('S9', 'open')), ValidationError);
});

test('critical failure and lost critical evidence outside scope block', () => {
  expect(run((i) => { i.candidate.metrics.push(ratio('example.ratio.critical-b', 9, 10)); }), 'rejected', /critical-b/);
  expect(run((i) => { i.champion.metrics.push(ratio('example.ratio.critical-b', 10, 10)); }), 'insufficient', /critical-b/);
});

test('a champion mandatory or critical test cannot be demoted in the candidate', () => {
  // Deliberately outside the declared inventory, so only the champion's designation protects it.
  const demote = (flags, result) => (i) => {
    const entry = { id: 'synthetic-extra', mandatory: false, critical: false, ...flags, evidenceId: 'SYNTHETIC-extra' };
    i.champion.tests.push({ ...entry, result: 'pass' });
    i.candidate.tests.push({ ...entry, mandatory: false, critical: false, result });
  };
  for (const flags of [{ mandatory: true }, { critical: true }]) {
    expect(run(demote(flags, 'pass')), 'insufficient', /synthetic-extra.*demoted/);
    expect(run(demote(flags, 'untested')), 'insufficient', /synthetic-extra.*untested/);
    expect(run(demote(flags, 'fail')), 'rejected', /synthetic-extra.*fail/);
    expect(run(demote(flags, 'flake')), 'rejected', /synthetic-extra.*flake/);
  }
});

test('formerly evidenced critical metrics cannot become not-applicable', () => {
  const allowed = policyFrom((d) => { def(d, 'example.ratio.critical-b').naAllowed = true; });
  const na = (i) => { i.candidate.metrics.push({ metricId: 'example.ratio.critical-b', notApplicable: 'synthetic reason' }); };
  const had = (numerator, extra) => (i) => {
    i.champion.metrics.push({ ...ratio('example.ratio.critical-b', numerator, 10), ...extra });
    na(i);
  };
  const lost = /critical-b.*not-applicable/;
  expect(run(had(10), corrective, allowed), 'insufficient', lost);
  expect(run(had(9), corrective, allowed), 'insufficient', lost);
  expect(run(had(10, { observedCommit: 'f'.repeat(40) }), corrective, allowed), 'insufficient', lost);
  expect(run((i) => { had(10)(i); i.candidate.provenance.observedCommit = 'f'.repeat(40); }, corrective, allowed), 'insufficient', lost);
  // Allowed by the contract with no earlier evidence: accepted, but visible and still pending independent review.
  const result = run(na, corrective, allowed);
  expect(result, 'accepted');
  assert.match(result.limitations.join('\n'), /example\.ratio\.critical-b=na/);
  assert.ok(result.externalGates.some((g) => g.gate === 'independent-review' && g.status === 'pending-external'));
});

test('provenance mismatch is insufficient', () => {
  const edits = [
    (i) => { i.candidate.provenance.sourceCommit = 'f'.repeat(40); },
    (i) => { i.candidate.provenance.corpusSha256 = 'f'.repeat(64); },
    (i) => { i.candidate.provenance.device.profile = 'other'; },
    (i) => { i.candidate.provenance.settings = 'other'; },
    (i) => { i.comparison.candidateCommit = 'f'.repeat(40); },
    (i) => { i.comparison.championCommit = 'f'.repeat(40); },
  ];
  for (const edit of edits) expect(run(edit), 'insufficient', /provenance|comparable/);
});

test('corrective case must fail champion, pass candidate and be independently reviewed', () => {
  expect(run((i) => { i.candidate.tests[1].result = 'fail'; }), 'rejected', /synthetic-case-1/);
  expect(run((i) => { i.champion.tests[1].result = 'pass'; }), 'rejected', /did not fail/);
  expect(run((i) => { i.champion.tests.pop(); }), 'insufficient', /synthetic-case-1/);
  expect(run((i) => { i.comparison.corrective.cases[0].reviewedBy = 'synthetic-author'; }), 'insufficient', /independent/);
  expect(run((i) => { i.comparison.corrective.cases[0].valid = false; }), 'insufficient', /valid/);
  expect(run(latency(5000)), 'accepted'); // no efficiency threshold in this lane
});

test('complete scope does not let unknown metrics pass', () => {
  expect(run((i) => { i.comparison.scope = { type: 'complete' }; }), 'insufficient', /example\.units\.required/);
  const scoped = run();
  assert.equal(scoped.scope.type, 'targeted');
  assert.match(scoped.limitations.join('\n'), /not release readiness/);
});

test('optimization: the configured minimum gain is enough, less keeps the champion', () => {
  expect(run(latency(700), optimization), 'accepted');
  expect(run(latency(700.1), optimization), 'rejected', /champion is kept/);
  expect(run(latency(1000), optimization), 'rejected', /champion is kept/);
});

test('optimization: below the repeat floor and zero baseline are insufficient', () => {
  expect(run((i) => { measurement(i.candidate, 'example-latency').samples = [1, 1, 1]; }, optimization), 'insufficient', /at least 4/);
  expect(run((i) => { measurement(i.champion, 'example-latency').samples = repeat(0); }, optimization), 'insufficient', /baseline/);
});

test('optimization: threshold below the floor or declared after measurement is refused', () => {
  const c = optimization();
  c.optimization.minRelativeImprovement = 0.29;
  assert.throws(() => validateComparison(c, POLICY), ValidationError);
  expect(run((i) => { i.comparison.optimization.declaredDate = '2030-01-04'; }, optimization), 'insufficient', /predeclared/);
});

test('optimization: non-target regression boundary and budget', () => {
  expect(run(sizeAt(1120), optimization), 'accepted');
  expect(run(sizeAt(1121), optimization), 'rejected', /manual/);
  expect(run(sizeAt(1100, 1080), optimization), 'insufficient', /budget/); // budget differs from champion
  const tight = (budget) => (i) => {
    sizeAt(1100)(i);
    for (const c of [i.champion, i.candidate]) measurement(c, 'example-size').budget = budget;
  };
  expect(run(tight(1080), optimization), 'rejected', /budget/);
  expect(run(tight(undefined), optimization), 'insufficient', /budget/);
  expect(run((i) => { i.candidate.measurements.pop(); }, optimization), 'insufficient', /example-size/);
  // a guarded measurement cannot be hidden by leaving it off the declared list
  expect(run((i) => { i.comparison.optimization.nonTargetIds = []; sizeAt(2000)(i); }, optimization), 'rejected', /example-size/);
});

const quality = (before, after, total = 100, declared = 7) => (i) => {
  const q = (numerator, tag, denominator) =>
    ({ id: 'quality-1', kind: 'quality', numerator, denominator, evidenceId: `SYNTHETIC-q-${tag}`, sampleScope: 'synthetic' });
  i.champion.measurements.push(q(before, 'a', 100));
  i.candidate.measurements.push(q(after, 'b', total));
  i.comparison.optimization = {
    declaredDate: '2030-01-02', declaredBy: 'synthetic-owner', targetId: 'quality-1',
    minAbsoluteGain: declared, expectedDenominator: 100, nonTargetIds: ['example-latency', 'example-size'],
  };
};

test('optimization: absolute quality gain needs predeclared threshold and complete counts', () => {
  expect(run(quality(80, 87), optimization), 'accepted');
  expect(run(quality(80, 86), optimization), 'rejected', /champion is kept/);
  expect(run(quality(80, 87, 90), optimization), 'insufficient', /counts/);
  assert.throws(() => run(quality(80, 87, 100, 6), optimization), ValidationError);
});

test('optimization limits follow whatever the contract says', () => {
  const variant = (key, value) => policyFrom((d) => { d.optimization[key] = value; });
  const floor = variant('minRelativeImprovement', 0.5);
  assert.throws(() => run(undefined, optimization, floor), ValidationError);
  const atFloor = (i) => { i.comparison.optimization.minRelativeImprovement = 0.5; };
  expect(run(atFloor, optimization, floor), 'rejected', /champion is kept/);
  expect(run((i) => { atFloor(i); latency(500)(i); }, optimization, floor), 'accepted');

  expect(run(sizeAt(1001), optimization, variant('maxNonTargetRegression', 0)), 'rejected', /manual/);
  expect(run(sizeAt(1140), optimization, variant('maxNonTargetRegression', 0.2)), 'accepted');
  expect(run(undefined, optimization, variant('minRepeats', 6)), 'insufficient', /at least 6/);
  expect(run(quality(80, 82, 100, 2), optimization, variant('minAbsoluteGain', 2)), 'accepted');

  const unguarded = variant('guardedKinds', ['latency']);
  expect(run((i) => { i.comparison.optimization.nonTargetIds = []; sizeAt(2000)(i); }, optimization, unguarded), 'insufficient', /no non-target/);
  const noBudgets = (i) => { for (const c of [i.champion, i.candidate]) delete measurement(c, 'example-size').budget; };
  expect(run(noBudgets, optimization, variant('budgetRequiredKinds', ['latency'])), 'accepted');
});

test('metric names and targets follow whatever the contract says', () => {
  const lower = policyFrom((d) => { def(d, 'example.median').target = 100; });
  assert.equal(status(samples('example.median', repeat(650, 5))), 'green');
  assert.equal(status(samples('example.median', repeat(650, 5)), lower), 'red');
  const floor = policyFrom((d) => { def(d, 'example.median').minSamples = 9; });
  assert.equal(status(samples('example.median', repeat(650, 5)), floor), 'gray');
  const renamed = policyFrom((d) => { def(d, 'example.median').id = 'example.other-name'; });
  assert.equal(status(samples('example.other-name', repeat(650, 5)), renamed), 'green');
  assert.throws(() => status(samples('example.median', repeat(650, 5)), renamed), ValidationError);
});

// ---------- output and CLI ----------

test('output is deterministic', () => {
  assert.equal(JSON.stringify(run()), JSON.stringify(run()));
  const report = () => JSON.stringify(evaluateScorecard(champion(), POLICY));
  assert.equal(report(), report());
});

test('CLI: explicit contract, exit codes, deterministic output, malformed and missing input', () => {
  const dir = mkdtempSync(join(tmpdir(), 'kpi-'));
  try {
    const file = (name) => join(fixtures, `synthetic-${name}.json`);
    const temp = (name, content) => {
      writeFileSync(join(dir, name), content);
      return join(dir, name);
    };
    const call = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
    const use = (command, ...paths) => call(command, '--contract', EXAMPLE, ...paths);
    const files = [file('comparison-corrective'), file('champion'), file('candidate')];
    assert.equal(use('compare', ...files).status, 0);
    assert.equal(use('compare', ...files).stdout, use('compare', ...files).stdout);
    assert.equal(JSON.parse(use('compare', ...files).stdout).decision, 'accepted');
    assert.equal(JSON.parse(use('contract').stdout).contractSha256, POLICY.sha256);
    assert.equal(use('validate', file('champion')).status, 0);
    assert.equal(use('validate', file('comparison-optimization')).status, 0);
    assert.equal(use('report', file('baseline-historical')).status, 0);
    assert.equal(use('compare', file('comparison-corrective'), file('baseline-historical'), file('candidate')).status, 3);
    const flaky = candidate();
    flaky.tests[0].result = 'flake';
    assert.equal(use('compare', files[0], files[1], temp('flaky.json', JSON.stringify(flaky))).status, 1);

    // no default contract, and a changed contract no longer matches the pinned inputs
    assert.equal(call('compare', ...files).status, 2);
    assert.equal(call('report', file('champion')).status, 2);
    const changed = temp('changed.json', `${readFileSync(EXAMPLE, 'utf8')}\n`);
    assert.equal(call('compare', '--contract', changed, ...files).status, 2);
    assert.equal(call('report', '--contract', join(dir, 'absent.json'), file('champion')).status, 2);

    const broken = temp('broken.json', '{"secret-marker": ');
    for (const result of [use('report', broken), call('contract', '--contract', broken)]) {
      assert.equal(result.status, 2);
      assert.doesNotMatch(result.stderr, /secret-marker/);
    }
    assert.equal(use('report', join(dir, 'absent.json')).status, 2);
    assert.equal(call('nonsense').status, 2);
    assert.equal(call().status, 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('tracked contract and fixtures are clearly synthetic', () => {
  const names = readdirSync(fixtures);
  for (const name of names) assert.match(name, /^synthetic-/);
  for (const path of [EXAMPLE, ...names.map((name) => join(fixtures, name))]) {
    const text = readFileSync(path, 'utf8');
    assert.equal(JSON.parse(text).synthetic, true);
    assert.doesNotMatch(text, /https?:|@/);
  }
  assert.ok(POLICY.contract.metrics.every((m) => m.id.startsWith('example.')));
});
