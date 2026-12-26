import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const file=new URL('../konjunktioner/konjunktioner.html',import.meta.url);
const html=fs.readFileSync(file,'utf8');
const corpus=html.match(/const RULES = \{[\s\S]*?\nconst QUESTIONS = RAW\.map\(\(\[code,text,distr\]\)=>\{[\s\S]*?\n\}\);/)[0];
assert.equal(createHash('sha256').update(corpus).digest('hex'),'c658eecf20a5c3ec64113eb1ae398f99e79befea212881546cdb3ec62937eeab');
const fixture={};vm.runInNewContext(corpus+';this.rules=RULES;this.questions=QUESTIONS;',fixture);
let locale='da';const window={Sjovt:{locale:{get:()=>locale}}};
vm.runInNewContext(fs.readFileSync(new URL('../konjunktioner/locale.js',import.meta.url),'utf8'),{window});
const {code,t,rule,ui,meanings}=window.KonjunktionLocale;
assert.deepEqual(Object.keys(meanings).sort(),Object.keys(fixture.rules).sort());
const keys=[...html.matchAll(/data-kk-(?:copy|html|aria)="([^"]+)"/g)].map(m=>m[1]);
for(const key of keys)assert.ok(ui[key],'missing markup key '+key);
for(const [id,[word,original]] of Object.entries(fixture.rules)){
  const cat=['og','men','eller','for','saa_k'].includes(id)?'hoved':['hvem','hvor','hvornaar','hvorfor','hvad','hvordan'].includes(id)?'hv':'led';
  locale='da';assert.equal(rule(id,word,cat,original),original);
  for(const lang of ['en','uk']){locale=lang;const translated=rule(id,word,cat,original);assert.notEqual(translated,original);assert.match(translated,new RegExp('<b lang="da">'+word+'</b>'));assert.equal(code(),lang);}
}
for(const lang of ['en','uk']){locale=lang;assert.notEqual(t('title'),ui.title[0]);assert.ok(t('lifeLabel',{n:2}).includes('2'));}
assert.equal(fixture.questions.length,300);
console.log('PASS 300 unchanged Danish questions, 32 localized grammar explanations and all static UI keys');
