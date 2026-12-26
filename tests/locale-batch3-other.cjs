const {pathToFileURL}=require('node:url');const {resolve}=require('node:path');const root=resolve(process.env.SJOVT_TEST_ROOT||'dist');const gameURL=g=>pathToFileURL(resolve(root,g,'index.html')).href;
const assert=require('node:assert/strict');
const pp=require('puppeteer-core');
const chrome=process.env.CHROME_PATH;
(async()=>{let b=await pp.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--allow-file-access-from-files']});let count=0,locked=0,keyboard=0;
try{for(const [game,modeCount,dataKey] of [['pronomenmysteriet',6,'PRONOMEN_DATA'],['tidsmaskinen',9,'TIDS_DATA']]){
for(const width of [360,390,1440])for(const dark of [false,true]){
const context=await b.createBrowserContext();const p=await context.newPage();let errors=[];p.on('pageerror',e=>errors.push(String(e)));await p.setViewport({width,height:900});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);
await p.goto(gameURL(game));await p.evaluate(()=>window.Sjovt.locale.set('da'));
for(let m=0;m<modeCount;m++){
await p.evaluate(i=>{document.querySelectorAll('.mode-btn')[i].click();document.querySelector('#btn-play').click()},m);
const snap=()=>p.evaluate(key=>({p:document.getElementById('progress-count').textContent,options:Array.from(document.querySelectorAll('.opt')).map(n=>n.getAttribute('data-value')),stimulus:document.querySelector('.sentence')?.textContent,data:JSON.stringify(window[key]),mode:document.querySelector('.case-tag')?.textContent,over:document.documentElement.scrollWidth>innerWidth}),dataKey);
const before=await snap();assert.ok(before.mode,game+' mode '+m+' '+JSON.stringify(errors));
for(const l of ['en','uk','da']){await p.evaluate(l=>window.Sjovt.locale.set(l),l);let now=await snap();assert.deepEqual(now.options,before.options);assert.equal(now.p,before.p);assert.equal(now.data,before.data);assert.equal(now.stimulus,before.stimulus);assert.equal(now.over,false,game+' '+m+' '+l+' width '+width)}
let choice=await p.evaluate((key)=>{const sent=document.querySelector('.sentence').textContent;const a=Object.values(window[key]).flat().filter(x=>(x.sentence||x.sentence_da||'').replace(/_{2,}/g,'?')===sent);let accepted=new Set(a.flatMap(x=>x.slots?.[0]?.accepted_answers||x.accepted_answers||[x.correct]));let opts=[...document.querySelectorAll('.opt')];let i=opts.findIndex(o=>!accepted.has(o.getAttribute('data-value')));return i<0?0:i;},dataKey);
if(width===390&&!dark){await p.keyboard.press(String(choice+1));keyboard++}else await p.evaluate(i=>document.querySelectorAll('.opt')[i].click(),choice);
let isLocked=await p.evaluate(()=>!!document.querySelector('.slip'));
if(isLocked){locked++;let a=await p.evaluate(()=>document.querySelector('.sol').textContent.replace(/(?:også|also|також):/g,''));let pos=await p.evaluate(()=>document.getElementById('progress-count').textContent);
for(const l of ['en','uk','da']){await p.evaluate(l=>window.Sjovt.locale.set(l),l);assert.equal(await p.evaluate(()=>document.querySelector('.sol').textContent.replace(/(?:også|also|також):/g,'')),a);assert.equal(await p.evaluate(()=>document.getElementById('progress-count').textContent),pos);assert.equal(await p.evaluate(()=>document.querySelector('.note').lang),l);assert.equal(await p.evaluate(()=>document.querySelector('.slip .btn').textContent),{en:'Next',uk:'Далі',da:'Videre'}[l]);}
}
await p.evaluate(()=>document.querySelector('#btn-back').click());assert.deepEqual(errors,[]);count++;
}
await context.close();
}
}
console.log('PASS',count,'mode × viewport × theme; locked wrong states',locked,'keyboard',keyboard);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
