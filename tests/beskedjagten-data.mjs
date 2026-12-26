import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';
const folder = new URL('../beskedjagten/', import.meta.url);
const docs = new URL('../db/game-content/', import.meta.url);
const data = readFileSync(new URL('data.js',folder),'utf8');
const env = {window:{}};
runInNewContext(data,env);
runInNewContext(readFileSync(new URL('game.js',folder),'utf8'),env);
const {validate,format} = env.BeskedjagtenPack;
const pack = env.window.BESKEDJAGTEN_DATA;
assert.ok(validate(pack));
for (const row of pack) {
  const values = [row.old,row.new];
  const a = row.template.split('{værdi}');
  assert.equal(a.length,2);
  assert.ok(a[0].endsWith(' '));
  for (const val of values) {
    const notice = format(row,val);
    assert.ok(notice.startsWith(a[0]) && notice.endsWith(a[1]));
    assert.equal(notice.slice(a[0].length,notice.length-a[1].length),val);
  }
  assert.notEqual(format(row,row.old),format(row,row.new));
}
const file = readFileSync(new URL('index.html',folder),'utf8');
for (const label of ['lang="da"','<link rel="canonical" href="https://sjovtdansk.dk/beskedjagten/index.html">','<h1 class="sd-h1" data-i18n="title">Beskedjagten</h1>'])
  assert.ok(file.includes(label),label);
assert.ok(!/name="robots"[^>]*noindex/i.test(file));
assert.equal((file.match(/<h1\b/g)||[]).length,1);
assert.ok(!/https?:\/\/[^"]+"(?:\s*><\/script>|\s*rel="stylesheet")/.test(file));
const fragment = JSON.parse(readFileSync(new URL('seed.json',docs))).entries.find(x=>x.game==='beskedjagten');
const manifest = JSON.parse(readFileSync(new URL('manifest.json',docs))).artifacts.find(x=>x.path==='beskedjagten/data.js');
const sha = x => createHash('sha256').update(x).digest('hex');
assert.equal(data,"'use strict';\nwindow.BESKEDJAGTEN_DATA = "+fragment.text+";\n");
assert.equal(sha(data),manifest.sha256);
assert.equal(sha(fragment.text),fragment.sha256);
const cases=[
  p=>p.pop(),p=>{p[0]=null;},p=>{p[0].id=12;},p=>{p[1].id=p[0].id;},p=>{p[1].template=p[0].template;},
  p=>{p[0].template='Klar til mødet.';},p=>{p[0].template+=' {værdi}';},p=>{p[0].new=p[0].old;},
  p=>{p[0].new='i næste uge';},p=>{p[8].new='25.75';},p=>{p[16].new='en';},p=>{p[0].kind='toString';},
  p=>{p[0].template='Hej � {værdi}.';}
];
for(const mutate of cases){
  const copy=structuredClone(pack);mutate(copy);assert.equal(validate(copy),false,mutate.toString());
}
console.log(`PASS: 24 exact different-value pairs, ${cases.length} invalid packs rejected, production SEO and SQLite projection`);
