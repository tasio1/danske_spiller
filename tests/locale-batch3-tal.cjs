const {pathToFileURL}=require('node:url');const {resolve}=require('node:path');const root=resolve(process.env.SJOVT_TEST_ROOT||'dist');const gameURL=g=>pathToFileURL(resolve(root,g,'index.html')).href;
const assert=require('node:assert/strict');
const puppeteer=require('puppeteer-core');
(async()=>{const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--allow-file-access-from-files']});let n=0;
try{for(const width of [360,390,1440])for(const dark of [false,true])for(const mode of [0,1,2]){
const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.setViewport({width,height:900});await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);
await page.goto(gameURL('tal-og-tid'));await page.evaluate(()=>window.Sjovt.locale.set('da'));
await page.evaluate(m=>document.querySelectorAll('.mode-btn')[m].click(),mode);await page.evaluate(()=>document.querySelector('#btn-play').click());
const snapshot=()=>page.evaluate(()=>({p:document.getElementById('progress-count').textContent,options:Array.from(document.querySelectorAll('.opt')).map(n=>n.getAttribute('data-value')),stimulus:document.querySelector('.target')?.textContent,stored:JSON.stringify(window.TALOGTID_DATA),mode:document.querySelector('.case-tag').textContent,over:document.documentElement.scrollWidth>innerWidth}));
const before=await snapshot();
for(const l of ['en','uk','da']){await page.evaluate(l=>window.Sjovt.locale.set(l),l);let now=await snapshot();assert.deepEqual(now.options,before.options);assert.equal(now.p,before.p);assert.equal(now.stored,before.stored);assert.equal(now.stimulus,before.stimulus);assert.equal(now.over,false)}
if(before.options.length){await page.evaluate(()=>document.querySelector('.opt').click());}else {await page.type('#answer-input','zzz');await page.keyboard.press('Enter');}
const locked=await page.evaluate(()=>!!document.querySelector('.slip'));
if(locked){const a=await page.evaluate(()=>document.querySelector('.sol').textContent); const p=await page.evaluate(()=>document.getElementById('progress-count').textContent);
for(const l of ['en','uk','da']){await page.evaluate(l=>window.Sjovt.locale.set(l),l);assert.equal(await page.evaluate(()=>document.querySelector('.sol').textContent),a);assert.equal(await page.evaluate(()=>document.getElementById('progress-count').textContent),p);assert.equal(await page.evaluate(()=>document.querySelector('.note').lang),l);assert.equal(await page.evaluate(()=>document.querySelector('.slip .btn').textContent),{en:'Next',uk:'Далі',da:'Videre'}[l]);}
await page.evaluate(()=>document.querySelector('.slip .btn').click());}
assert.deepEqual(errors,[]);await page.close();n++;
}
// SD-L10N-01: the game-owned status region follows the locale, keeps the Danish answer tagged and never replays a retired message.
{
const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('dialog',d=>d.accept());await page.setViewport({width:390,height:900});await page.goto(gameURL('tal-og-tid'));
const pause=()=>new Promise(r=>setTimeout(r,150));
const set=async l=>{await page.evaluate(l=>window.Sjovt.locale.set(l),l);await pause();};
const read=()=>page.evaluate(()=>{const r=document.getElementById('taltid-status');return {text:r.textContent,lang:r.lang,parts:Array.from(r.querySelectorAll('span'),s=>[s.lang,s.textContent]),writes:window.__writes,shared:Array.from(document.querySelectorAll('.dc-sr-only'),x=>x.textContent).join('')};});
await set('da');
assert.deepEqual(await page.evaluate(()=>{const all=document.querySelectorAll('#taltid-status'),r=all[0];return [all.length,r.parentElement===document.body,r.getAttribute('role'),r.getAttribute('aria-live'),r.getAttribute('aria-atomic'),r.offsetWidth<=1&&r.offsetHeight<=1];}),[1,true,'status','polite','true',true]);
await page.evaluate(()=>{window.__writes=0;new MutationObserver(ms=>{window.__writes+=ms.filter(m=>m.addedNodes.length).length;}).observe(document.getElementById('taltid-status'),{childList:true});});
await page.$eval('#btn-reset',e=>e.click());await pause();
const reset={da:'Fremskridt nulstillet.',en:'Progress reset.',uk:'Прогрес скинуто.',pl:'Postępy zresetowane.'};
let writes=0;
for(const [i,l] of ['da','en','uk','pl','da'].entries()){if(i)await set(l);const now=await read();assert.deepEqual([now.text,now.lang,now.writes,now.shared],[reset[l],l,++writes,'']);}
await page.evaluate(()=>window.dispatchEvent(new CustomEvent('sd:localechange')));await pause();assert.equal((await read()).writes,writes,'same locale writes nothing');
await page.evaluate(()=>{window.Sjovt.locale.set('uk');window.Sjovt.locale.set('pl');});await pause();
{const now=await read();assert.deepEqual([now.text,now.lang,now.writes],[reset.pl,'pl',++writes],'one write, final locale');}
// Known multiple-choice round through visible controls: mode Klokken, group "Find uret".
await page.click('.mode-btn:nth-of-type(1)');await page.click('#group-list .chip:nth-of-type(3)');
await page.$eval('#btn-play',e=>e.click());await set('en');assert.equal((await read()).text,'','retired reset message is not repeated');
// Identify the visible item in Danish with the read-only driver, then answer it wrongly in the previous locale.
const {DRIVER_SRC}=await import(pathToFileURL(resolve(__dirname,'lib/taltid-driver.mjs')).href);
await page.evaluate(DRIVER_SRC);await set('da');
const info=await page.evaluate(()=>window.__tt.cur());
assert.ok(info&&info.mode==='klokken'&&!info.typed&&info.show,'visible multiple-choice item');
assert.ok(info.cands.length>0,'visible item is bound to the data');
const right=[...new Set(info.cands.map(c=>c.correct))];
assert.equal(right.length,1,'all matching items share one correct value');
assert.ok(info.opts.includes(right[0]),'correct value is among the visible options');
const bad=info.opts.find(v=>v!==right[0]);
assert.ok(bad!==undefined&&bad!==right[0],'a truly wrong option exists');
await set('en');await page.click('.opt[data-value="'+bad+'"]');
assert.deepEqual(await page.evaluate(()=>[!!document.querySelector('.slip'),Array.from(document.querySelectorAll('.opt.chosen-wrong'),b=>b.getAttribute('data-value'))]),[true,[bad]],'wrong-answer feedback is shown');
await pause();
const frame={da:'Forkert. Rigtigt svar: ',en:'Incorrect. Correct answer: ',uk:'Неправильно. Правильна відповідь: ',pl:'Niepoprawnie. Poprawna odpowiedź: '};
writes=(await read()).writes;
for(const l of ['da','en','uk','pl','da']){await set(l);
const shown=await page.evaluate(()=>{const note=document.querySelector('.slip .note');return {answer:document.querySelector('.slip .sol').textContent,note:note?[note.lang,note.textContent]:null};});
const now=await read();
assert.deepEqual([now.text,now.lang,now.writes,now.shared],[frame[l]+shown.answer+'. '+(shown.note?shown.note[1]:''),l,++writes,'']);
assert.deepEqual(now.parts[0],['da',shown.answer]);if(shown.note)assert.deepEqual(now.parts[1],shown.note);}
await page.$eval('.slip .btn',e=>e.click());await set('en');assert.equal((await read()).text,'','advanced task clears the old message');
assert.deepEqual(errors,[]);await page.close();
}
console.log('PASS',n,'mode/width/theme scenarios across locale changes; locked wrong states verified where sampled');}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
