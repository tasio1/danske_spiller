// Frozen Dansk Mester support glosses, direct confusable pairs, distractor and match-batch rules.
// No browser, no network. Usage: node tests/dansk-mester-glosses-static.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const EDGES = [
  ['verbs|gå i gang', 'verbs|begynde på'], ['verbs|blive ved', 'verbs|fortsætte med'], ['verbs|tale om', 'verbs|snakke om'],
  ['verbs|komme med', 'verbs|gå med'], ['verbs|deltage i', 'verbs|være med'], ['verbs|deltage i', 'verbs|gå med'],
  ['verbs|være med', 'verbs|gå med'], ['verbs|passe på', 'verbs|tage sig af'], ['verbs|tro på', 'verbs|stole på'],
  ['verbs|lede efter', 'verbs|søge efter'], ['verbs|kigge på', 'verbs|se på'], ['phrases|Det går nok', 'phrases|Det skal nok gå'],
  ['phrases|Det er i orden', 'phrases|Det er helt fint'], ['phrases|Det er i orden', 'phrases|Det er fair nok'],
  ['phrases|Det er helt fint', 'phrases|Det er fair nok'], ['phrases|Det er i orden', 'phrases|Nå okay'],
  ['phrases|Pyt', 'phrases|Det er lige meget'], ['phrases|Det er klart', 'phrases|Helt sikkert'],
  ['phrases|Det kan godt være', 'phrases|Det kan du have ret i'], ['phrases|Du har ret', 'phrases|Det har du ret i'],
  ['phrases|Det er jeg enig i', 'phrases|Det synes jeg også'], ['phrases|Det er jeg ikke enig i', 'phrases|Det synes jeg ikke'],
  ['phrases|Det tror jeg ikke', 'phrases|Det synes jeg ikke'], ['phrases|At have is i maven', 'phrases|Holde hovedet koldt'],
  ['phrases|Hvordan går det', 'phrases|Hvad så'], ['phrases|Velbekomme', 'phrases|Det var så lidt'],
  ['phrases|Hvad tænker du', 'phrases|Hvad mener du'], ['phrases|Nå okay', 'phrases|Det er fair nok'],
  ['phrases|Nå okay', 'phrases|Det er helt fint'], ['verbs|tænke på', 'verbs|tænke over'],
  ['phrases|Tage hånd om noget', 'phrases|Tage ansvar'], ['verbs|sørge for', 'verbs|tage sig af']
];
const ASSET_SHA = 'ce04be1d27860fe8ba87574e4fad901bc7ca359bce4036d3452067322c131559';
const VALUES_SHA = 'b711289250c8234728a1612c9b126f324e795a0b57c65dabaad149c7aa7967a7';
const DATA_SHA = 'c90e32b02e5bfd8c4902b3d707e11bcce0126c5fc6a708fb8d37d6b57dc3f1e8';

function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const read = rel => fs.readFileSync(path.join(root, rel), 'utf8').replace(/\r\n/g, '\n');
  const sha = s => createHash('sha256').update(s, 'utf8').digest('hex');
  const plain = v => JSON.parse(JSON.stringify(v));
  const asset = read('shared/locales/dansk-mester-glosses.js');
  const html = read('danske-phraser/dansk-mester.html');

  // ---- frozen bytes (CRLF checkouts normalised) and frozen values
  assert.equal(sha(asset), ASSET_SHA, 'gloss asset bytes');
  const only = { window: {} };
  vm.runInNewContext(asset, only);
  assert.deepEqual(Object.keys(only), ['window'], 'asset declares no other globals');
  assert.deepEqual(Object.keys(only.window), ['DanskMesterGlosses'], 'asset only adds the gloss object');
  assert.equal(sha(JSON.stringify(only.window.DanskMesterGlosses)), VALUES_SHA, 'canonical gloss values');

  // ---- assessed corpus and static contracts
  assert.equal(sha(html.slice(html.indexOf('const DATA ='), html.indexOf('const PRAISE'))), DATA_SHA, 'DATA changed');
  assert.ok(html.includes("const answer     = ask==='da2en'? q.it.en : q.it.da;"), 'canonical answer literal');
  assert.ok(html.includes('<script src="../shared/locales/dansk-mester-glosses.js"></script>'));
  assert.ok(!/data-key|dataset\.key/.test(html), 'no identity in the DOM');
  assert.ok(!/textContent\s*===\s*G\._answer/.test(html), 'no grading by rendered text');
  assert.ok(html.includes('const CONFUSABLE=['), 'graph lives in the game');

  // ---- run the game script against inert DOM stubs to exercise its real functions
  const element = () => ({ innerHTML: '', style: {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, setAttribute() {}, appendChild() {}, addEventListener() {}, querySelector: () => element(), querySelectorAll: () => [] });
  const context = vm.createContext({
    document: { querySelector: () => element(), querySelectorAll: () => [], createElement: () => element() },
    localStorage: { getItem: () => null, setItem() {} }, addEventListener() {}, setTimeout() {}, clearTimeout() {}
  });
  context.window = context;
  vm.runInContext(asset, context);
  const script = html.split('<script>')[1].split('</script>')[0];
  vm.runInContext(script + '\n;globalThis.__t={DATA,CONFUSABLE,CONFUSABLE_SET,confusable,pickDistractors,matchRounds,keyOf,allItems,shuffle,glossaryComplete,GLOSS};', context);
  const t = context.__t;
  assert.ok(t.GLOSS, 'complete frozen asset is accepted');

  const items = ['verbs', 'phrases'].flatMap(p => [...t.allItems(p)]);
  const ids = items.map(t.keyOf);
  assert.equal(ids.length, 150);
  assert.equal(new Set(ids).size, 150);
  const glosses = only.window.DanskMesterGlosses.glosses;
  assert.deepEqual(Object.keys(glosses).sort(), [...ids].sort(), '150 exact path|da keys');
  const norm = s => s.normalize('NFC').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  for (const p of ['verbs', 'phrases']) {
    const mine = items.filter(x => x.path === p);
    for (const [code, value] of [['da', x => x.it.en], ['en', x => x.it.en], ['uk', x => glosses[t.keyOf(x)].uk], ['pl', x => glosses[t.keyOf(x)].pl]]) {
      const labels = mine.map(x => norm(value(x)));
      assert.ok(labels.every(Boolean), 'blank label ' + p + ' ' + code);
      assert.equal(new Set(labels).size, labels.length, 'duplicate label ' + p + ' ' + code);
    }
  }

  // ---- exactly 32 direct, symmetric edges; no inferred closure
  assert.deepEqual(plain(t.CONFUSABLE), EDGES);
  assert.equal(t.CONFUSABLE_SET.size, 64);
  const degree = {};
  for (const [a, b] of EDGES) {
    assert.ok(ids.includes(a) && ids.includes(b), 'unknown id in edge ' + a + ' / ' + b);
    assert.ok(t.confusable(a, b) && t.confusable(b, a));
    degree[a] = (degree[a] || 0) + 1; degree[b] = (degree[b] || 0) + 1;
  }
  assert.equal(Math.max(...Object.values(degree)), 3);
  assert.equal(t.confusable('phrases|Det tror jeg ikke', 'phrases|Det er jeg ikke enig i'), false, 'shared neighbour is not an edge');
  assert.equal(t.confusable('verbs|passe på', 'verbs|sørge for'), false, 'shared neighbour is not an edge');

  // ---- distractors: every target, seeded orders; safe first three stay identical
  let seed = 1;
  vm.runInContext('Math', context).random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const fair = keys => keys.every((a, i) => keys.slice(i + 1).every(b => !t.confusable(a, b)));
  let minimum = Infinity;
  for (const target of items) {
    const others = items.filter(x => x.path === target.path && x.it.da !== target.it.da && x.it.en !== target.it.en);
    minimum = Math.min(minimum, others.filter(x => !t.confusable(t.keyOf(target), t.keyOf(x))).length);
    for (let run = 0; run < 40; run++) {
      const order = [...t.shuffle(others)];
      const picks = [...t.pickDistractors(target, order)];
      const keys = [t.keyOf(target), ...picks.map(t.keyOf)];
      assert.equal(picks.length, 3);
      assert.ok(fair(keys) && new Set(keys).size === 4, 'unfair draw ' + keys.join(', '));
      const first = order.slice(0, 3);
      if (fair([t.keyOf(target), ...first.map(t.keyOf)])) assert.deepEqual(picks.map(t.keyOf), first.map(t.keyOf), 'safe draw changed');
    }
  }
  assert.ok(minimum >= 46, 'eligible distractors ' + minimum);
  const byId = id => items.find(x => t.keyOf(x) === id);
  for (const [a, b] of EDGES) {
    const rest = items.filter(x => x.path === byId(a).path && ![a, b].includes(t.keyOf(x)));
    const asTarget = t.pickDistractors(byId(a), [byId(b), ...rest]).map(t.keyOf);
    assert.ok(!asTarget.includes(b), 'target and distractor conflict');
    const target = rest.find(x => !t.confusable(t.keyOf(x), a) && !t.confusable(t.keyOf(x), b));
    const picked = [...t.pickDistractors(target, [byId(a), byId(b), ...rest.filter(x => x !== target)])].map(t.keyOf);
    assert.ok(!(picked.includes(a) && picked.includes(b)), 'two distractors conflict');
  }
  assert.equal(t.pickDistractors(byId('verbs|kigge på'), [byId('verbs|se på')]), null, 'fails closed');

  // ---- match batches over every category × CEFR pool
  const check = (pool, rounds) => {
    const flat = [...rounds].flatMap(r => [...r].map(t.keyOf));
    assert.deepEqual([...flat].sort(), pool.map(t.keyOf).sort(), 'items lost or repeated');
    for (const round of rounds) assert.ok(fair([...round].map(t.keyOf)), 'conflicting batch');
  };
  const usualOf = pool => { const out = []; for (let i = 0; i < pool.length; i += 6) out.push(pool.slice(i, i + 6)); return out; };
  function* permutations(list) {
    if (list.length < 2) { yield list; return; }
    for (let i = 0; i < list.length; i++) for (const rest of permutations([...list.slice(0, i), ...list.slice(i + 1)])) yield [list[i], ...rest];
  }
  let viable = 0, permuted = 0;
  const blocked = [];
  for (const p of ['verbs', 'phrases']) t.DATA[p].categories.forEach((category, ci) => {
    for (const level of ['all', 'A1', 'A2', 'B1', 'B2', 'C1']) {
      const pool = [...category.items].filter(it => level === 'all' || it.cefr === level).map(it => ({ path: p, ci, it }));
      if (pool.length < 2) continue;
      const rounds = t.matchRounds(pool);
      if (!rounds) { blocked.push([p, category.name, level, pool.map(x => x.it.da)]); continue; }
      viable++;
      check(pool, rounds);
      const usual = usualOf(pool);
      if (usual.every(r => fair(r.map(t.keyOf)))) assert.deepEqual([...rounds].map(r => [...r].map(t.keyOf)), usual.map(r => r.map(t.keyOf)), 'safe slices changed');
      else assert.ok([...rounds].every(r => r.length >= 2 && r.length <= 6), 'batch size');
      if (!fair(pool.map(t.keyOf))) {
        const orders = pool.length <= 5 ? permutations(pool) : Array.from({ length: 100 }, () => [...t.shuffle(pool)]);
        for (const order of orders) { check(order, t.matchRounds(order)); permuted++; }
      }
    }
  });
  assert.equal(viable, 55);
  assert.deepEqual(blocked, [['verbs', 'Blandet repetition for øvede', 'A1', ['kigge på', 'se på']]]);
  assert.ok(permuted > 0);

  // ---- negative controls: each mutation must be rejected
  const mutate = change => { const g = JSON.parse(JSON.stringify(only.window.DanskMesterGlosses)); change(g); return g; };
  for (const [label, change] of [
    ['missing gloss', g => delete g.glosses['verbs|stå op']],
    ['blank gloss', g => { g.glosses['verbs|stå op'].uk = '  '; }],
    ['duplicate gloss', g => { g.glosses['verbs|stå op'].pl = g.glosses['verbs|gå ud'].pl; }],
    ['wrong key', g => { g.glosses['verbs|x'] = g.glosses['verbs|stå op']; delete g.glosses['verbs|stå op']; }],
    ['stale version', g => { g.version = 2; }],
    ['missing label', g => delete g.ui.pl.reverse],
    ['missing exception', g => delete g.exception.uk]
  ]) assert.equal(t.glossaryComplete(vm.runInContext('(' + JSON.stringify(mutate(change)) + ')', context)), false, label);
  const swapped = mutate(g => { const a = g.glosses['verbs|stå op']; g.glosses['verbs|stå op'] = g.glosses['verbs|gå ud']; g.glosses['verbs|gå ud'] = a; });
  assert.notEqual(sha(JSON.stringify(swapped)), VALUES_SHA, 'swapped gloss caught by the frozen digest');
  const conflict = [byId('verbs|kigge på'), byId('verbs|se på')];
  assert.throws(() => check(conflict, [conflict]), /conflicting batch/);
  assert.throws(() => check(items.slice(0, 4), [items.slice(0, 3)]), /items lost/);

  console.log('PASS Dansk Mester glosses: frozen bytes and values, 150 keys, 32 direct pairs, 150 targets, ' + viable + ' match pools + 1 blocked, ' + permuted + ' permutations, negative controls');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
