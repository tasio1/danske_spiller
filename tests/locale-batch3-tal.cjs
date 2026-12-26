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
}console.log('PASS',n,'mode/width/theme scenarios across locale changes; locked wrong states verified where sampled');}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
