// Offline KPI tooling: contract loading, scorecard evaluation, champion/challenger comparison.
// Every target, floor, window, name and severity comes from a contract the caller supplies.
// Fixed here: no open blocking defect, every mandatory test passes, nothing is promoted automatically.
// No network, clock, telemetry or writes. It checks what evidence *claims*, not that it is true.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const LOWER_IS_BETTER = ['cost', 'latency', 'size'];
const DERIVED = new Set(['tests', 'defects']);
const EPSILON = 1e-12;
const DAY = 86400000;

export class ValidationError extends Error {}

// ---------- primitives ----------

const fail = (path, message) => { throw new ValidationError(`${path}: ${message}`); };

function object(value, path, required, optional = []) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) fail(path, 'must be an object');
  for (const key of Object.keys(value)) {
    if (!required.includes(key) && !optional.includes(key)) fail(path, `unknown field "${key}"`);
  }
  for (const key of required) if (value[key] === undefined) fail(path, `missing field "${key}"`);
  return value;
}

const check = (test, message) => (value, path) => {
  if (!test(value)) fail(path, message);
  return value;
};
const text = check((v) => typeof v === 'string' && v.trim().length > 0, 'must be a non-empty string');
// Opaque identifiers: no slashes or spaces, so URLs and file paths cannot be used as references.
const ident = check((v) => typeof v === 'string' && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/.test(v), 'must be an opaque identifier');
const commit = check((v) => typeof v === 'string' && /^[0-9a-f]{40}$/.test(v), 'must be a full 40-character commit SHA');
const sha256 = check((v) => typeof v === 'string' && /^[0-9a-f]{64}$/.test(v), 'must be a SHA256 hex digest');
const date = check(
  (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v),
  'must be a real YYYY-MM-DD date',
);
const count = check((v) => Number.isSafeInteger(v) && v >= 0, 'must be a non-negative integer');
const positive = check((v) => Number.isSafeInteger(v) && v > 0, 'must be a positive integer');
const amount = check((v) => typeof v === 'number' && Number.isFinite(v) && v >= 0, 'must be a finite non-negative number');
const share = check((v) => typeof v === 'number' && v > 0 && v <= 1, 'must be above 0 and at most 1');
const bool = check((v) => typeof v === 'boolean', 'must be a boolean');
const oneOf = (...allowed) => check((v) => allowed.includes(v), `must be one of ${allowed.join(', ')}`);

function list(value, path, item) {
  if (!Array.isArray(value)) fail(path, 'must be an array');
  value.forEach((entry, i) => item(entry, `${path}[${i}]`));
  return value;
}

function unique(seen, value, path) {
  if (seen.has(value)) fail(path, `duplicate identifier "${value}"`);
  seen.add(value);
}

function identSet(value, path, item = ident) {
  const seen = new Set();
  list(value, path, (entry, p) => unique(seen, item(entry, p), p));
  return seen;
}

// ---------- contract ----------

const LOADED = new WeakSet();

// Extra fields per metric kind: [required, optional].
const KINDS = {
  ratio: [[], ['minDenominator']],
  units: [[], ['unitDenominator', 'requiredUnits']],
  aggregate: [['stat', 'op', 'target', 'minSamples'], ['percentile']],
  seo: [['seo'], []],
  cycle: [['cycle'], []],
  study: [[], []],
  tests: [[], []],
  defects: [[], []],
};

function validateMetric(m, path) {
  if (m === null || typeof m !== 'object' || !Object.hasOwn(KINDS, m.kind)) fail(path, 'unknown metric kind');
  const [required, optional] = KINDS[m.kind];
  object(m, path, ['id', 'title', 'kind', 'critical', 'release', 'naAllowed', ...required], ['hardGate', ...optional]);
  ident(m.id, `${path}.id`);
  text(m.title, `${path}.title`);
  for (const key of ['critical', 'release', 'naAllowed']) bool(m[key], `${path}.${key}`);
  if (m.hardGate !== undefined) bool(m.hardGate, `${path}.hardGate`);

  if (m.minDenominator !== undefined) positive(m.minDenominator, `${path}.minDenominator`);
  if (m.unitDenominator !== undefined) positive(m.unitDenominator, `${path}.unitDenominator`);
  if (m.requiredUnits !== undefined && !identSet(m.requiredUnits, `${path}.requiredUnits`).size) {
    fail(`${path}.requiredUnits`, 'must not be empty');
  }
  if (m.kind === 'aggregate') {
    oneOf('median', 'percentile', 'max', 'min')(m.stat, `${path}.stat`);
    oneOf('lte', 'gte')(m.op, `${path}.op`);
    amount(m.target, `${path}.target`);
    positive(m.minSamples, `${path}.minSamples`);
    if ((m.stat === 'percentile') !== (m.percentile !== undefined)) {
      fail(`${path}.percentile`, 'is required for, and only for, the percentile statistic');
    }
    if (m.percentile !== undefined && (amount(m.percentile, `${path}.percentile`) === 0 || m.percentile > 100)) {
      fail(`${path}.percentile`, 'must be above 0 and at most 100');
    }
  }
  if (m.kind === 'seo') {
    const p = `${path}.seo`;
    const s = object(m.seo, p, ['windowDays', 'country', 'searchType', 'minBaselineImpressions', 'minImpressionGrowth', 'minClickGrowth', 'minCtr']);
    positive(s.windowDays, `${p}.windowDays`);
    text(s.country, `${p}.country`);
    text(s.searchType, `${p}.searchType`);
    positive(s.minBaselineImpressions, `${p}.minBaselineImpressions`);
    for (const key of ['minImpressionGrowth', 'minClickGrowth', 'minCtr']) amount(s[key], `${p}.${key}`);
  }
  if (m.kind === 'cycle') {
    const p = `${path}.cycle`;
    const c = object(m.cycle, p, ['weeks', 'minCards', 'minReduction']);
    positive(c.weeks, `${p}.weeks`);
    positive(c.minCards, `${p}.minCards`);
    share(c.minReduction, `${p}.minReduction`);
  }
}

function validateContract(doc) {
  object(doc, 'contract', ['schemaVersion', 'contractVersion', 'synthetic', 'optimization', 'defects', 'metrics'], ['notice']);
  if (doc.schemaVersion !== 1) fail('contract.schemaVersion', 'must be 1');
  ident(doc.contractVersion, 'contract.contractVersion');
  bool(doc.synthetic, 'contract.synthetic');

  const o = object(doc.optimization, 'contract.optimization',
    ['minRelativeImprovement', 'minAbsoluteGain', 'maxNonTargetRegression', 'minRepeats', 'guardedKinds', 'budgetRequiredKinds']);
  share(o.minRelativeImprovement, 'contract.optimization.minRelativeImprovement');
  positive(o.minAbsoluteGain, 'contract.optimization.minAbsoluteGain');
  amount(o.maxNonTargetRegression, 'contract.optimization.maxNonTargetRegression');
  positive(o.minRepeats, 'contract.optimization.minRepeats');
  for (const key of ['guardedKinds', 'budgetRequiredKinds']) {
    identSet(o[key], `contract.optimization.${key}`, oneOf(...LOWER_IS_BETTER));
  }

  const d = object(doc.defects, 'contract.defects', ['severities', 'blocking']);
  const severities = identSet(d.severities, 'contract.defects.severities');
  const blocking = identSet(d.blocking, 'contract.defects.blocking', oneOf(...severities));
  if (!blocking.has(d.severities[0])) fail('contract.defects.blocking', 'must include the highest severity (listed first)');

  const ids = new Set();
  list(doc.metrics, 'contract.metrics', (m, path) => {
    validateMetric(m, path);
    unique(ids, m.id, path);
  });
  for (const kind of DERIVED) {
    const found = doc.metrics.filter((m) => m.kind === kind);
    if (found.length !== 1) fail('contract.metrics', `needs exactly one ${kind} metric`);
    const [m] = found;
    if (!(m.critical && m.hardGate && m.release && !m.naAllowed)) {
      fail('contract.metrics', `the ${kind} metric must be critical, a hard gate, in release and never not-applicable`);
    }
  }
}

function freeze(value) {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
}

/** Validates contract content; the digest is over exactly the bytes given. */
export function parseContract(raw) {
  const bytes = Buffer.from(raw);
  let doc;
  try {
    doc = JSON.parse(bytes.toString('utf8').replace(/^\uFEFF/, ''));
  } catch {
    // The parser message quotes file content, which may be private.
    fail('contract', 'is not valid JSON');
  }
  validateContract(doc);
  const policy = Object.freeze({ contract: freeze(doc), sha256: createHash('sha256').update(bytes).digest('hex') });
  LOADED.add(policy);
  return policy;
}

export function loadContract(path) {
  let bytes;
  try {
    bytes = readFileSync(path);
  } catch {
    fail('contract', 'cannot read the file');
  }
  return parseContract(bytes);
}

function requirePolicy(policy) {
  if (!LOADED.has(policy)) fail('contract', 'supply one with loadContract or parseContract; there is no default');
}

const metricsOf = (policy) => new Map(policy.contract.metrics.map((m) => [m.id, m]));

// ---------- input validation ----------

function fraction(entry, path) {
  count(entry.numerator, `${path}.numerator`);
  positive(entry.denominator, `${path}.denominator`);
  if (entry.numerator > entry.denominator) fail(path, 'numerator exceeds denominator');
}

function header(doc, path, { contract, sha256: digest }) {
  if (doc.schemaVersion !== 1) fail(`${path}.schemaVersion`, 'must be 1');
  if (doc.contractVersion !== contract.contractVersion) fail(`${path}.contractVersion`, 'does not match the supplied contract');
  if (doc.contractSha256 !== digest) fail(`${path}.contractSha256`, 'does not match the supplied contract');
  if (doc.synthetic !== contract.synthetic) fail(`${path}.synthetic`, 'synthetic and real inputs and contracts cannot be mixed');
}

const PAYLOAD = {
  ratio: ['numerator', 'denominator'],
  units: ['units'],
  aggregate: ['samples'],
  seo: ['seo'],
  cycle: ['cycle'],
  study: ['study'],
};

function validatePayload(entry, def, path) {
  if (def.kind === 'ratio') fraction(entry, path);
  if (def.kind === 'aggregate') list(entry.samples, `${path}.samples`, amount);
  if (def.kind === 'units') {
    const seen = new Set();
    list(entry.units, `${path}.units`, (unit, p) => {
      object(unit, p, ['id', 'numerator', 'denominator'], ['notApplicable']);
      unique(seen, ident(unit.id, `${p}.id`), p);
      fraction(unit, p);
      if (unit.notApplicable !== undefined) text(unit.notApplicable, `${p}.notApplicable`);
      if (def.unitDenominator && unit.denominator > def.unitDenominator) fail(p, `denominator exceeds ${def.unitDenominator}`);
    });
  }
  if (def.kind === 'seo') {
    object(entry.seo, `${path}.seo`, ['baseline', 'current']);
    for (const key of ['baseline', 'current']) {
      const p = `${path}.seo.${key}`;
      const w = object(entry.seo[key], p, ['startDate', 'days', 'country', 'searchType', 'complete', 'impressions', 'clicks']);
      date(w.startDate, `${p}.startDate`);
      positive(w.days, `${p}.days`);
      text(w.country, `${p}.country`);
      text(w.searchType, `${p}.searchType`);
      bool(w.complete, `${p}.complete`);
      count(w.impressions, `${p}.impressions`);
      count(w.clicks, `${p}.clicks`);
      if (w.clicks > w.impressions) fail(p, 'clicks exceed impressions');
    }
  }
  if (def.kind === 'cycle') {
    object(entry.cycle, `${path}.cycle`, ['baseline', 'current']);
    const seen = new Set();
    for (const key of ['baseline', 'current']) {
      const p = `${path}.cycle.${key}`;
      const w = object(entry.cycle[key], p, ['startDate', 'weeks', 'cards']);
      date(w.startDate, `${p}.startDate`);
      positive(w.weeks, `${p}.weeks`);
      list(w.cards, `${p}.cards`, (card, cp) => {
        object(card, cp, ['id', 'elapsedHours'], ['externalWaitingHours']);
        unique(seen, ident(card.id, `${cp}.id`), cp);
        amount(card.elapsedHours, `${cp}.elapsedHours`);
        if (card.externalWaitingHours !== undefined) {
          amount(card.externalWaitingHours, `${cp}.externalWaitingHours`);
          if (card.externalWaitingHours > card.elapsedHours) fail(cp, 'external waiting exceeds elapsed time');
        }
      });
    }
  }
  if (def.kind === 'study') {
    object(entry.study, `${path}.study`, ['approvedStudyId', 'result']);
    ident(entry.study.approvedStudyId, `${path}.study.approvedStudyId`);
    oneOf('supported', 'not-supported')(entry.study.result, `${path}.study.result`);
  }
}

export function validateScorecard(card, policy) {
  requirePolicy(policy);
  const definitions = metricsOf(policy);
  object(card, 'scorecard',
    ['schemaVersion', 'contractVersion', 'contractSha256', 'synthetic', 'scorecardId', 'role', 'provenance', 'metrics'],
    ['tests', 'defects', 'measurements', 'unchangedProofs']);
  header(card, 'scorecard', policy);
  ident(card.scorecardId, 'scorecard.scorecardId');
  oneOf('champion', 'challenger', 'baseline')(card.role, 'scorecard.role');

  const pv = object(card.provenance, 'provenance',
    ['sourceCommit', 'candidateCommit', 'observedCommit', 'artifactSha256', 'corpusSha256', 'date', 'version', 'owner', 'device', 'settings']);
  for (const key of ['sourceCommit', 'candidateCommit', 'observedCommit']) commit(pv[key], `provenance.${key}`);
  for (const key of ['artifactSha256', 'corpusSha256']) sha256(pv[key], `provenance.${key}`);
  date(pv.date, 'provenance.date');
  for (const key of ['version', 'owner', 'settings']) text(pv[key], `provenance.${key}`);
  object(pv.device, 'provenance.device', ['name', 'profile']);
  text(pv.device.name, 'provenance.device.name');
  text(pv.device.profile, 'provenance.device.profile');

  const evidence = new Set();
  const useEvidence = (id, path) => unique(evidence, ident(id, `${path}.evidenceId`), path);

  const metricIds = new Set();
  list(card.metrics, 'metrics', (entry, path) => {
    if (entry === null || typeof entry !== 'object') fail(path, 'must be an object');
    const def = definitions.get(entry.metricId);
    if (!def) fail(path, 'unknown metricId');
    if (DERIVED.has(def.kind)) fail(path, `${def.id} is derived from the ${def.kind} section`);
    unique(metricIds, def.id, path);
    if (entry.notApplicable !== undefined) {
      object(entry, path, ['metricId', 'notApplicable']);
      if (!def.naAllowed) fail(path, `${def.id} cannot be not-applicable`);
      text(entry.notApplicable, `${path}.notApplicable`);
      return;
    }
    object(entry, path, ['metricId', 'evidenceId', 'sampleScope', ...PAYLOAD[def.kind]], ['limitations', 'observedCommit']);
    useEvidence(entry.evidenceId, path);
    text(entry.sampleScope, `${path}.sampleScope`);
    if (entry.limitations !== undefined) text(entry.limitations, `${path}.limitations`);
    if (entry.observedCommit !== undefined) commit(entry.observedCommit, `${path}.observedCommit`);
    validatePayload(entry, def, path);
  });

  if (card.tests !== undefined) {
    const ids = new Set();
    list(card.tests, 'tests', (t, path) => {
      object(t, path, ['id', 'mandatory', 'critical', 'result', 'evidenceId']);
      unique(ids, ident(t.id, `${path}.id`), path);
      bool(t.mandatory, `${path}.mandatory`);
      bool(t.critical, `${path}.critical`);
      oneOf('pass', 'fail', 'flake', 'untested')(t.result, `${path}.result`);
      useEvidence(t.evidenceId, path);
    });
  }

  if (card.defects !== undefined) {
    object(card.defects, 'defects', ['evidenceId', 'items']);
    useEvidence(card.defects.evidenceId, 'defects');
    const ids = new Set();
    list(card.defects.items, 'defects.items', (d, path) => {
      object(d, path, ['id', 'severity', 'status', 'evidenceId']);
      unique(ids, ident(d.id, `${path}.id`), path);
      oneOf(...policy.contract.defects.severities)(d.severity, `${path}.severity`);
      oneOf('open', 'resolved')(d.status, `${path}.status`);
      useEvidence(d.evidenceId, path);
    });
  }

  if (card.measurements !== undefined) {
    const ids = new Set();
    list(card.measurements, 'measurements', (m, path) => {
      if (m === null || typeof m !== 'object') fail(path, 'must be an object');
      const quality = m.kind === 'quality';
      object(m, path, ['id', 'kind', 'evidenceId', 'sampleScope', ...(quality ? ['numerator', 'denominator'] : ['samples'])],
        ['limitations', ...(quality ? [] : ['budget'])]);
      unique(ids, ident(m.id, `${path}.id`), path);
      oneOf('quality', ...LOWER_IS_BETTER)(m.kind, `${path}.kind`);
      useEvidence(m.evidenceId, path);
      text(m.sampleScope, `${path}.sampleScope`);
      if (m.limitations !== undefined) text(m.limitations, `${path}.limitations`);
      if (quality) fraction(m, path);
      else list(m.samples, `${path}.samples`, amount);
      if (m.budget !== undefined) amount(m.budget, `${path}.budget`);
    });
  }

  if (card.unchangedProofs !== undefined) {
    list(card.unchangedProofs, 'unchangedProofs', (proof, path) => {
      object(proof, path, ['evidenceId', 'fromCommit', 'toCommit', 'observedArtifactSha256', 'candidateArtifactSha256']);
      useEvidence(proof.evidenceId, path);
      commit(proof.fromCommit, `${path}.fromCommit`);
      commit(proof.toCommit, `${path}.toCommit`);
      sha256(proof.observedArtifactSha256, `${path}.observedArtifactSha256`);
      sha256(proof.candidateArtifactSha256, `${path}.candidateArtifactSha256`);
    });
  }
  return card;
}

export function validateComparison(cmp, policy) {
  requirePolicy(policy);
  const definitions = metricsOf(policy);
  const floors = policy.contract.optimization;
  if (cmp === null || typeof cmp !== 'object') fail('comparison', 'must be an object');
  const lane = oneOf('corrective', 'optimization')(cmp.lane, 'comparison.lane');
  object(cmp, 'comparison',
    ['schemaVersion', 'contractVersion', 'contractSha256', 'synthetic', 'comparisonId', 'hypothesis', 'lane',
      'championCommit', 'candidateCommit', 'corpusSha256', 'scope', 'testInventory', lane]);
  header(cmp, 'comparison', policy);
  ident(cmp.comparisonId, 'comparison.comparisonId');
  text(cmp.hypothesis, 'comparison.hypothesis');
  commit(cmp.championCommit, 'comparison.championCommit');
  commit(cmp.candidateCommit, 'comparison.candidateCommit');
  sha256(cmp.corpusSha256, 'comparison.corpusSha256');

  object(cmp.scope, 'scope', ['type'], ['metricIds']);
  if (oneOf('targeted', 'complete')(cmp.scope.type, 'scope.type') === 'targeted') {
    if (!identSet(cmp.scope.metricIds, 'scope.metricIds', oneOf(...definitions.keys())).size) {
      fail('scope.metricIds', 'targeted scope needs at least one metric');
    }
  } else if (cmp.scope.metricIds !== undefined) {
    fail('scope.metricIds', 'complete scope takes its metrics from the contract');
  }

  const expected = object(cmp.testInventory, 'testInventory', ['declaredDate', 'declaredBy', 'mandatoryIds']);
  date(expected.declaredDate, 'testInventory.declaredDate');
  text(expected.declaredBy, 'testInventory.declaredBy');
  if (!identSet(expected.mandatoryIds, 'testInventory.mandatoryIds').size) fail('testInventory.mandatoryIds', 'must not be empty');

  if (lane === 'corrective') {
    object(cmp.corrective, 'corrective', ['cases']);
    const seen = new Set();
    list(cmp.corrective.cases, 'corrective.cases', (c, path) => {
      object(c, path, ['testId', 'identifiedBy', 'reviewedBy', 'valid', 'reviewEvidenceId']);
      unique(seen, ident(c.testId, `${path}.testId`), path);
      text(c.identifiedBy, `${path}.identifiedBy`);
      text(c.reviewedBy, `${path}.reviewedBy`);
      bool(c.valid, `${path}.valid`);
      ident(c.reviewEvidenceId, `${path}.reviewEvidenceId`);
    });
    if (seen.size === 0) fail('corrective.cases', 'needs at least one case');
  } else {
    const o = object(cmp.optimization, 'optimization', ['declaredDate', 'declaredBy', 'targetId', 'nonTargetIds'],
      ['minRelativeImprovement', 'minAbsoluteGain', 'expectedDenominator']);
    date(o.declaredDate, 'optimization.declaredDate');
    text(o.declaredBy, 'optimization.declaredBy');
    ident(o.targetId, 'optimization.targetId');
    identSet(o.nonTargetIds, 'optimization.nonTargetIds');
    const relative = o.minRelativeImprovement !== undefined;
    if (relative === (o.minAbsoluteGain !== undefined)) fail('optimization', 'declare exactly one of minRelativeImprovement or minAbsoluteGain');
    if (relative) {
      share(o.minRelativeImprovement, 'optimization.minRelativeImprovement');
      if (o.minRelativeImprovement < floors.minRelativeImprovement) fail('optimization.minRelativeImprovement', 'is below the contract floor');
    } else {
      positive(o.minAbsoluteGain, 'optimization.minAbsoluteGain');
      if (o.minAbsoluteGain < floors.minAbsoluteGain) fail('optimization.minAbsoluteGain', 'is below the contract floor');
      positive(o.expectedDenominator, 'optimization.expectedDenominator');
    }
  }
  return cmp;
}

// ---------- metric evaluation ----------

const sorted = (values) => [...values].sort((a, b) => a - b);
const median = (values) => {
  const s = sorted(values);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
};
const STATS = {
  median,
  percentile: (values, { percentile }) => sorted(values)[Math.ceil((values.length * percentile) / 100) - 1], // nearest rank
  max: (values) => Math.max(...values),
  min: (values) => Math.min(...values),
};

const green = (reason, extra) => ({ status: 'green', reason, ...extra });
const red = (reason, extra) => ({ status: 'red', reason, ...extra });
const gray = (reason, extra) => ({ status: 'gray', reason, ...extra });

const EVALUATE = {
  ratio({ numerator, denominator }, def) {
    const counts = { numerator, denominator };
    if (numerator < denominator) return red(`${denominator - numerator} of ${denominator} failed`, counts);
    if (def.minDenominator && denominator < def.minDenominator) {
      return gray(`only ${denominator} of ${def.minDenominator} expected were measured`, counts);
    }
    return green('all passed', counts);
  },
  units({ units }, def) {
    const counts = {
      numerator: units.reduce((sum, u) => sum + u.numerator, 0),
      denominator: units.reduce((sum, u) => sum + u.denominator, 0),
    };
    const failed = units.filter((u) => u.numerator < u.denominator).map((u) => u.id);
    if (failed.length) return red(`failed: ${failed.join(', ')}`, counts);
    const missing = (def.requiredUnits ?? []).filter((id) => !units.some((u) => u.id === id));
    if (missing.length) return gray(`not measured: ${missing.join(', ')}`, counts);
    const partial = units.filter((u) => def.unitDenominator && u.denominator < def.unitDenominator && !u.notApplicable).map((u) => u.id);
    if (partial.length) return gray(`fewer than ${def.unitDenominator} checks without a reason: ${partial.join(', ')}`, counts);
    if (!units.length) return gray('nothing measured', counts);
    return green('all passed', counts);
  },
  aggregate({ samples }, def) {
    if (samples.length < def.minSamples) {
      return gray(`${samples.length} samples, at least ${def.minSamples} needed`, { sampleCount: samples.length });
    }
    const value = STATS[def.stat](samples, def);
    const met = def.op === 'lte' ? value <= def.target : value >= def.target;
    const reason = `${def.stat} ${value}, target ${def.op === 'lte' ? '<=' : '>='} ${def.target}`;
    return (met ? green : red)(reason, { value, sampleCount: samples.length });
  },
  seo({ seo: { baseline, current } }, { seo: rule }) {
    const comparable = [baseline, current].every((w) => w.complete && w.days === rule.windowDays
      && w.country === rule.country && w.searchType === rule.searchType);
    if (!comparable) return gray('needs two complete windows of the contract length, country and search type');
    if (Date.parse(current.startDate) - Date.parse(baseline.startDate) !== rule.windowDays * DAY) {
      return gray('current window is not the next equal window');
    }
    if (baseline.impressions < rule.minBaselineImpressions) return gray('baseline is below the impression floor');
    if (baseline.clicks === 0 || current.impressions === 0) return gray('zero baseline clicks or current impressions');
    const grew = (key, min) => (current[key] - baseline[key]) / baseline[key] >= min - EPSILON;
    const met = grew('impressions', rule.minImpressionGrowth)
      && grew('clicks', rule.minClickGrowth)
      && current.clicks / current.impressions >= rule.minCtr - EPSILON;
    return (met ? green : red)(`impression growth, click growth and click-through ${met ? 'meet' : 'miss'} the contract`);
  },
  cycle({ cycle: { baseline, current } }, { cycle: rule }) {
    const windows = [baseline, current];
    if (windows.some((w) => w.weeks !== rule.weeks)) return gray(`needs two ${rule.weeks}-week windows`);
    if (Date.parse(current.startDate) - Date.parse(baseline.startDate) < rule.weeks * 7 * DAY) return gray('windows overlap');
    if (windows.some((w) => w.cards.length < rule.minCards)) return gray(`needs at least ${rule.minCards} comparable cards per window`);
    if (windows.some((w) => w.cards.some((c) => c.externalWaitingHours === undefined))) return gray('external waiting is not separated');
    const [before, after] = windows.map((w) => median(w.cards.map((c) => c.elapsedHours - c.externalWaitingHours)));
    if (before <= 0) return gray('baseline median is zero');
    const met = (before - after) / before >= rule.minReduction - EPSILON;
    return (met ? green : red)(`median active hours ${before} -> ${after}`);
  },
  study({ study }) {
    return (study.result === 'supported' ? green : red)(`approved study ${study.approvedStudyId}: ${study.result}`);
  },
  tests(card) {
    if (!card.tests) return gray('no test evidence');
    const mandatory = card.tests.filter((t) => t.mandatory);
    const counts = { numerator: mandatory.filter((t) => t.result === 'pass').length, denominator: mandatory.length };
    const ids = (tests) => tests.map((t) => t.id).join(', ');
    const gating = card.tests.filter((t) => t.mandatory || t.critical);
    const flaky = card.tests.filter((t) => t.result === 'flake');
    const failed = gating.filter((t) => t.result === 'fail');
    const untested = gating.filter((t) => t.result === 'untested');
    const problems = [
      flaky.length && `flaky: ${ids(flaky)}`,
      failed.length && `failed: ${ids(failed)}`,
      untested.length && `untested: ${ids(untested)}`,
    ].filter(Boolean).join('; ');
    if (flaky.length || failed.length) return red(problems, counts);
    if (untested.length) return gray(problems, counts);
    if (!mandatory.length) return gray('no mandatory tests listed', counts);
    return green('all mandatory tests passed', counts);
  },
  defects(card, def, contract) {
    if (!card.defects) return gray('no defect review evidence');
    const open = card.defects.items.filter((d) => d.status === 'open' && contract.defects.blocking.includes(d.severity));
    const counts = { value: open.length };
    return open.length
      ? red(`unresolved blocking defects: ${open.map((d) => d.id).join(', ')}`, counts)
      : green('no unresolved blocking defects', counts);
  },
};

// Evidence observed on another commit counts only with proof that the artifact did not change.
function isCurrent(card, observed) {
  const { candidateCommit, artifactSha256 } = card.provenance;
  return observed === candidateCommit || (card.unchangedProofs ?? []).some((p) => p.fromCommit === observed
    && p.toCommit === candidateCommit
    && p.observedArtifactSha256 === artifactSha256
    && p.candidateArtifactSha256 === artifactSha256);
}

function metricRow(card, def, contract) {
  const base = { metricId: def.id, title: def.title, critical: def.critical };
  const entry = card.metrics.find((m) => m.metricId === def.id);
  if (entry?.notApplicable !== undefined) return { ...base, status: 'na', reason: entry.notApplicable };
  const derived = DERIVED.has(def.kind);
  if (!derived && !entry) return { ...base, status: 'gray', reason: 'no evidence' };

  const result = EVALUATE[def.kind](derived ? card : entry, def, contract);
  const observedCommit = entry?.observedCommit ?? card.provenance.observedCommit;
  const source = derived
    ? { evidenceIds: def.kind === 'tests' ? (card.tests ?? []).map((t) => t.evidenceId) : card.defects ? [card.defects.evidenceId] : [] }
    : { evidenceId: entry.evidenceId, sampleScope: entry.sampleScope, ...(entry.limitations && { limitations: entry.limitations }) };
  const row = { ...base, ...result, ...source, observedCommit };
  if (isCurrent(card, observedCommit)) return row;
  return {
    ...row,
    status: 'gray',
    observedStatus: row.status,
    historical: true,
    reason: `historical observation, unchanged artifact not proven (observed: ${row.reason})`,
  };
}

const rows = (card, { contract }) => contract.metrics.map((def) => metricRow(card, def, contract));

export function evaluateScorecard(card, policy) {
  validateScorecard(card, policy);
  const metrics = rows(card, policy);
  const counts = { green: 0, red: 0, gray: 0, na: 0 };
  for (const m of metrics) counts[m.status] += 1;
  return {
    kind: 'scorecard-report',
    contractVersion: policy.contract.contractVersion,
    contractSha256: policy.sha256,
    synthetic: card.synthetic,
    scorecardId: card.scorecardId,
    role: card.role,
    provenance: card.provenance,
    counts,
    metrics,
    measurements: card.measurements ?? [],
    releaseReadiness: 'not-assessed',
  };
}

// ---------- comparison ----------

function comparability(cmp, champion, candidate) {
  const a = champion.provenance;
  const b = candidate.provenance;
  return [
    !['champion', 'baseline'].includes(champion.role) && 'provenance: champion scorecard has the wrong role',
    candidate.role !== 'challenger' && 'provenance: candidate scorecard is not a challenger',
    cmp.championCommit !== a.candidateCommit && 'provenance mismatch: champion commit',
    cmp.candidateCommit !== b.candidateCommit && 'provenance mismatch: candidate commit',
    b.sourceCommit !== a.candidateCommit && 'provenance mismatch: candidate was not built from the champion',
    (a.corpusSha256 !== cmp.corpusSha256 || b.corpusSha256 !== cmp.corpusSha256) && 'not comparable: corpus SHA256 differs',
    (a.device.name !== b.device.name || a.device.profile !== b.device.profile) && 'not comparable: device or profile differs',
    a.settings !== b.settings && 'not comparable: settings differ',
  ].filter(Boolean);
}

function gates(cmp, champion, candidate, policy, championRows, candidateRows, findings) {
  const definitions = metricsOf(policy);
  const targeted = cmp.scope.type === 'targeted';
  const declared = new Set(targeted ? cmp.scope.metricIds : []);
  const notGreen = [];
  candidateRows.forEach((row, i) => {
    const def = definitions.get(row.metricId);
    const mandatory = Boolean(def.hardGate) || (targeted ? declared.has(def.id) : def.release);
    const message = `${def.id}: ${row.reason}`;
    if (row.status === 'red' && (mandatory || def.critical)) findings.failed.push(message);
    else if (row.status === 'gray' && mandatory) findings.missing.push(message);
    else if (row.status === 'na' && declared.has(def.id)) findings.missing.push(`${def.id}: declared in scope but marked not-applicable`);
    else if (row.status === 'na' && def.critical && evidenced(championRows[i])) {
      findings.missing.push(`${def.id}: champion had critical evidence, candidate marks it not-applicable`);
    } else if (row.status === 'gray' && def.critical && championRows[i].status === 'green') {
      findings.missing.push(`${def.id}: champion had critical evidence, candidate has none`);
    } else if (row.status !== 'green') notGreen.push(`${def.id}=${row.status}`);
  });
  preservedTests(champion, candidate, findings);
  return notGreen;
}

// A green or red result, current or historical. Not-applicable cannot replace either.
const evidenced = (row) => ['green', 'red'].includes(row.observedStatus ?? row.status);

// The candidate cannot drop or lower what the champion marked mandatory or critical.
function preservedTests(champion, candidate, findings) {
  const present = new Map((candidate.tests ?? []).map((t) => [t.id, t]));
  for (const before of champion.tests ?? []) {
    if (!before.mandatory && !before.critical) continue;
    const after = present.get(before.id);
    if (!after) {
      findings.missing.push(`tests: ${before.id} is in the champion but omitted from the candidate`);
      continue;
    }
    if ((before.mandatory && !after.mandatory) || (before.critical && !after.critical)) {
      findings.missing.push(`tests: ${before.id} is demoted from the champion's mandatory or critical designation`);
    }
    if (after.result === 'fail' || after.result === 'flake') findings.failed.push(`tests: ${before.id} is ${after.result} on the candidate`);
    else if (after.result === 'untested') findings.missing.push(`tests: ${before.id} is untested on the candidate`);
  }
}

// The expected mandatory tests are declared apart from both scorecards, so a test that
// neither card mentions, or that a card demotes, is still noticed.
function inventory(cmp, champion, candidate, findings) {
  const { declaredBy, declaredDate, mandatoryIds } = cmp.testInventory;
  if (declaredBy === candidate.provenance.owner) findings.missing.push('test inventory: declaration is not independent of the candidate owner');
  if (declaredDate > candidate.provenance.date) findings.missing.push('test inventory: was not predeclared before the candidate measurement');
  for (const id of mandatoryIds) {
    for (const [side, card] of [['champion', champion], ['candidate', candidate]]) {
      const found = card.tests?.find((t) => t.id === id);
      if (!found) findings.missing.push(`test inventory: ${id} is missing from the ${side}`);
      else if (!found.mandatory) findings.missing.push(`test inventory: ${id} is not marked mandatory on the ${side}`);
    }
    const result = candidate.tests?.find((t) => t.id === id)?.result;
    if (result === 'fail' || result === 'flake') findings.failed.push(`test inventory: ${id} is ${result} on the candidate`);
    else if (result === 'untested') findings.missing.push(`test inventory: ${id} is untested on the candidate`);
  }
}

function corrective(cmp, champion, candidate, policy, findings) {
  const result = (card, id) => (isCurrent(card, card.provenance.observedCommit) ? card.tests?.find((t) => t.id === id)?.result : undefined);
  for (const c of cmp.corrective.cases) {
    const label = `case ${c.testId}`;
    if (!c.valid) findings.missing.push(`${label}: not confirmed as a valid case`);
    if (c.reviewedBy === c.identifiedBy || c.reviewedBy === candidate.provenance.owner) findings.missing.push(`${label}: review is not independent`);
    const before = result(champion, c.testId);
    const after = result(candidate, c.testId);
    if (before === 'pass') findings.failed.push(`${label}: did not fail on the champion`);
    else if (before !== 'fail') findings.missing.push(`${label}: no usable champion result`);
    if (after === 'fail' || after === 'flake') findings.failed.push(`${label}: does not pass on the candidate`);
    else if (after !== 'pass') findings.missing.push(`${label}: no usable candidate result`);
  }
}

// Returns both sides of a measurement when they can be compared, otherwise records why not.
function pair(id, champion, candidate, { minRepeats }, findings) {
  const [a, b] = [champion, candidate].map((card) => card.measurements?.find((m) => m.id === id));
  if (!a || !b) { findings.missing.push(`${id}: not measured on both champion and candidate`); return null; }
  if (a.kind !== b.kind) { findings.missing.push(`${id}: measurement kind differs`); return null; }
  if (a.kind !== 'quality') {
    if (a.samples.length < minRepeats || b.samples.length < minRepeats) {
      findings.missing.push(`${id}: at least ${minRepeats} repeated samples are needed on each side`);
      return null;
    }
    if (a.budget !== b.budget) { findings.missing.push(`${id}: budget differs between champion and candidate`); return null; }
    if (median(a.samples) <= 0) { findings.missing.push(`${id}: champion baseline must be positive`); return null; }
  }
  return [a, b];
}

function optimization(cmp, champion, candidate, policy, findings) {
  const rule = policy.contract.optimization;
  const o = cmp.optimization;
  if (o.declaredDate > candidate.provenance.date) findings.missing.push('optimization: threshold was not predeclared before the candidate measurement');
  if (![champion, candidate].every((card) => isCurrent(card, card.provenance.observedCommit))) {
    findings.missing.push('optimization: historical measurements cannot be compared without proof of an unchanged artifact');
    return;
  }

  const target = pair(o.targetId, champion, candidate, rule, findings);
  if (target) {
    const [a, b] = target;
    const relative = o.minRelativeImprovement !== undefined;
    if (relative === (a.kind === 'quality')) {
      findings.missing.push(`${o.targetId}: declared threshold type does not fit a ${a.kind} measurement`);
    } else if (relative) {
      const gain = (median(a.samples) - median(b.samples)) / median(a.samples);
      if (gain < o.minRelativeImprovement - EPSILON) findings.failed.push(`${o.targetId}: improvement below the declared threshold, champion is kept`);
      if (b.budget !== undefined && median(b.samples) > b.budget) findings.failed.push(`${o.targetId}: exceeds budget`);
    } else if (a.denominator !== o.expectedDenominator || b.denominator !== o.expectedDenominator) {
      findings.missing.push(`${o.targetId}: counts are incomplete or unequal`);
    } else if (b.numerator - a.numerator < o.minAbsoluteGain) {
      findings.failed.push(`${o.targetId}: gain below the declared threshold, champion is kept`);
    }
  }

  // Every measurement of a guarded kind is checked, whether or not the declaration lists it.
  const guarded = new Set(o.nonTargetIds);
  for (const card of [champion, candidate]) {
    for (const m of card.measurements ?? []) if (rule.guardedKinds.includes(m.kind)) guarded.add(m.id);
  }
  guarded.delete(o.targetId);
  if (!guarded.size) findings.missing.push('optimization: no non-target measurement to check');
  for (const id of [...guarded].sort()) {
    const sides = pair(id, champion, candidate, rule, findings);
    if (!sides) continue;
    const [a, b] = sides;
    if (a.kind === 'quality') {
      if (a.denominator !== b.denominator) findings.missing.push(`${id}: counts are incomplete or unequal`);
      else if (b.numerator < a.numerator) findings.failed.push(`${id}: quality regression`);
      continue;
    }
    const [before, after] = [median(a.samples), median(b.samples)];
    if (b.budget === undefined) {
      if (rule.budgetRequiredKinds.includes(a.kind)) findings.missing.push(`${id}: no budget declared`);
    } else if (after > b.budget) findings.failed.push(`${id}: exceeds budget`);
    if ((after - before) / before > rule.maxNonTargetRegression + EPSILON) {
      findings.failed.push(`${id}: regression above the contract limit needs a separate manual tradeoff approval (not auto-approved)`);
      findings.tradeoff = true;
    }
  }
}

const NEXT_STEP = {
  accepted: 'Send the exact candidate artifact to independent review; complete the external gates before any promotion.',
  rejected: 'Keep the champion. Address the listed failures and submit a new candidate.',
  insufficient: 'Keep the champion. Supply the listed evidence under comparable conditions and re-run.',
};

export function compare(cmp, champion, candidate, policy) {
  validateComparison(cmp, policy);
  validateScorecard(champion, policy);
  validateScorecard(candidate, policy);
  const findings = { failed: [], missing: [], tradeoff: false };
  const championRows = rows(champion, policy);
  const candidateRows = rows(candidate, policy);

  const mismatches = comparability(cmp, champion, candidate);
  findings.missing.push(...mismatches);
  const notGreen = gates(cmp, champion, candidate, policy, championRows, candidateRows, findings);
  inventory(cmp, champion, candidate, findings);
  // Champion-versus-candidate claims mean nothing when the two are not comparable.
  if (!mismatches.length) (cmp.lane === 'corrective' ? corrective : optimization)(cmp, champion, candidate, policy, findings);

  const decision = findings.failed.length ? 'rejected' : findings.missing.length ? 'insufficient' : 'accepted';
  const reasons = [...findings.failed, ...findings.missing];
  const limitations = [
    'Evidence is self-reported input: the tool checks consistency, not truth. It is not enough to approve anything.',
    cmp.scope.type === 'targeted'
      ? `Targeted change (${cmp.scope.metricIds.join(', ')} plus hard gates): not release readiness.`
      : 'Complete scope covers contract release metrics only; it is still not a release approval.',
    ...(notGreen.length ? [`Candidate metrics not green and not gating this decision: ${notGreen.join(', ')}`] : []),
  ];
  const external = ['evidence-verification', 'independent-review', 'exact-artifact', 'staging', 'rollback', 'owner-approval'];
  if (findings.tradeoff) external.push('tradeoff-approval');

  return {
    kind: 'comparison-decision',
    contractVersion: policy.contract.contractVersion,
    contractSha256: policy.sha256,
    synthetic: cmp.synthetic,
    comparisonId: cmp.comparisonId,
    lane: cmp.lane,
    hypothesis: cmp.hypothesis,
    decision,
    eligibility: decision === 'accepted' ? 'eligible-for-review' : 'not-eligible',
    releaseApproval: false,
    promotion: 'none',
    reasons: reasons.length ? reasons : ['All declared conditions and hard gates are met.'],
    scope: cmp.scope,
    testInventory: cmp.testInventory,
    limitations,
    externalGates: external.map((gate) => ({ gate, status: 'pending-external' })),
    provenance: {
      corpusSha256: cmp.corpusSha256,
      champion: { scorecardId: champion.scorecardId, ...champion.provenance },
      candidate: { scorecardId: candidate.scorecardId, ...candidate.provenance },
    },
    championMetrics: championRows,
    candidateMetrics: candidateRows,
    nextStep: NEXT_STEP[decision],
  };
}
