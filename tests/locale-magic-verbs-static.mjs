import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const html=fs.readFileSync(new URL('../magiske_verber.html',import.meta.url),'utf8');
const corpus=html.match(/\/\* ---------- Fisher-Yates shuffle ---------- \*\/[\s\S]*?\/\* ---------- PROGRESS \(localStorage\) ---------- \*\//)[0];
assert.equal(createHash('sha256').update(corpus).digest('hex'),'b80a989a08f048c2203fe7ec66bd0b2c96be74b57a4e18ba7bbdc94675db7296');
const fixture={};vm.runInNewContext(corpus+';this.questions=QUESTIONS;this.games=GAMES;this.diffs=DIFFS;',fixture);
let l='da';const window={Sjovt:{locale:{get:()=>l}}};
vm.runInNewContext(fs.readFileSync(new URL('../shared/locales/magic-verbs.js',import.meta.url),'utf8'),{window});
const {t,supported}=window.MagicVerbsLocale;
const missing=[];
for(const q of fixture.questions)for(const copy of [q.instruction,q.explanation]){
  if(!supported(copy))missing.push(copy);
  for(const lang of ['en','uk']){l=lang;assert.ok(t(copy).trim());}
}
assert.deepEqual([...new Set(missing)],[]);
for(const match of html.matchAll(/data-mv-(?:copy|aria)="([^"]+)"/g)){if(match[1].startsWith("'")||match[1].startsWith("$"))continue;assert.ok(supported(match[1].replace(/&quot;/g,'"')),match[1]);}
for(const g of Object.values(fixture.games)){assert.ok(supported(g.n));assert.ok(supported(g.d));}
for(const d of Object.values(fixture.diffs))assert.ok(supported(d.n));
console.log('PASS',fixture.questions.length,'exact unchanged generated questions, all instructions and explanations mapped');
