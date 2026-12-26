import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';
import { launch, openGame, hasHorizontalOverflow } from './lib/harness.mjs';

const root=process.env.SJOVT_TEST_ROOT||'dist';
const game=root+'/ordstilling-detektiv/index.html';
const src=fs.readFileSync(game,'utf8').replace(/\r\n/g,'\n');
const fragment=src.slice(src.indexOf('const CASES ='),src.indexOf('const RANKS'));
assert.equal(crypto.createHash('sha256').update(fragment).digest('hex'),'6ec927f3dea4396214bd8d93992930815bdb7e54fd01e919bb57761a3c67cef6','exact baseline CASES fragment remains unchanged');
const cases=vm.runInNewContext(fragment+';CASES');
assert.equal(cases.reduce((n,c)=>n+c.sents.length,0),304);
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(root+'/ordstilling-detektiv/locale.js','utf8'),ctx);const cat=ctx.window.OrdstillingLocale;
for(const lang of ['en','uk']){
  assert.deepEqual(Object.keys(cat[lang].messages).sort(),Object.keys(cat.da.messages).sort());
  for(const [k,v] of Object.entries(cat[lang].messages)){assert.ok(v.trim(),lang+': '+k);assert.deepEqual((v.match(/\{\w+\}/g)||[]).sort(),(cat.da.messages[k].match(/\{\w+\}/g)||[]).sort(),lang+': '+k);}
  assert.deepEqual(Object.keys(cat[lang].cases),Array.from(cases,c=>String(c.n)));
  for(const c of cases)for(const f of ['title','focus','story','grammarTip'])assert.ok(cat[lang].cases[c.n][f].trim());
}
const b=await launch();
const snapshot=p=>p.evaluate(()=>({mode:G?.mode,idx:G?.i,total:G?.total,lives:G?.lives,score:G?.score,pool:[...document.querySelectorAll('#pool .tile')].map(e=>[e.textContent,e.className]),answer:[...document.querySelectorAll('#answer .tile')].map(e=>[e.textContent,e.className]),prompt:document.querySelector('#enLine b')?.textContent,progress:localStorage.getItem('dwod_progress_v1')}));
const read=(p,sel)=>p.$eval(sel,e=>e.textContent.trim());
const select=async(p,l)=>p.evaluate(l=>window.Sjovt.locale.set(l),l);
try{
  for(const v of ['small','mobile','desktop']) for(const theme of ['light','dark']){
    const {page:p,issues}=await openGame(b,game,{viewport:v,colorScheme:theme,reducedMotion:true,init:()=>{localStorage.removeItem('dwod_progress_v1');localStorage.setItem('sd.locale.v1','da');}});
    await select(p,'uk');assert.equal(await read(p,'.mast-row h1'),cat.uk.messages.title);assert.equal(await read(p,'#mapGrid .ct'),cat.uk.cases['1'].title);
    assert.equal(await p.$$eval('#mapGrid .casebtn',nodes=>nodes.length),13);assert.ok(!(await hasHorizontalOverflow(p)));
    await p.click('#mapGrid button');await p.focus('#pool .tile');await p.keyboard.press('Enter');
    const before=await snapshot(p);await select(p,'en');assert.deepEqual(await snapshot(p),before);assert.equal(await read(p,'#caseHead h2'),cat.en.cases['1'].title);assert.ok((await read(p,'#promptLbl')).includes('SENTENCE'));
    await p.click('#caseHead summary');const storyOpen=await p.$eval('#caseHead details',e=>e.open);await select(p,'uk');assert.equal(await p.$eval('#caseHead details',e=>e.open),storyOpen);
    await p.evaluate(()=>{document.querySelector('#clearBtn').click();const buttons=[...document.querySelectorAll('#pool .tile')];[...cur.correct].reverse().forEach(t=>buttons.find(n=>n.textContent===t&&!n.classList.contains('used')).click());document.querySelector('#checkBtn').click();});
    const feedback=await snapshot(p);await select(p,'en');assert.deepEqual(await snapshot(p),feedback);assert.ok((await read(p,'#why')).includes('Danish main clauses'));await select(p,'uk');assert.ok((await read(p,'#why')).includes('головних реченнях'));
    assert.ok(!(await hasHorizontalOverflow(p)));await p.click('#backBtn');await select(p,'da');assert.equal(await read(p,'.mast-row h1'),cat.da.messages.title);assert.deepEqual(issues.filter(x=>x.startsWith('pageerror:')),[]);await p.close();console.log('PASS',v,theme,'map, keyboard, in-progress state, open hint and feedback language switching');
  }
  // All cases, weak mode and final mode: test the actual selectors using seeded synthetic stored progress.
  const {page:p,issues}=await openGame(b,game,{viewport:'mobile',reducedMotion:true,init:()=>{localStorage.setItem('sd.locale.v1','uk');localStorage.setItem('dwod_progress_v1',JSON.stringify({solved:Object.fromEntries(Array.from({length:12},(_,i)=>[i+1,true])),best:{},weak:{1:2},finalBest:0}));}});
  for(let n=1;n<=12;n++){await p.click(`#mapGrid .casebtn:nth-child(${n})`);assert.equal(await read(p,'#caseHead h2'),cat.uk.cases[n].title);await p.click('#caseHead summary');assert.ok((await read(p,'#caseHead .story')).length>10);const q=await snapshot(p);await select(p,'en');assert.equal(await read(p,'#caseHead h2'),cat.en.cases[n].title);assert.deepEqual(await snapshot(p),q);await select(p,'uk');await p.click('#backBtn');}
  await p.click('#weakBtn');assert.equal(await read(p,'#caseHead h2'),cat.uk.messages.weak);await select(p,'en');assert.equal(await read(p,'#caseHead h2'),cat.en.messages.weak);await p.click('#backBtn');await p.click('#mapGrid .final-card');const final=await snapshot(p);await select(p,'uk');assert.equal(await read(p,'#caseHead h2'),cat.uk.messages.finalTitle);assert.deepEqual(await snapshot(p),final);await p.click('#backBtn');assert.deepEqual(issues.filter(x=>x.startsWith('pageerror:')),[]);await p.close();
  const {page:r,issues:resultIssues}=await openGame(b,game,{viewport:'mobile',reducedMotion:true,init:()=>{localStorage.removeItem('dwod_progress_v1');localStorage.setItem('sd.locale.v1','en');}});
  await r.click('#mapGrid button');
  for(let i=0;i<3;i++){
    const before=await r.evaluate(()=>G.lives);
    await r.evaluate(()=>{
      const norm=a=>a.join(' ').toLowerCase();
      const accepted=[cur.correct,...(cur.item.alt||[]).map(a=>Array.isArray(a)?a:a.split(' '))].map(norm);
      const original=cur.correct.slice();
      const candidates=[original.slice().reverse(),...original.map((_,j)=>original.slice(j).concat(original.slice(0,j))),...original.slice(0,-1).map((_,j)=>{const copy=original.slice();[copy[j],copy[j+1]]=[copy[j+1],copy[j]];return copy;})];
      const wrong=candidates.find(a=>!accepted.includes(norm(a)));
      if(!wrong)throw new Error('No genuinely wrong permutation for this case');
      const buttons=[...document.querySelectorAll('#pool .tile')];
      wrong.forEach(t=>{const tile=buttons.find(n=>n.textContent===t&&!n.classList.contains('used'));if(!tile)throw new Error('Missing matching tile');tile.click();});
      const check=document.querySelector('#checkBtn');if(check.disabled)throw new Error('Incomplete wrong permutation');check.click();
    });
    assert.equal(await r.evaluate(()=>G.lives),before-1,'wrong answer must consume precisely one life');
    assert.ok(await r.$eval('#answer',e=>e.classList.contains('no')),'wrong assessment feedback');
    await r.waitForSelector('#nextBtn',{visible:true});
    await r.$eval('#nextBtn',e=>e.click());
  }
  await r.waitForSelector('#completeArea .bigstamp',{visible:true});
  assert.equal(await read(r,'#completeArea .bigstamp'),cat.en.messages.reopen);const result=await snapshot(r);await select(r,'uk');assert.equal(await read(r,'#completeArea .bigstamp'),cat.uk.messages.reopen);assert.equal(await read(r,'#completeArea h2'),cat.uk.cases['1'].title);assert.deepEqual(await snapshot(r),result);assert.deepEqual(resultIssues.filter(x=>x.startsWith('pageerror:')),[]);await r.close();
  console.log('PASS 12 cases + weak/final mode + failed case result; 304 exact assessed sentences, complete bilingual support catalog');
} finally { await b.close(); }
