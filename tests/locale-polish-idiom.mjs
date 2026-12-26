import assert from 'node:assert/strict';
import pp from 'puppeteer-core';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve,dirname } from 'node:path';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';
const chrome=process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe';
const path=resolve(process.env.SJOVT_TEST_ROOT||'dist','idiomjaeger.html');
const base=pathToFileURL(path).href;
const raw=readFileSync(path,'utf8').replace(/\r\n/g,'\n');const corpus=raw.slice(raw.indexOf('const DATA = ['),raw.indexOf('const DATA_BY_ID'));
assert.equal(createHash('sha256').update(corpus).digest('hex'),'3e53450c7222963ef535547c97d6146aa269bc7941d3507ed4fe1ae60fc0027a','source idiom assessment corpus changed');
const assess={};vm.runInNewContext(corpus+';var sourceRows=DATA;',assess);const rows=assess.sourceRows;assert.equal(rows.length,168);const box={window:{Sjovt:{locale:{get:()=> 'pl'}}}};
for(const file of ['idiom-data.js','idiom-ui.js'])vm.runInNewContext(readFileSync(resolve(dirname(path),'shared/locales',file),'utf8'),box);
const map=box.window.IdiomSupportData,copy=box.window.IdiomLocale;assert.deepEqual(Object.keys(map).sort(),Array.from(rows,x=>x.id).sort());for(const row of rows)for(const key of ['m','x','t'])assert.ok(typeof map[row.id].pl[key]==='string'&&map[row.id].pl[key].trim()&&map[row.id].pl[key]!==row[key],row.id+key);
const keyed=Object.fromEntries(rows.map(x=>[x.id,x]));assert.equal(copy.complete(keyed,'pl'),true);assert.equal(copy.completePolish(keyed),true);
for(const [n,v] of [[1,'1 idiom'],[2,'2 idiomy'],[5,'5 idiomów'],[21,'21 idiomów'],[22,'22 idiomy'],[0,'0 idiomów']])assert.equal(copy.t(n+' idiomer'),v);
delete map[rows[0].id].pl;assert.equal(copy.complete(keyed,'pl'),false);assert.equal(copy.completePolish(keyed),false);assert.equal(copy.complete(keyed,'uk'),true);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let b=await pp.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--allow-file-access-from-files']});let n=0,lock=0,learn=0,kb=0,cache=0;
try{for(const width of [360,390,1440])for(const dark of [false,true]){
const context=await b.createBrowserContext();const p=await context.newPage();let errors=[];p.on('pageerror',e=>errors.push(String(e)));await p.setViewport({width,height:900});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);
await p.goto(base);assert.equal(await p.evaluate(()=>window.Sjovt.locale.isReady('pl')),true);await p.evaluate(()=>window.Sjovt.locale.set('da'));
const modes=await p.evaluate(()=>GAMES.map(g=>g.id));
assert.equal(modes.length,13);
const locale=async(l)=>{await p.evaluate(l=>window.Sjovt.locale.set(l),l);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'overflow '+width+' '+l);};
for(let id of modes){await p.evaluate(id=>{goMenu();launchGame(id);if(id==='category')startCategory(CATS[0]);},id);
const state=()=>p.evaluate(id=>({data:JSON.stringify(DATA),assessed:id==='memory'?JSON.stringify(MEM.cards):id==='match'?JSON.stringify([MP.left,MP.right,MP.selL,MP.done]):id==='fillMissing'||id==='complete'?JSON.stringify([T.current,T.i,T.score,T.answered]):JSON.stringify([Q.current,Q.i,Q.score,Q.lives,Q.answered,Q.timerH]),records:JSON.stringify(S),time:Q?.timeLeft,opts:[...document.querySelectorAll('.choice,.match-item,.mem-card .face')].map(e=>e.textContent),input:document.querySelector('#txtIn')?.value}),id);
let before=await state();
for(const l of ['en','uk','da','pl']){await locale(l);let after=await state();for(let key of ['data','assessed','records','opts','input'])assert.deepEqual(after[key],before[key],id+' '+key+' '+l);if(id==='timed')assert.ok(after.time<=before.time&&after.time>0);}
if(id==='memory'){await p.evaluate(()=>memFlip(0));let before=await state();if(width===390&&!dark){await p.evaluate(()=>document.querySelector('.mem-card[data-i="1"]').focus());await p.keyboard.press('Enter');kb++;await wait(1000);before=await state();}await locale('pl');assert.deepEqual((await state()).assessed,before.assessed);}
else if(id==='match'){await p.evaluate(()=>document.querySelector('#colL .match-item').click());let before=await state();await locale('pl');assert.deepEqual((await state()).assessed,before.assessed);}
else{
if(id==='fillMissing'||id==='complete'){await p.evaluate(()=>document.querySelector('#txtIn').value='zzz');if(width===390&&!dark){await p.keyboard.press('Enter');kb++;}else await p.evaluate(()=>document.querySelector('#txtGo').click());}
else await p.evaluate(()=>{let i=Q.current.options.findIndex(x=>!x.correct);document.querySelectorAll('.choice')[i].click()});
assert.equal(await p.evaluate(()=>!!document.querySelector('#explainSlot [data-ij-entry]')),true,id+' feedback');
let locked=await state();for(const l of ['en','uk','da','pl']){await locale(l);let after=await state();for(const key of ['data','assessed','records','opts','input'])assert.deepEqual(after[key],locked[key],id+' locked '+key+' '+l);
assert.equal(await p.evaluate(()=>document.querySelector('#explainSlot [data-ij-entry$="|m"]').lang),l);assert.equal(await p.evaluate(()=>document.querySelector('#explainSlot [data-ij-entry$="|t"]').hidden),l==='da');}
lock++}
n++;
}
await p.evaluate(()=>{goMenu();renderLearn();});
for(const l of ['en','uk','da','pl']){await locale(l);const got=await p.evaluate(()=>({n:document.querySelectorAll('.idiom-card').length,notes:[...document.querySelectorAll('[data-ij-entry$="|x"]')].map(x=>x.lang),hidden:[...document.querySelectorAll('[data-ij-entry$="|t"]')].every(x=>x.hidden)}));assert.equal(got.n,168);assert.ok(got.notes.every(v=>v===l));assert.equal(got.hidden,l==='da');learn++;}
await p.evaluate(()=>renderDict());await locale('pl');await p.evaluate(()=>{const q=document.querySelector('#fQ');q.value=Object.values(window.IdiomSupportData)[0].pl.m;q.dispatchEvent(new Event('input'))});assert.ok(await p.evaluate(()=>document.querySelectorAll('.idiom-card').length>=1));await p.evaluate(()=>renderStats());await locale('en');assert.equal(await p.$eval('.section-title',n=>n.textContent),'Statistics');await p.evaluate(()=>renderAch());await locale('pl');assert.ok(await p.$eval('.section-title',n=>n.querySelector('[data-ij-copy]')?.lang==='pl'&&n.textContent===window.IdiomLocale.t('Badges & Skatte')&&n.textContent!=='Badges & Skatte'));assert.deepEqual(errors,[]);await context.close();
}
for(const missing of ['idiom-data.js','idiom-ui.js']){
let c=await b.createBrowserContext();let p=await c.newPage();let errors=[];p.on('pageerror',e=>errors.push(String(e)));await p.setRequestInterception(true);p.on('request',r=>r.url().endsWith('/'+missing)?r.abort():r.continue());await p.goto(base);await p.evaluate(()=>{window.Sjovt.locale.set('pl');launchGame('idiomHunter')});assert.equal(await p.$eval('#ij-locale-warning',n=>n.hidden),false);assert.equal(await p.evaluate(()=>window.Sjovt.locale.isReady('pl')),false);assert.equal(await p.evaluate(()=>document.documentElement.dataset.sdUiLocale),'da');assert.ok(await p.$eval('.choice',n=>n.textContent));assert.deepEqual(errors,[]);await c.close();cache++;
}

// Exact previous-production caches (not a synthetic empty catalog): pre-PL
// complete(data) ignores extra arguments and must never certify four locales.
const oldAssets=new Map([
  ['idiom-ui.js', ['idiom-ui-pre-pl.js','2ec3553a4c8dd0eb43ad3222ef20f536155cf07d82690090eb6c9e721ff59f5e']],
  ['idiom-data.js', ['idiom-data-pre-pl.js','1b12ba970b041c10b7ffe1ca20930f8ee6244959ccaa2ee2fea4a2a89ea01578']]
].map(([key,[fixture,digest]])=>{const bytes=Buffer.from(readFileSync(resolve('tests/fixtures',fixture),'utf8').replace(/\r\n/g,'\n'),'utf8');assert.equal(createHash('sha256').update(bytes).digest('hex'),digest);return [key,bytes];}));
for(const stale of [['idiom-ui.js'],['idiom-data.js'],['idiom-ui.js','idiom-data.js']]){
  const c=await b.createBrowserContext(), p=await c.newPage(), errors=[];
  p.on('pageerror',e=>errors.push(String(e)));await p.setRequestInterception(true);
  p.on('request',r=>{const key=stale.find(f=>r.url().endsWith('/'+f));return key?r.respond({status:200,contentType:'text/javascript;charset=utf-8',body:oldAssets.get(key)}):r.continue();});
  await p.goto(base);await p.evaluate(()=>{Sjovt.locale.set('pl');launchGame('idiomHunter')});
  assert.equal(await p.evaluate(()=>Sjovt.locale.isReady('pl')),false,stale.join(','));
  assert.equal(await p.$eval('#ij-locale-warning',n=>n.hidden),false);
  assert.equal(await p.$eval('#ij-locale-warning',n=>n.lang),'pl');
  assert.equal(await p.$eval('.sd-game-locale-unavailable',n=>n.hidden),false);
  assert.equal(await p.evaluate(()=>document.documentElement.dataset.sdUiLocale),'da');
  assert.ok(await p.$eval('.choice',n=>n.textContent));
  await p.evaluate(()=>Sjovt.locale.set('en'));
  assert.equal(await p.evaluate(()=>Sjovt.locale.isReady('en')),true);
  assert.equal(await p.$eval('#ij-locale-warning',n=>n.hidden),true);
  assert.deepEqual(errors,[]);await c.close();cache++;
}
console.log('PASS',n,'mode/viewport/theme scenarios,',lock,'locked quiz/text feedback scopes,',learn,'all-168 learn locale checks,',kb,'keyboard actions,',cache,'mixed-cache fallback cases');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
