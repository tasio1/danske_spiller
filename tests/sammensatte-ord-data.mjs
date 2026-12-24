import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { createHash } from 'node:crypto';

const assets = new URL('../sammensatte-ord/', import.meta.url);
const seed = new URL('../db/game-content/', import.meta.url);
const scope = { window: {} };
const data = readFileSync(new URL('data.js', assets), 'utf8');
runInNewContext(data, scope);
runInNewContext(readFileSync(new URL('pack.js', assets), 'utf8'), scope);
const pack = scope.window.ORDVAERKSTEDET_DATA;
const valid = scope.OrdvaerkstedetPack.canPlay;
assert.equal(valid(pack), true);
const fragment = JSON.parse(readFileSync(new URL('seed.json', seed))).entries.find(x=>x.game==='sammensatte-ord');
const manifest = JSON.parse(readFileSync(new URL('manifest.json', seed))).artifacts.find(x=>x.path==='sammensatte-ord/data.js');
const sha = value => createHash('sha256').update(value, 'utf8').digest('hex');
assert.equal(sha(fragment.text), fragment.sha256);
assert.equal(sha(data), manifest.sha256);
assert.equal(data, "'use strict';\nwindow.ORDVAERKSTEDET_DATA = " + fragment.text + ';\n');
assert.equal(new Set(pack.map(item => item.correct)).size, 24);
assert.equal(pack.filter(item => item.choices[0] === item.correct).length, 12);
assert.ok(/[æøå]/i.test(data));
const broken = [
  p => p.pop(), p => { p[1].id = p[0].id; }, p => { p[1].context = p[0].context; },
  p => { p[1].context += ' ___'; }, p => { p[1].context = 'AB____C'; },
  p => { p[1].choices[0] = p[1].choices[1]; },
  p => { p[1].choices = ['bogreol', 'bog stol']; },
  p => { p[1].choices = ['bog  reol', 'bogreol']; },
  p => { p[1].correct = 'madpakke'; }, p => { p[1].level = 'Z9'; },
  p => { p[1].mode = 'other'; }, p => { p[1].hintDa = '�'; },
  p => { p[1] = null; }, p => { p[1].correct = 'bog reol'; }
];
for (const mutate of broken) {
  const copy = structuredClone(pack);
  mutate(copy);
  assert.equal(valid(copy), false, mutate.toString());
}
console.log(`PASS: 24 items, seed/projection checksum parity, ${broken.length} negative content cases`);
