import assert from 'node:assert/strict';
import pp from 'puppeteer-core';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const chrome=process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe';
const path=resolve(process.env.SJOVT_TEST_ROOT||'dist','idiomjaeger.html');
const base=pathToFileURL(path).href;
const raw=readFileSync(path,'utf8');const corpus=raw.slice(raw.indexOf('const DATA = ['),raw.indexOf('const DATA_BY_ID'));
assert.equal(createHash('sha256').update(corpus).digest('hex'),'3e53450c7222963ef535547c97d6146aa269bc7941d3507ed4fe1ae60fc0027a','source idiom assessment corpus changed');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{let b=await pp.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--allow-file-access-from-files']});let n=0,lock=0,learn=0,kb=0,cache=0;
try{for(const width of [360,390,1440])for(const dark of [false,true]){
const context=await b.createBrowserContext();const p=await context.newPage();let errors=[];p.on('pageerror',e=>errors.push(String(e)));await p.setViewport({width,height:900});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);
await p.goto(base);await p.evaluate(()=>window.Sjovt.locale.set('da'));
const modes=await p.evaluate(()=>GAMES.map(g=>g.id));
assert.equal(modes.length,13);
const locale=async(l)=>{await p.evaluate(l=>window.Sjovt.locale.set(l),l);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'overflow '+width+' '+l);};
for(let id of modes){await p.evaluate(id=>{goMenu();launchGame(id);if(id==='category')startCategory(CATS[0]);},id);
const state=()=>p.evaluate(id=>({data:JSON.stringify(DATA),assessed:id==='memory'?JSON.stringify(MEM.cards):id==='match'?JSON.stringify([MP.left,MP.right,MP.selL,MP.done]):id==='fillMissing'||id==='complete'?JSON.stringify([T.current,T.i,T.score,T.answered]):JSON.stringify([Q.current,Q.i,Q.score,Q.lives,Q.answered,Q.timerH]),records:JSON.stringify(S),time:Q?.timeLeft,opts:[...document.querySelectorAll('.choice,.match-item,.mem-card .face')].map(e=>e.textContent),input:document.querySelector('#txtIn')?.value}),id);
let before=await state();
for(const l of ['en','uk','da']){await locale(l);let after=await state();for(let key of ['data','assessed','records','opts','input'])assert.deepEqual(after[key],before[key],id+' '+key+' '+l);if(id==='timed')assert.ok(after.time<=before.time&&after.time>0);}
if(id==='memory'){await p.evaluate(()=>memFlip(0));let before=await state();if(width===390&&!dark){await p.evaluate(()=>document.querySelector('.mem-card[data-i="1"]').focus());await p.keyboard.press('Enter');kb++;await wait(1000);before=await state();}await locale('uk');assert.deepEqual((await state()).assessed,before.assessed);}
else if(id==='match'){await p.evaluate(()=>document.querySelector('#colL .match-item').click());let before=await state();await locale('uk');assert.deepEqual((await state()).assessed,before.assessed);}
else{
if(id==='fillMissing'||id==='complete'){await p.evaluate(()=>document.querySelector('#txtIn').value='zzz');if(width===390&&!dark){await p.keyboard.press('Enter');kb++;}else await p.evaluate(()=>document.querySelector('#txtGo').click());}
else await p.evaluate(()=>{let i=Q.current.options.findIndex(x=>!x.correct);document.querySelectorAll('.choice')[i].click()});
assert.equal(await p.evaluate(()=>!!document.querySelector('#explainSlot [data-ij-entry]')),true,id+' feedback');
let locked=await state();for(const l of ['en','uk','da']){await locale(l);let after=await state();for(const key of ['data','assessed','records','opts','input'])assert.deepEqual(after[key],locked[key],id+' locked '+key+' '+l);
assert.equal(await p.evaluate(()=>document.querySelector('#explainSlot [data-ij-entry$="|m"]').lang),l);assert.equal(await p.evaluate(()=>document.querySelector('#explainSlot [data-ij-entry$="|t"]').hidden),l==='da');}
lock++}
n++;
}
await p.evaluate(()=>{goMenu();renderLearn();});
for(const l of ['en','uk','da']){await locale(l);const got=await p.evaluate(()=>({n:document.querySelectorAll('.idiom-card').length,notes:[...document.querySelectorAll('[data-ij-entry$="|x"]')].map(x=>x.lang),hidden:[...document.querySelectorAll('[data-ij-entry$="|t"]')].every(x=>x.hidden)}));assert.equal(got.n,168);assert.ok(got.notes.every(v=>v===l));assert.equal(got.hidden,l==='da');learn++;}
await p.evaluate(()=>renderDict());await locale('uk');await p.evaluate(()=>{const q=document.querySelector('#fQ');q.value='холоднокровність';q.dispatchEvent(new Event('input'))});assert.ok(await p.evaluate(()=>document.querySelectorAll('.idiom-card').length>=1));await p.evaluate(()=>{renderStats()});await locale('en');assert.equal(await p.$eval('.section-title',n=>n.textContent),'Statistics');await p.evaluate(()=>renderAch());await locale('uk');assert.equal(await p.$eval('.section-title',n=>n.textContent),'Відзнаки й скарби');assert.deepEqual(errors,[]);await context.close();
}
for(const missing of ['idiom-data.js','idiom-ui.js']){
let c=await b.createBrowserContext();let p=await c.newPage();let errors=[];p.on('pageerror',e=>errors.push(String(e)));await p.setRequestInterception(true);p.on('request',r=>r.url().endsWith('/'+missing)?r.abort():r.continue());await p.goto(base);await p.evaluate(()=>{window.Sjovt.locale.set('uk');launchGame('idiomHunter')});assert.equal(await p.$eval('#ij-locale-warning',n=>n.hidden),false);assert.ok(await p.$eval('.choice',n=>n.textContent));assert.deepEqual(errors,[]);await c.close();cache++;
}
console.log('PASS',n,'mode/viewport/theme scenarios,',lock,'locked quiz/text feedback scopes,',learn,'all-168 learn locale checks,',kb,'keyboard actions,',cache,'mixed-cache fallback cases');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
