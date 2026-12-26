#!/usr/bin/env node
// Reads local JSON, prints JSON to stdout. Writes nothing, sends nothing.
// Exit: 0 ok/accepted, 1 rejected, 2 invalid input or usage, 3 insufficient evidence.
import { readFileSync } from 'node:fs';
import { loadContract, validateScorecard, validateComparison, evaluateScorecard, compare, ValidationError } from './kpi.mjs';

const USAGE = `usage (the contract path is always required):
  node improvement/kpi/cli.mjs contract --contract <contract.json>
  node improvement/kpi/cli.mjs validate --contract <contract.json> <scorecard-or-comparison.json>
  node improvement/kpi/cli.mjs report   --contract <contract.json> <scorecard.json>
  node improvement/kpi/cli.mjs compare  --contract <contract.json> <comparison.json> <champion.json> <candidate.json>`;

function read(path) {
  let raw;
  try {
    raw = readFileSync(path, 'utf8');
  } catch {
    throw new ValidationError('cannot read an input file');
  }
  try {
    return JSON.parse(raw.replace(/^\uFEFF/, ''));
  } catch {
    // The parser message quotes file content, which may be private.
    throw new ValidationError('an input file is not valid JSON');
  }
}

const print = (value) => process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);

// name: [number of input files, handler]
const COMMANDS = {
  contract: [0, (policy) => {
    const { contractVersion, synthetic } = policy.contract;
    print({ valid: true, contractVersion, contractSha256: policy.sha256, synthetic });
    return 0;
  }],
  validate: [1, (policy, doc) => {
    if (doc?.comparisonId !== undefined) validateComparison(doc, policy);
    else validateScorecard(doc, policy);
    print({ valid: true });
    return 0;
  }],
  report: [1, (policy, card) => {
    print(evaluateScorecard(card, policy));
    return 0;
  }],
  compare: [3, (policy, cmp, champion, candidate) => {
    const result = compare(cmp, champion, candidate, policy);
    print(result);
    return { accepted: 0, rejected: 1, insufficient: 3 }[result.decision];
  }],
};

const [command, flag, contractPath, ...paths] = process.argv.slice(2);
try {
  if (!Object.hasOwn(COMMANDS, command) || flag !== '--contract' || !contractPath || paths.length !== COMMANDS[command][0]) {
    console.error(USAGE);
    process.exitCode = 2;
  } else {
    const policy = loadContract(contractPath);
    process.exitCode = COMMANDS[command][1](policy, ...paths.map(read));
  }
} catch (error) {
  if (!(error instanceof ValidationError)) throw error;
  console.error(`invalid input: ${error.message}`);
  process.exitCode = 2;
}
